# Lesson 7: How Attacks Work

**Level:** Intermediate | **Goal:** Describe an attack step by step, using the language the industry uses.

## A typical attack

```mermaid
flowchart LR
    A[Research the target] --> B[Get in] --> C[Run code] --> D[Stay in]
    D --> E[Gain more rights] --> F[Move to other systems] --> G[Collect data] --> H[Steal or encrypt]
```

Attackers need several steps to succeed, and each one gives defenders a chance to notice.

## MITRE ATT&CK

[MITRE ATT&CK](https://attack.mitre.org/) is a public knowledge base of real attacker behaviour.

- **Tactic:** the goal, such as Credential Access.
- **Technique:** how it is done, such as Brute Force (`T1110`).
- **Procedure:** exactly how a specific group did it.

| Step | Technique | Where to look |
|---|---|---|
| Phishing email | T1566 | Email gateway logs |
| Password guessing | T1110 | Login logs |
| Stolen account used | T1078 | Unusual location or time |
| PowerShell used | T1059.001 | Process and script logs |
| Data encrypted | T1486 | Many files changed quickly |

## Common malware

| Type | What it does |
|---|---|
| Virus | Attaches to files and needs someone to run them |
| Worm | Spreads by itself |
| Trojan | Pretends to be useful software |
| Ransomware | Encrypts data and demands payment |
| Infostealer | Steals passwords, cookies and tokens |
| Rootkit | Hides deep in the system |

Stolen session cookies are important: they can let an attacker use an account without repeating the MFA step.

## Social engineering

Phishing works because it pushes on urgency, authority, fear or curiosity. Variants include **spear phishing** (targeted), **vishing** (voice) and **business email compromise** (fake payment requests).

## Hard and easy things for attackers to change

```mermaid
flowchart TD
    T[Behaviours: very hard to change] --> O[Tools: hard]
    O --> N[Network and host artifacts: annoying]
    N --> D[Domain names: simple]
    D --> I[IP addresses: easy]
    I --> H[File hashes: trivial]
```

This is the **Pyramid of Pain**. Detecting behaviour lasts longer than blocking a list of IP addresses.

## Hands-on

Choose a public incident report from [CISA advisories](https://www.cisa.gov/news-events/cybersecurity-advisories). Map five of its steps to ATT&CK techniques, and write one log source for each.

## Check yourself

1. Is "Persistence" a tactic or a technique?
2. Why is blocking one file hash weak protection?

<details><summary>Show answers</summary>

1. A tactic. Creating a scheduled task is one technique that achieves it.
2. Any small change to the file creates a new hash.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Is phishing for initial access a tactic or a technique?

<details><summary>Show answer</summary>

Phishing is a technique (T1566). Initial Access is the tactic.

</details>

**2.** Which malware spreads by itself: a worm or a trojan?

<details><summary>Show answer</summary>

A worm.

</details>

### Medium

**3.** Put these in a common order: steal data, phishing email, move to another server, steal a password.

<details><summary>Show answer</summary>

Phishing email, steal a password, move to another server, steal data.

</details>

**4.** Which is harder for an attacker to change: an IP address or their way of moving between systems?

<details><summary>Show answer</summary>

Their behaviour. It is near the top of the Pyramid of Pain.

</details>

### Hard

**5.** An infostealer ran on a laptop. The user changed the password on that same laptop. Why is this not enough?

<details><summary>Show answer</summary>

The malware may capture the new password, and stolen session cookies may still work. Use a clean device, end all sessions, rotate other secrets and rebuild the laptop.

</details>

**6.** For an attack using phishing, PowerShell and a scheduled task, name one log source and one prevention for each.

<details><summary>Show answer</summary>

Phishing: email logs, email filtering. PowerShell: script block logs, application control. Scheduled task: Windows task or process logs, fewer admin rights.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 8: Web security](08-web-security.md)
