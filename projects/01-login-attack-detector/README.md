# Project 1: Login Attack Detector

**Goal:** Find attacks in login data using Python and SQL, and prove the rules work with tests.

This project is complete and runs with Python 3 only. All data is synthetic. Use it as a starting point and make it your own.

```mermaid
flowchart LR
    G[Create login events] --> D[(SQLite)] --> R[4 SQL rules] --> A[Alerts] --> S[Compare with answer key]
```

## Run it

Use these commands inside this folder.

```bash
python3 detector.py
```
```bash
python3 -m unittest -v
```

## The rules

| Rule | Logic | ATT&CK |
|---|---|---|
| Brute force | 10 or more failures for one account and IP in 10 minutes | T1110.001 |
| Password spray | One IP fails on 8 or more accounts in 30 minutes | T1110.003 |
| Success after failures | Login succeeds after 5 or more failures in 10 minutes | T1110, T1078 |
| Impossible travel | Successful logins from two countries within 2 hours | T1078 |

## Result

```text
Checked 159 login events

Rule                     Found               Precision   Recall
brute_force              203.0.113.10        100%        100%
password_spray           198.51.100.20       100%        100%
success_after_failures   user03              100%        100%
impossible_travel        user05              100%        100%
```

**Be honest about this result:** 100% is expected, because the attacks were planted to match the rules. Real data will be much harder.

## Known limits

- Slow attacks stay below the thresholds. One test proves this.
- An attacker who changes IP address often can avoid the IP-based rules.
- VPNs and mobile networks can look like impossible travel.
- The rules assume that timestamps are correct and events are complete.

## Make it your own

1. Find slow attacks by counting failures over 24 hours.
2. Find attacks on one account that come from many IP addresses.
3. Add missing, duplicate and late events. Which rules break?
4. Add an allow-list for a company VPN, with a reason and an expiry date.
5. Write a triage note for each alert.

## Interview talking point

Explain why you chose each threshold, what it misses, and how you would tune it with real data.
