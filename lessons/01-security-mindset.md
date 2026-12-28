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

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** A colleague reads payroll files that they should not see. Which CIA goal is broken?

<details><summary>Show answer</summary>

Confidentiality.

</details>

**2.** Label each one as a threat, vulnerability or control: a criminal group, a weak password, MFA.

<details><summary>Show answer</summary>

Threat, vulnerability, control.

</details>

### Medium

**3.** A fire destroys the only server that holds the orders database. Which goal is broken, and which control would have helped?

<details><summary>Show answer</summary>

Availability. A tested off-site backup or a second site would have helped.

</details>

**4.** System A has a severe bug but no network access. System B has a medium bug and is open to the internet. Which would you usually look at first?

<details><summary>Show answer</summary>

Usually B, because attackers can reach it. Confirm with asset value and whether the bug is being exploited.

</details>

### Hard

**5.** A company buys an expensive firewall and says it is now secure. Use two principles to explain the problem.

<details><summary>Show answer</summary>

Defence in depth: one control can fail. Assume breach: it also needs monitoring, response and recovery.

</details>

**6.** Design three layers of protection for a laptop that holds customer data. Name the goal each layer protects.

<details><summary>Show answer</summary>

Example: disk encryption (confidentiality), signed updates and EDR (integrity), backup (availability). Other answers are fine if the link is clear.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 2: Networking](02-networking.md)
