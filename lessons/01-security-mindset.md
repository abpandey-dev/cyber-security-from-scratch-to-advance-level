# Lesson 1: The Security Mindset

**Level:** Beginner | **Goal:** Understand what security protects and how to describe risk.

## The CIA triad

Almost everything in security protects one of three goals.

```mermaid
flowchart TD
    S[Security goals] --> C[Confidentiality]
    S --> I[Integrity]
    S --> A[Availability]
    C --> C1[Only the right people can see the data]
    I --> I1[The data is correct and not wrongly changed]
    A --> A1[The system works when people need it]
```

| Goal | Attack that breaks it | Control that protects it |
|---|---|---|
| Confidentiality | Stolen customer records | Encryption, access control |
| Integrity | Changed bank balance | Hashing, audit logs, approvals |
| Availability | Ransomware, denial of service | Backups, spare capacity |

One incident can break more than one goal. Ransomware blocks access to files (availability), and many groups also steal them first (confidentiality).

## Words people mix up

| Word | Meaning | House example |
|---|---|---|
| **Asset** | Something worth protecting | Jewellery |
| **Threat** | Something that could cause harm | A burglar |
| **Vulnerability** | A weakness | An unlocked window |
| **Exploit** | The method that uses the weakness | Climbing through the window |
| **Risk** | How likely the harm is, and how bad | Likely theft of expensive jewellery |
| **Control** | Something that reduces the risk | A lock or an alarm |

```mermaid
flowchart LR
    T[Threat] -->|uses| V[Vulnerability]
    V -->|harms| A[Asset]
    T --> R[Risk = likelihood x impact]
    A --> R
    K[Control] -->|reduces| R
```

## Three principles you will use every day

1. **Least privilege:** give only the access that is needed.
2. **Defence in depth:** use several layers, because any one of them can fail.
3. **Assume breach:** plan how you will notice and respond, not only how you will prevent.

## Hands-on

Pick an app you use daily. Write down one asset, one threat, one vulnerability and one control. Then say which CIA goal is most important for that app, and why.

## Check yourself

1. A website is flooded with traffic and goes offline. Which goal is broken?
2. A server has an unpatched bug, but it is switched off and disconnected. Is there a vulnerability? Is the risk high?

<details><summary>Show answers</summary>

1. Availability.
2. The vulnerability exists, but the risk is low because an attacker cannot currently reach it.

</details>

**Next:** [Lesson 2: Networking](02-networking.md)
