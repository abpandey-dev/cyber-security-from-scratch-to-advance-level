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

**Next:** [Lesson 18: Becoming job-ready](18-becoming-job-ready.md)
