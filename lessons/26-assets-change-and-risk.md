# Lesson 26: Assets, Change, Privileged Access and Risk Maths

**Level:** Intermediate to advanced | **Goal:** Run the everyday processes that prevent many incidents.

**Study after:** Lessons 6, 9 and 17

## Asset management

```mermaid
flowchart LR
    B[Buy: check security] --> A[Assign an owner] --> M[Maintain and patch] --> E[End of support] --> D[Wipe and dispose]
```

A good inventory records the owner, location, software, importance and support end date. After **end of life (EOL)**, a product may receive no security fixes.

## Secure baselines

A **baseline** is an approved secure configuration. Create it, deploy it, then watch for **drift**, which is when a system slowly moves away from it. **File integrity monitoring** alerts when important files change.

## Change management

```mermaid
flowchart LR
    R[Request] --> I[Impact and risk review] --> A{Approved?}
    A -->|No| X[Stop or improve]
    A -->|Yes| T[Test] --> D[Deploy in maintenance window] --> V{Works?}
    V -->|Yes| C[Record and close]
    V -->|No| B[Use the back-out plan]
```

Every change needs an owner, a test result, a **back-out plan** and updated documents. Emergency changes can move faster, but should still be recorded and reviewed.

## Privileged access

| Control | Meaning |
|---|---|
| **Separation of duties** | No single person can complete a risky process alone |
| **PAM** | A system that protects and records administrator access |
| **Just-in-time access** | Admin rights only when needed, then removed |
| **Password vault** | Stores and rotates powerful credentials |
| **Break-glass account** | Emergency account that is locked away and closely monitored |

More access models: in **DAC** the owner decides, in **MAC** the system enforces labels such as "Secret", and in **rule-based** control fixed rules decide, such as office hours only.

## Risk in numbers

| Term | Formula |
|---|---|
| **SLE:** loss from one event | Asset value x exposure factor |
| **ARO:** events per year | 0.5 means once every two years |
| **ALE:** expected yearly loss | SLE x ARO |

**Example:** A system is worth 100,000. One incident destroys 40% of its value, and it happens once every two years.

- SLE = 100,000 x 0.40 = 40,000
- ALE = 40,000 x 0.5 = 20,000 a year

If a control costs 5,000 a year and cuts the ALE to 4,000, the yearly benefit is 20,000 - 4,000 - 5,000 = **11,000**. The inputs are estimates, so show a range instead of pretending to be exact.

**Risk appetite** is how much risk the business is willing to take. A **KRI** (key risk indicator) warns that risk is rising, such as a growing number of overdue patches.

## Third-party risk

Before you use a vendor, check what data it receives, its security evidence, how quickly it must report a breach, whether you may audit it, and how data is returned or deleted at the end.

| Agreement | Purpose |
|---|---|
| **SLA** | Service level, such as uptime |
| **NDA** | Keeps information confidential |
| **MOU** | Describes a shared intention |
| **DPA** | Rules for processing personal data |

## Hands-on

Write a change request for "turn on MFA for all staff". Include the impact, test group, support plan, back-out plan and how you will measure success.

## Check yourself

1. An asset is worth 50,000, the exposure factor is 20% and the event happens twice a year. What is the ALE?
2. One person can create a vendor and approve its payment. What is missing?

<details><summary>Show answers</summary>

1. SLE = 10,000. ALE = 10,000 x 2 = 20,000.
2. Separation of duties. Different people should do the two steps.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** What does EOL mean, and why does it matter?

<details><summary>Show answer</summary>

End of life. The product may no longer receive security fixes.

</details>

**2.** What is a back-out plan?

<details><summary>Show answer</summary>

Steps to return to the previous working state if a change fails.

</details>

### Medium

**3.** Asset value 200,000, exposure factor 25%, one event every four years. Find SLE, ARO and ALE.

<details><summary>Show answer</summary>

SLE = 50,000. ARO = 0.25. ALE = 12,500 a year.

</details>

**4.** An administrator uses one powerful account for email and server work. What is the risk, and what is better?

<details><summary>Show answer</summary>

Phishing could give the attacker admin rights. Use a normal account for daily work and separate, just-in-time admin access.

</details>

### Hard

**5.** A control costs 8,000 a year and cuts ALE from 12,500 to 6,000. Is it worth it on numbers alone?

<details><summary>Show answer</summary>

No. It saves 6,500 but costs 8,000, a yearly loss of 1,500. Legal, safety or reputation reasons may still justify it.

</details>

**6.** An urgent patch must go live today. How do you use emergency change management?

<details><summary>Show answer</summary>

Get quick approval from the right owner, run a short test, take a backup, prepare the back-out plan, deploy and watch, then complete the records and review afterwards.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 27: Software and API weaknesses](27-software-and-api-weaknesses.md)
