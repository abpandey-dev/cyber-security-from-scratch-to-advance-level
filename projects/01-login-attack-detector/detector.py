"""Find login attacks in synthetic logs with SQL. Standard library only.

Usage: python3 detector.py
"""
import random
import sqlite3

DAY = 1_767_225_600  # 2026-01-01 00:00:00 UTC

DETECTIONS = {
    # Many failures for one account from one IP within 10 minutes.
    "brute_force": """
        SELECT DISTINCT src_ip AS entity FROM (
            SELECT src_ip, COUNT(*) OVER (
                PARTITION BY src_ip, username ORDER BY ts
                RANGE BETWEEN 600 PRECEDING AND CURRENT ROW
            ) AS failures
            FROM auth_events WHERE outcome = 'failure'
        ) WHERE failures >= 10
    """,
    # One IP fails against many different accounts within 30 minutes.
    "password_spray": """
        SELECT DISTINCT a.src_ip AS entity
        FROM auth_events a
        JOIN auth_events b
          ON b.src_ip = a.src_ip AND b.ts BETWEEN a.ts - 1800 AND a.ts
        WHERE a.outcome = 'failure' AND b.outcome = 'failure'
        GROUP BY a.event_id
        HAVING COUNT(DISTINCT b.username) >= 8
    """,
    # A successful login soon after repeated failures from the same IP.
    "success_after_failures": """
        SELECT DISTINCT s.username AS entity
        FROM auth_events s
        JOIN auth_events f
          ON f.username = s.username AND f.src_ip = s.src_ip
         AND f.ts BETWEEN s.ts - 600 AND s.ts
        WHERE s.outcome = 'success' AND f.outcome = 'failure'
        GROUP BY s.event_id
        HAVING COUNT(*) >= 5
    """,
    # Successful logins from two countries within two hours.
    "impossible_travel": """
        SELECT DISTINCT username AS entity FROM (
            SELECT username, country, ts,
                   LAG(country) OVER w AS previous_country,
                   LAG(ts) OVER w AS previous_ts
            FROM auth_events WHERE outcome = 'success'
            WINDOW w AS (PARTITION BY username ORDER BY ts, event_id)
        ) WHERE country <> previous_country AND ts - previous_ts <= 7200
    """,
}

# The attacks planted by build_events(). This is our answer key.
EXPECTED = {
    "brute_force": {"203.0.113.10"},
    "password_spray": {"198.51.100.20"},
    "success_after_failures": {"user03"},
    "impossible_travel": {"user05"},
}


def build_events(seed=7):
    """Return synthetic (ts, username, src_ip, country, outcome) rows."""
    rng = random.Random(seed)
    events = []

    # Normal days: each user logs in from home, sometimes after one typo.
    for number in range(1, 21):
        user, ip = f"user{number:02}", f"192.0.2.{number}"
        for day in range(5):
            ts = DAY + day * 86_400 + rng.randint(8 * 3600, 10 * 3600)
            if rng.random() < 0.2:
                events.append((ts - 20, user, ip, "IN", "failure"))
            events.append((ts, user, ip, "IN", "success"))

    # Attack: brute force on user03, then a successful login.
    start = DAY + 2 * 3600
    for i in range(14):
        events.append((start + i * 25, "user03", "203.0.113.10", "NL", "failure"))
    events.append((start + 14 * 25, "user03", "203.0.113.10", "NL", "success"))

    # Attack: password spray, one try against each of 12 accounts.
    start = DAY + 86_400 + 3 * 3600
    for i in range(12):
        events.append((start + i * 60, f"user{i + 1:02}", "198.51.100.20", "BR", "failure"))

    # Attack: user05 logs in from India, then Germany 30 minutes later.
    start = DAY + 2 * 86_400 + 15 * 3600
    events.append((start, "user05", "192.0.2.5", "IN", "success"))
    events.append((start + 1800, "user05", "203.0.113.77", "DE", "success"))

    # Harmless lookalikes that must NOT raise an alert.
    start = DAY + 3 * 86_400 + 13 * 3600
    for i in range(4):  # forgotten password
        events.append((start + i * 30, "user08", "192.0.2.8", "IN", "failure"))
    events.append((start + 150, "user08", "192.0.2.8", "IN", "success"))
    # Real travel: 11 hours between logins.
    events.append((start, "user09", "192.0.2.9", "IN", "success"))
    events.append((start + 11 * 3600, "user09", "198.51.100.99", "GB", "success"))

    return sorted(events)


def load(events):
    """Load events into an in-memory SQLite database."""
    db = sqlite3.connect(":memory:")
    db.execute(
        """CREATE TABLE auth_events (
            event_id INTEGER PRIMARY KEY,
            ts INTEGER NOT NULL,
            username TEXT NOT NULL,
            src_ip TEXT NOT NULL,
            country TEXT NOT NULL,
            outcome TEXT NOT NULL CHECK (outcome IN ('success', 'failure'))
        )"""
    )
    db.executemany(
        "INSERT INTO auth_events (ts, username, src_ip, country, outcome) VALUES (?, ?, ?, ?, ?)",
        events,
    )
    return db


def detect(db):
    """Run every rule and return {rule name: set of suspicious entities}."""
    return {name: {row[0] for row in db.execute(sql)} for name, sql in DETECTIONS.items()}


def score(found, expected):
    """Return (precision, recall). None means there was nothing to measure."""
    correct = len(found & expected)
    precision = correct / len(found) if found else None
    recall = correct / len(expected) if expected else None
    return precision, recall


def main():
    events = build_events()
    results = detect(load(events))
    print(f"Checked {len(events)} login events\n")
    print(f"{'Rule':<25}{'Found':<20}{'Precision':<12}Recall")
    for name, found in results.items():
        precision, recall = (
            "n/a" if value is None else f"{value:.0%}"
            for value in score(found, EXPECTED[name])
        )
        print(f"{name:<25}{', '.join(sorted(found)) or '-':<20}{precision:<12}{recall}")


if __name__ == "__main__":
    main()
