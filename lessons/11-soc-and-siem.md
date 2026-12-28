# Lesson 11: SOC, SIEM and Logs

**Level:** Intermediate | **Goal:** Investigate an alert the way a SOC analyst does.

A **SOC** (Security Operations Centre) is the team that monitors and responds. A **SIEM** collects logs, searches them and raises alerts. Examples include Splunk, Microsoft Sentinel, Elastic and Wazuh.

## How data becomes an alert

```mermaid
flowchart LR
    S[Servers, cloud, identity, endpoints] --> C[Collect] --> N[Parse and normalise]
    N --> E[Enrich: location, owner, threat intel] --> D[Detection rules] --> A[Alert] --> T[Analyst triage]
```

This is a data pipeline. If a field is NULL or a source stops sending, a rule can go silent without any error.

## Triage: what to do with an alert

```mermaid
flowchart TD
    A[Alert] --> Q1{Is the data correct?}
    Q1 -->|No| F[Fix the rule or the log source]
    Q1 -->|Yes| Q2{Is the activity expected?}
    Q2 -->|Yes| B[Close with evidence, tune if needed]
    Q2 -->|No or unsure| Q3{Is there harm or wider spread?}
    Q3 -->|Yes| E[Escalate to incident response]
    Q3 -->|Unclear| M[Collect more evidence]
    M --> Q3
```

## Alert results

| | Attack happened | No attack |
|---|---|---|
| **Alert fired** | True positive | False positive |
| **No alert** | False negative | True negative |

Too many false positives cause **alert fatigue**. False negatives are attacks you miss.

## Example investigation notes

> **Alert:** Successful login after 14 failures for `finance.lead`.
> **Evidence:** All attempts came from one external IP in six minutes. The user normally logs in from another country. A mailbox forwarding rule was created three minutes later.
> **Decision:** Likely account compromise. Escalated.
> **Action requested:** End sessions, reset credentials, remove the rule, and check which emails were accessed.

Good notes separate **facts** from **conclusions**.

## Useful measurements

- **MTTD:** average time to detect
- **MTTR:** average time to respond (some teams mean "recover", so ask)
- False positive rate, and percentage of important log sources that are healthy

## Hands-on

Write triage notes for each alert produced by [Project 1](../projects/01-login-attack-detector/README.md): evidence, decision and action.

## Check yourself

1. Alerts suddenly drop to zero. Is that good news?
2. Which event suggests that someone is hiding activity on Windows: 4624 or 1102?

<details><summary>Show answers</summary>

1. Not necessarily. Check the log source, the parser and the rule first.
2. 1102, which means the security log was cleared.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** What does SIEM stand for?

<details><summary>Show answer</summary>

Security Information and Event Management.

</details>

**2.** An alert fires for a planned, approved scan. Which alert result is it?

<details><summary>Show answer</summary>

A false positive for an attack. Some teams call it a "benign true positive", because the rule correctly saw the activity.

</details>

### Medium

**3.** Name four facts to collect for a suspicious login alert.

<details><summary>Show answer</summary>

User, time, source IP and location, device, MFA result, and actions after login. Any four.

</details>

**4.** Log time is in UTC, but the user reports 10:00 in India. What UTC time do you search?

<details><summary>Show answer</summary>

04:30 UTC, because India is UTC+5:30.

</details>

### Hard

**5.** You have three alerts: malware blocked on one laptop, an admin account logging in from a new country, and 20 failed logins on a test account. Which one first?

<details><summary>Show answer</summary>

Usually the admin login, because the possible impact is highest and it succeeded. Confirm quickly that the malware was fully blocked, then check the test account.

</details>

**6.** Write a short triage note: user `ravi` had 30 failures and then a success from a new IP. No activity followed for 10 minutes.

<details><summary>Show answer</summary>

Include evidence, assessment, unknowns and action. Example: "30 failures then success from a new IP. Possible compromise; user not yet confirmed. Ended sessions, asked the user through a known contact, reset credentials, and continuing to check mailbox and app activity."

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 12: Detection engineering and threat hunting](12-detection-engineering.md)
