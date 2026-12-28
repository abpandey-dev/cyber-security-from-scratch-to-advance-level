# Lesson 14: Cloud and Container Security

**Level:** Advanced | **Goal:** Find dangerous cloud settings and understand who is responsible for what.

## Shared responsibility

```mermaid
flowchart TB
    subgraph You["You secure"]
        A[Your data] ~~~ B[Users and permissions] ~~~ C[Settings and code]
    end
    subgraph Provider["Provider secures"]
        D[Buildings] ~~~ E[Hardware] ~~~ F[Core cloud services]
    end
    You --- Provider
```

The exact line depends on the service. With a virtual machine you patch the operating system; with a managed service the provider usually does. Your data and access rules are always your responsibility.

## Common cloud mistakes

| Mistake | Safer choice |
|---|---|
| Storage open to everyone | Block public access by default |
| Permissions such as `*` on `*` | Only the actions and resources needed |
| Long-lived access keys in code | Short-lived credentials through roles |
| SSH or RDP open to `0.0.0.0/0` | Private access through a VPN or session manager |
| Logging switched off | Central logs that attackers cannot delete |

## Read an AWS IAM policy

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::company-reports/*"
    }
  ]
}
```

This allows reading objects from one bucket, and nothing else.

```mermaid
flowchart TD
    R[Request] --> D{Explicit deny?}
    D -->|Yes| X[Denied]
    D -->|No| A{Allowed by the applicable policies?}
    A -->|No| X
    A -->|Yes| O[Allowed]
```

This is simplified, but two rules always help: the default is deny, and an explicit deny wins.

## AWS security services

| Service | Use |
|---|---|
| CloudTrail | Records API activity: who did what |
| GuardDuty | Detects threats |
| Config | Tracks settings and rule compliance |
| KMS | Manages encryption keys |
| Security Hub | Brings findings together |

## Containers and Kubernetes

- Use small, trusted base images and scan them.
- Do not run as root or use privileged mode without a strong reason.
- Never put secrets inside an image.
- In Kubernetes, limit RBAC, add network policies and apply Pod Security Standards.
- Remember that containers share the host kernel, so they are a weaker boundary than virtual machines.

## Hands-on

Do [Project 4](../projects/04-cloud-security-audit.md). [flaws.cloud](http://flaws.cloud/) is a free, legal game about AWS mistakes.

## Check yourself

1. A company leaves its storage bucket public. Is the provider responsible?
2. An IAM user has both Allow and explicit Deny for the same action. What happens?

<details><summary>Show answers</summary>

1. Normally no. Access settings are the customer's responsibility.
2. It is denied.

</details>

**Next:** [Lesson 15: DevSecOps and supply chain](15-devsecops-and-supply-chain.md)
