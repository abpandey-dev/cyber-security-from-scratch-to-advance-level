# Lesson 4: Python and SQL for Security

**Level:** Beginner | **Goal:** Turn raw logs into answers.

Security teams have far more logs than people can read. Python parses them and SQL finds patterns.

```mermaid
flowchart LR
    R[Raw log line] --> P[Parse with Python]
    P --> T[Table]
    T --> Q[SQL query]
    Q --> A{Suspicious?}
    A -->|Yes| I[Investigate]
    A -->|No| D[Keep for history]
```

## Parse a log line

```python
import re

line = "Dec 28 10:15:02 web1 sshd[811]: Failed password for root from 203.0.113.9 port 50122 ssh2"
pattern = r"Failed password for (?:invalid user )?(?P<user>\S+) from (?P<ip>\S+)"

match = re.search(pattern, line)
if match:
    print(match["user"], match["ip"])  # root 203.0.113.9
```

## Find repeated failures

```sql
SELECT src_ip, COUNT(*) AS failures, COUNT(DISTINCT username) AS users_tried
FROM auth_events
WHERE outcome = 'failure'
GROUP BY src_ip
HAVING COUNT(*) >= 10
ORDER BY failures DESC;
```

Read the shape of the result:

| Failures | Users tried | Likely pattern |
|---|---|---|
| Many | One | **Brute force:** many passwords, one account |
| Many | Many | **Password spray:** a few common passwords, many accounts |
| Few | One | Probably a person who forgot their password |

These are clues, not proof. A broken script with an old password can look like brute force.

## If you come from data or QA

| You already do | Security version |
|---|---|
| Reconcile source and target | Check that no logs were lost |
| Find anomalies | Find suspicious behaviour |
| Write test cases | Test detection rules |
| Handle NULLs and duplicates | Stop bad logs from hiding attacks |

## Hands-on

Extend the Python example to read a file and count failures per IP with `collections.Counter`. Then start [Project 1](../projects/01-login-attack-detector/README.md).

## Check yourself

1. One IP fails once against each of 300 accounts. Which pattern is it?
2. Why might a "10 failures per account" rule miss it?

<details><summary>Show answers</summary>

1. Password spray.
2. Each account has only one failure, so none reaches the limit. Count distinct accounts per IP instead.

</details>

## Practice

**Write real queries:** open the [Log Investigation Lab](https://abpandey-dev.github.io/cyber-security-from-scratch-to-advance-level/) and find attacks in sample logs with SQL or Python.

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which SQL clause filters groups after counting: `WHERE` or `HAVING`?

<details><summary>Show answer</summary>

`HAVING`.

</details>

**2.** Which Python class is useful for counting failures per IP?

<details><summary>Show answer</summary>

`collections.Counter`.

</details>

### Medium

**3.** Write SQL that finds IPs which failed against at least 5 different users.

<details><summary>Show answer</summary>

```sql
SELECT src_ip, COUNT(DISTINCT username) AS users_tried
FROM auth_events
WHERE outcome = 'failure'
GROUP BY src_ip
HAVING COUNT(DISTINCT username) >= 5;
```

</details>

**4.** The same log file was loaded twice. How does this affect a brute force rule?

<details><summary>Show answer</summary>

Counts double, which creates false positives. Remove duplicates with a reliable event ID or a full set of identifying fields.

</details>

### Hard

**5.** `WHERE country <> 'IN'` does not return rows where country is NULL. Why does this matter?

<details><summary>Show answer</summary>

A comparison with NULL is unknown, so those rows disappear and an attack could be missed. Handle NULL directly and monitor how often it happens.

</details>

**6.** Write SQL that finds a user who logged in successfully within 10 minutes after a failure from the same IP. `ts` is in seconds.

<details><summary>Show answer</summary>

```sql
SELECT DISTINCT s.username
FROM auth_events s
JOIN auth_events f
  ON f.username = s.username AND f.src_ip = s.src_ip
 AND f.ts < s.ts AND f.ts >= s.ts - 600
WHERE s.outcome = 'success' AND f.outcome = 'failure';
```

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 5: Cryptography](05-cryptography.md)
