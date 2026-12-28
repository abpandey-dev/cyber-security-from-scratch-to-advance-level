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

**Next:** [Lesson 8: Web security](08-web-security.md)
