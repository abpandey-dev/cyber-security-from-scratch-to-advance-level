# Lesson 17: Governance, Risk and Compliance (GRC)

**Level:** Intermediate to advanced | **Goal:** Explain security in business terms.

- **Governance:** who decides, and what are the rules?
- **Risk:** what could go wrong, and what will we do about it?
- **Compliance:** can we show that we meet our obligations?

## Four ways to handle risk

```mermaid
flowchart TD
    R[Risk found] --> A[Assess likelihood and impact]
    A --> M[Mitigate: add controls]
    A --> T[Transfer: insurance or contract]
    A --> V[Avoid: stop the activity]
    A --> C[Accept: approved by the risk owner]
    M --> N[Review the remaining risk]
```

The security team advises. The **business risk owner** accepts the risk, and the decision should be recorded.

## Example risk register entry

| Field | Example |
|---|---|
| Risk | Former staff may still access customer data because removal is manual |
| Likelihood / impact | Medium / High |
| Treatment | Automate account removal from the HR system |
| Owner | Head of IT |
| Due | 31 March |
| Remaining risk | Low, with a quarterly access review |

## Frameworks and rules

| Name | What it is |
|---|---|
| **NIST CSF 2.0** | A framework: Govern, Identify, Protect, Detect, Respond, Recover |
| **ISO/IEC 27001** | A standard for a security management system; organisations can be certified |
| **SOC 2** | An auditor's report on a service provider's controls |
| **PCI DSS** | Requirements for organisations that handle payment card data |
| **GDPR** | EU data protection law |
| **HIPAA** | US health information law |
| **DPDP Act** | India's digital personal data protection law |

## Compliant does not mean secure

Compliance shows that you met certain requirements at a point in time or over a period. Attackers do not check the audit scope.

## Policy, standard and procedure

```mermaid
flowchart LR
    P["Policy: we protect accounts"] --> S["Standard: MFA is required"] --> R["Procedure: steps to set up MFA"]
```

## Hands-on

Write a five-row risk register for an imaginary online shop. Include one third-party risk and one risk that you would accept.

## Check yourself

1. Who should accept a major business risk: the security analyst or the business owner?
2. Does buying cyber insurance remove the risk?

<details><summary>Show answers</summary>

1. The accountable business owner, using advice from security.
2. No. It transfers part of the financial impact. The incident and loss of trust can still happen.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Buying cyber insurance: which risk treatment is it?

<details><summary>Show answer</summary>

Transfer.

</details>

**2.** Which NIST CSF 2.0 function was added in version 2.0?

<details><summary>Show answer</summary>

Govern.

</details>

### Medium

**3.** Policy, standard or procedure: "Passwords must have at least 15 characters"?

<details><summary>Show answer</summary>

A standard.

</details>

**4.** A vendor sends a SOC 2 report. Name three things to check.

<details><summary>Show answer</summary>

Scope, period covered, and exceptions. Also check whether it is Type I or II and what controls your company must run.

</details>

### Hard

**5.** A manager wants to accept a high risk "forever". What do you recommend?

<details><summary>Show answer</summary>

Confirm that the manager has authority, record the impact and reason, add temporary controls, set an expiry date and review it when things change.

</details>

**6.** Write one risk statement for unpatched laptops using cause, event and impact.

<details><summary>Show answer</summary>

Example: "Because laptops miss updates, an attacker could use a known weakness to install ransomware, which could stop work and expose customer data."

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 19: Network design and attacks](19-network-design-and-attacks.md)
