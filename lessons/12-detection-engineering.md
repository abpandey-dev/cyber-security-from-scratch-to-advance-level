# Lesson 12: Detection Engineering and Threat Hunting

**Level:** Advanced | **Goal:** Build detection rules that are tested, explained and maintained.

## Detection lifecycle

```mermaid
flowchart LR
    T[Choose a threat] --> L[Check that logs exist] --> W[Write rule] --> V[Test with good and bad data]
    V --> D[Deploy] --> M[Measure] --> U[Tune or retire] --> T
```

Treat rules like code: store them in Git, review changes, test them and record versions. This is **detection as code**.

## A Sigma rule

[Sigma](https://sigmahq.io/) is a shared format that can be converted for different SIEM products.

```yaml
title: Windows Security Log Cleared
id: 6f0c2b8e-3a51-4d0e-9c43-1b7f2f6a9d10
status: experimental
description: Detects clearing of the Windows Security event log.
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 1102
  condition: selection
falsepositives:
  - Approved administrator maintenance
level: high
tags:
  - attack.t1070.001
```

## Precision and recall

- **Precision** = true positives / all alerts. "When we alert, how often are we right?"
- **Recall** = true positives / all real attacks. "How many attacks do we catch?"

Example: there are 10 real attacks. A rule raises 20 alerts and 8 are real. Precision is 8/20 = 40%, and recall is 8/10 = 80%.

Raising a threshold usually improves precision but lowers recall.

## Threat hunting

An alert waits for a rule. A **hunt** starts with a question.

```mermaid
flowchart LR
    H[Hypothesis] --> D[Find the data] --> A[Analyse] --> R{Found something?}
    R -->|Yes| I[Respond]
    R -->|No| G[Record result and logging gaps]
    I --> N[Create a new detection]
    G --> N
```

A good hypothesis is specific: "An attacker with a stolen account may create mailbox forwarding rules to outside addresses."

## Before a rule goes live

- [ ] It maps to a real threat or ATT&CK technique
- [ ] The required fields are present and correct
- [ ] It fires on attack data and stays quiet on normal data
- [ ] Known false positives are written down
- [ ] The analyst knows what to do when it fires

## Hands-on

Add a new detection to Project 1: a user who logs in successfully from two or more new IP addresses within an hour. Write the tests first.

## Check yourself

1. A rule has 95% precision and 10% recall. Is it good?
2. How could late-arriving logs break a rule that searches the last five minutes?

<details><summary>Show answers</summary>

1. Its alerts are trustworthy, but it misses 90% of attacks. It needs other rules beside it.
2. Events that arrive after the search has run are never checked. Search with an overlap or use ingestion time, and remove duplicates.

</details>

## Practice

**Write real queries:** open the [Log Investigation Lab](https://abpandey-dev.github.io/cyber-security-from-scratch-to-advance-level/) and find attacks in sample logs with SQL or Python.

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** What does precision tell you?

<details><summary>Show answer</summary>

How often an alert is correct.

</details>

**2.** Which comes first: writing the rule or checking that the logs exist?

<details><summary>Show answer</summary>

Checking that the logs exist.

</details>

### Medium

**3.** There are 20 attacks. The rule raises 25 alerts and 15 are real. Calculate precision and recall.

<details><summary>Show answer</summary>

Precision 15/25 = 60%. Recall 15/20 = 75%.

</details>

**4.** Write a hunting hypothesis for stolen cloud keys.

<details><summary>Show answer</summary>

Example: "If a key was stolen, we may see it used from a new network or for actions it has never performed."

</details>

### Hard

**5.** A rule creates 200 alerts a day, and 190 come from one backup server. What is a safe way to tune it?

<details><summary>Show answer</summary>

Confirm the behaviour, then exclude the exact combination of server, account and process, not the whole server. Record the reason, owner and review date, then test that an attack from that server is still detected.

</details>

**6.** Write five test cases for "10 failures in 10 minutes".

<details><summary>Show answer</summary>

Nine failures (no alert), ten failures (alert), ten failures over eleven minutes (no alert), duplicate events, and late or out-of-order events. NULL username or IP is also a strong test.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 13: Incident response and forensics](13-incident-response.md)
