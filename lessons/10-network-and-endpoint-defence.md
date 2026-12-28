# Lesson 10: Network and Endpoint Defence

**Level:** Intermediate | **Goal:** Know what each defence does and where it belongs.

## Layers of defence

```mermaid
flowchart LR
    I[Internet] --> F[Firewall] --> W[Web application firewall] --> D[DMZ: public web servers]
    D --> S[Internal firewall] --> A[Application network] --> B[(Database network)]
    F -.logs.-> M[SIEM]
    W -.logs.-> M
    A -.EDR alerts.-> M
```

**Segmentation** splits the network so that one compromised machine cannot reach everything. The public web server sits in a **DMZ**, and the database is never directly on the internet.

## Know your tools

| Tool | What it does |
|---|---|
| Firewall | Allows or blocks traffic using rules |
| WAF | Filters web attacks against applications |
| IDS | Detects and alerts |
| IPS | Detects and blocks |
| EDR | Watches processes, files and connections on devices |
| XDR | Connects signals from endpoints, email, cloud and identity |
| DLP | Looks for sensitive data leaving the organisation |

## Detection methods

- **Signature-based:** matches known bad patterns. Accurate for known threats, weak against new ones.
- **Behaviour-based:** looks for unusual activity. Can find new threats, but gives more false alarms.

## Hardening checklist

- [ ] Remove software and services you do not need
- [ ] Change default passwords
- [ ] Patch quickly, starting with internet-facing systems
- [ ] Use MFA for remote and administrator access
- [ ] Remove local administrator rights from normal users
- [ ] Encrypt disks
- [ ] Keep tested backups, including an offline or unchangeable copy

[CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks) give detailed settings for many products.

## Email protection

| Record | Purpose |
|---|---|
| **SPF** | Lists servers allowed to send for the domain |
| **DKIM** | Signs messages so changes can be detected |
| **DMARC** | Says what to do when checks fail, and links them to the visible sender |

## Hands-on

```bash
dig +short TXT _dmarc.google.com
```

Find the policy (`p=`) and explain what it tells receiving servers to do. Then build [Project 2](../projects/02-home-soc-lab.md).

## Check yourself

1. What is the difference between an IDS and an IPS?
2. Why is a backup connected to the same network risky?

<details><summary>Show answers</summary>

1. An IDS alerts. An IPS sits in the traffic path and can also block.
2. Ransomware may encrypt or delete the backup too.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which one can block traffic: an IDS or an IPS?

<details><summary>Show answer</summary>

An IPS.

</details>

**2.** Where should a public web server normally sit?

<details><summary>Show answer</summary>

In a DMZ or a separate public zone, not in the database network.

</details>

### Medium

**3.** A firewall must let the web server reach the database on port 3306 only. Describe the rule.

<details><summary>Show answer</summary>

Allow source web server, destination database server, TCP 3306. Deny other traffic by default and log it.

</details>

**4.** What does DMARC `p=none` do?

<details><summary>Show answer</summary>

It asks receivers to take no special action on failed messages, and allows reporting. It is a monitoring step, not strong protection.

</details>

### Hard

**5.** Ransomware starts on one office laptop. Name four controls that could limit the damage.

<details><summary>Show answer</summary>

EDR, segmentation, no local admin rights and offline or unchangeable backups. MFA for admin access and application control are also good answers.

</details>

**6.** EDR reports that a word processor started PowerShell, which contacted the internet. What do you check, and what might you do?

<details><summary>Show answer</summary>

Check the document, command, destination, user and similar events. This is suspicious, so isolate the device if evidence supports it, keep evidence and search for the same file elsewhere.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 11: SOC, SIEM and logs](11-soc-and-siem.md)
