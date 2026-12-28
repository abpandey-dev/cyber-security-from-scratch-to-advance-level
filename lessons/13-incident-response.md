# Lesson 13: Incident Response and Forensics

**Level:** Advanced | **Goal:** Stay organised when something goes wrong, and protect the evidence.

## The response process

```mermaid
flowchart LR
    P[Prepare] --> I[Identify] --> C[Contain] --> E[Remove the cause] --> R[Recover] --> L[Learn]
    L --> P
```

This six-step model is widely used in training. NIST SP 800-61 Revision 3 (2025) links incident response to the wider NIST Cybersecurity Framework 2.0.

## Containment choices

| Action | Benefit | Cost |
|---|---|---|
| Isolate the device with EDR | Stops spread, keeps memory | User cannot work |
| Disable the account | Stops use of the login | Interrupts the business |
| End active sessions | Stops stolen session tokens | User must log in again |
| Switch off the machine | Stops activity | Loses evidence in memory |

Resetting a password may not end existing sessions, so do both.

## Collect the evidence that disappears first

```mermaid
flowchart TD
    A[Memory and network connections] --> B[Running processes] --> C[Disk] --> D[Remote logs] --> E[Backups]
```

This is the **order of volatility**. Also keep:

- A **hash** of each evidence file, to show it has not changed
- A **chain of custody**: who had the evidence, when and why
- A working copy, so you never analyse the original

## Ransomware: the first hour

1. Isolate affected machines, but avoid switching them off if you can.
2. Call the incident lead, and legal and communications teams.
3. Protect the backups and check that they are clean.
4. Find the entry point and how far it spread.
5. Save evidence before rebuilding.

Notification deadlines depend on law and location. Under GDPR, a reportable personal data breach generally goes to the regulator within 72 hours of becoming aware. Legal decides, but responders must provide facts quickly.

## Blameless review

Ask: What happened? What helped? What slowed us down? Which change prevents this next time? Give every action an owner and a date.

## Hands-on

Complete [Project 7](../projects/07-incident-response-capstone.md).

## Check yourself

1. Why not immediately wipe and rebuild an infected server?
2. A user's password was reset, but the attacker is still in the mailbox. Why?

<details><summary>Show answers</summary>

1. You could lose evidence and miss how they got in, so they may return the same way.
2. A session token, app permission, forwarding rule or added MFA device may still work.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which step comes after containment in the six-step model?

<details><summary>Show answer</summary>

Eradication: remove the cause.

</details>

**2.** Which should you collect first: memory or disk?

<details><summary>Show answer</summary>

Memory, because it disappears first.

</details>

### Medium

**3.** A mailbox is compromised. Name four things to check besides the password.

<details><summary>Show answer</summary>

Active sessions, forwarding and inbox rules, connected apps, and MFA devices. Sent and read messages also matter.

</details>

**4.** Why calculate a hash of a disk image?

<details><summary>Show answer</summary>

To show later that the evidence has not changed.

</details>

### Hard

**5.** A web server is compromised but earns money every minute. The manager says not to switch it off. What options do you offer?

<details><summary>Show answer</summary>

Move traffic to a clean server, isolate the server while keeping it running, block the attacker's path, and collect evidence. Explain the risk and get a recorded decision from the incident lead.

</details>

**6.** Create a timeline: 09:20 file download, 09:05 phishing click, 09:12 new login, 10:00 alert. What are the time to detect and the likely entry point?

<details><summary>Show answer</summary>

Order: 09:05, 09:12, 09:20, 10:00. The phishing click is the likely entry point. Time to detect is 55 minutes from the click.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 14: Cloud and container security](14-cloud-and-containers.md)
