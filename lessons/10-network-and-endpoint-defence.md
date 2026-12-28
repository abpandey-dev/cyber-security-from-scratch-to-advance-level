# Lesson 10: Network and Endpoint Defence

**Level:** Intermediate | **Goal:** Know what each defence does and where it belongs.

## Layers of defence

```mermaid
flowchart LR
    I[Internet] --> F[Firewall] --> W[Web application firewall] --> D[DMZ: public web servers]
    D --> S[Internal firewall] --> A[Application network] --> B[(Database network)]
    F -.logs.-> M[SIEM]
    W -.logs.-> M
    A -.EDR alerts.-> M
```

**Segmentation** splits the network so that one compromised machine cannot reach everything. The public web server sits in a **DMZ**, and the database is never directly on the internet.

## Know your tools

| Tool | What it does |
|---|---|
| Firewall | Allows or blocks traffic using rules |
| WAF | Filters web attacks against applications |
| IDS | Detects and alerts |
| IPS | Detects and blocks |
| EDR | Watches processes, files and connections on devices |
| XDR | Connects signals from endpoints, email, cloud and identity |
| DLP | Looks for sensitive data leaving the organisation |

## Detection methods

- **Signature-based:** matches known bad patterns. Accurate for known threats, weak against new ones.
- **Behaviour-based:** looks for unusual activity. Can find new threats, but gives more false alarms.

## Hardening checklist

- [ ] Remove software and services you do not need
- [ ] Change default passwords
- [ ] Patch quickly, starting with internet-facing systems
- [ ] Use MFA for remote and administrator access
- [ ] Remove local administrator rights from normal users
- [ ] Encrypt disks
- [ ] Keep tested backups, including an offline or unchangeable copy

[CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks) give detailed settings for many products.

## Email protection

| Record | Purpose |
|---|---|
| **SPF** | Lists servers allowed to send for the domain |
| **DKIM** | Signs messages so changes can be detected |
| **DMARC** | Says what to do when checks fail, and links them to the visible sender |

## Hands-on

```bash
dig +short TXT _dmarc.google.com
```

Find the policy (`p=`) and explain what it tells receiving servers to do. Then build [Project 2](../projects/02-home-soc-lab.md).

## Check yourself

1. What is the difference between an IDS and an IPS?
2. Why is a backup connected to the same network risky?

<details><summary>Show answers</summary>

1. An IDS alerts. An IPS sits in the traffic path and can also block.
2. Ransomware may encrypt or delete the backup too.

</details>

**Next:** [Lesson 11: SOC, SIEM and logs](11-soc-and-siem.md)
