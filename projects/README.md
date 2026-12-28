# Projects

Build these in order, or choose the ones that match your target role.

| # | Project | Level | Skills shown |
|---|---|---|---|
| 1 | [Login attack detector](01-login-attack-detector/README.md) (working code) | Beginner | Python, SQL, detection, testing |
| 2 | [Home SOC lab](02-home-soc-lab.md) | Intermediate | SIEM, Linux, triage |
| 3 | [Web application assessment](03-web-app-security-assessment.md) | Intermediate | OWASP, Burp Suite, reporting |
| 4 | [Cloud security audit](04-cloud-security-audit.md) | Advanced | AWS, IAM, risk |
| 5 | [DevSecOps pipeline](05-devsecops-pipeline.md) | Advanced | GitHub Actions, SAST, SCA |
| 6 | [LLM security testing](06-llm-security-testing.md) | Advanced | AI security, test design |
| 7 | [Incident response capstone](07-incident-response-capstone.md) | Advanced | Investigation, writing |

```mermaid
flowchart LR
    P1[1 Detector] --> P2[2 SOC lab] --> P7[7 Incident capstone]
    P3[3 Web assessment] --> P5[5 DevSecOps] --> P6[6 LLM testing]
    P4[4 Cloud audit] --> P5
```

## Rules for every project

1. Test only systems you own or are allowed to test.
2. Never publish passwords, keys, real personal data or your employer's data.
3. Write a README: the problem, design, how to run it, results, limits and what you learned.
4. Do the work yourself. In an interview, you must be able to explain every line.
