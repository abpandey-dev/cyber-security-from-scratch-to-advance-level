# Project 4: Cloud Security Audit

**Goal:** Find and fix unsafe settings in your own AWS test account.

> **Cost:** Set a budget alert before you begin, use small resources and delete everything afterwards. Never use a company account without permission.

```mermaid
flowchart LR
    A[Test account] --> B[Baseline scan] --> C[Review by hand] --> D[Fix] --> E[Scan again] --> F[Report]
```

## Steps

1. Protect the root user with MFA, and use separate administrator access for daily work.
2. Create a small set of resources with Terraform: a private bucket, a role and a security group.
3. Scan the account with [Prowler](https://docs.prowler.com/), using read-only access.
4. Review by hand: public access, `*` permissions, old access keys, open ports, encryption, and logging.
5. Choose the five most important findings. Rank them by exposure and impact, not only by the tool's label.
6. Fix them in Terraform and scan again.
7. Use CloudTrail to answer: who changed this setting, when, and from where?
8. Destroy the resources and check the bill.

## Data-focused extension

Put **fake** personal data in a bucket. Design access so that an analyst can read only a masked version, then prove it with an allowed test and a denied test.

## Deliverables

- [ ] Terraform code with no secrets or state files
- [ ] Before and after results
- [ ] Five findings with risk, fix and evidence
- [ ] A least-privilege policy that you can explain line by line

## Interview talking point

"The tool said this was high risk. I ranked it differently because..."
