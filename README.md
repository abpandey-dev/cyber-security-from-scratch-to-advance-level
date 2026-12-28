# Cyber Security from Scratch to Advance Level

A free, topic-wise path from zero knowledge to job-ready, with simple lessons, diagrams, practical projects and interview questions.

**27 lessons | 162 practice questions | 7 projects | 66 interview questions | 230 Security+ exam questions**

Topics were checked against [five leading courses](COURSE-COMPARISON.md): Google, ISC2 CC, CompTIA Security+, SANS SEC401 and CEH.

## Practice lab

**[Open the Log Investigation Lab](https://abpandey-dev.github.io/cyber-security-from-scratch-to-advance-level/)**: find attacks in sample logs with SQL or Python. There are 10 cases, from counting failed logins to finding malware that calls home on a timer. It is free, runs in your browser and checks your answers.

## Roadmap

```mermaid
flowchart LR
    A["Stage 1: Foundations<br/>Lessons 1-5"] --> B["Stage 2: Core security<br/>Lessons 6-9"]
    B --> C["Stage 3: Defence<br/>Lessons 10-13"]
    C --> D["Stage 4: Advanced<br/>Lessons 14-17"]
    D --> E["Stage 5: Complete the picture<br/>Lessons 19-27"]
    E --> F["Stage 6: Job-ready<br/>Lesson 18, projects, interviews"]
```

## Lessons

| # | Topic | You will be able to |
|---|---|---|
| **Stage 1** | **Foundations** | |
| 1 | [Security mindset](lessons/01-security-mindset.md) | Explain CIA, threats and risk |
| 2 | [Networking](lessons/02-networking.md) | Follow a web request |
| 3 | [Linux and Windows](lessons/03-linux-and-windows.md) | Find important logs and settings |
| 4 | [Python and SQL](lessons/04-python-and-sql.md) | Search logs for attacks |
| 5 | [Cryptography](lessons/05-cryptography.md) | Choose encryption or hashing |
| **Stage 2** | **Core security** | |
| 6 | [Identity and access](lessons/06-identity-and-access.md) | Design safer access |
| 7 | [How attacks work](lessons/07-how-attacks-work.md) | Map attacks to MITRE ATT&CK |
| 8 | [Web security](lessons/08-web-security.md) | Explain the OWASP Top 10 |
| 9 | [Vulnerabilities and pentesting](lessons/09-vulnerability-and-pentesting.md) | Find, rank and report weaknesses |
| **Stage 3** | **Defence** | |
| 10 | [Network and endpoint defence](lessons/10-network-and-endpoint-defence.md) | Build layers of protection |
| 11 | [SOC and SIEM](lessons/11-soc-and-siem.md) | Triage alerts |
| 12 | [Detection engineering](lessons/12-detection-engineering.md) | Write and test detections |
| 13 | [Incident response](lessons/13-incident-response.md) | Handle an incident |
| **Stage 4** | **Advanced** | |
| 14 | [Cloud and containers](lessons/14-cloud-and-containers.md) | Find unsafe cloud settings |
| 15 | [DevSecOps and supply chain](lessons/15-devsecops-and-supply-chain.md) | Secure how software is built |
| 16 | [AI security](lessons/16-ai-security.md) | Test AI applications |
| 17 | [Governance, risk and compliance](lessons/17-governance-risk-compliance.md) | Explain risk to a business |
| **Stage 5** | **Complete the picture** | |
| 19 | [Network design and attacks](lessons/19-network-design-and-attacks.md) | Read subnets and separate networks |
| 20 | [Wireless, mobile and macOS](lessons/20-wireless-mobile-macos.md) | Protect Wi-Fi, phones and Macs |
| 21 | [IoT and industrial security](lessons/21-iot-and-ot-security.md) | Protect physical systems safely |
| 22 | [Data protection, privacy and PKI](lessons/22-data-protection-and-privacy.md) | Classify, hide and delete data |
| 23 | [Business continuity](lessons/23-business-continuity.md) | Plan backups and recovery |
| 24 | [People, physical security and ethics](lessons/24-people-physical-and-ethics.md) | Stop social engineering |
| 25 | [Threat intelligence, OSINT and malware](lessons/25-threat-intel-osint-malware.md) | Turn information into action |
| 26 | [Assets, change and risk](lessons/26-assets-change-and-risk.md) | Calculate risk and manage change |
| 27 | [Software and API weaknesses](lessons/27-software-and-api-weaknesses.md) | Find deeper software flaws |
| **Stage 6** | **Career (do this last)** | |
| 18 | [Becoming job-ready](lessons/18-becoming-job-ready.md) | Choose a role and prepare |

## Projects

| # | Project | Level |
|---|---|---|
| 1 | [Login attack detector](projects/01-login-attack-detector/README.md) (working code) | Beginner |
| 2 | [Home SOC lab](projects/02-home-soc-lab.md) | Intermediate |
| 3 | [Web application assessment](projects/03-web-app-security-assessment.md) | Intermediate |
| 4 | [Cloud security audit](projects/04-cloud-security-audit.md) | Advanced |
| 5 | [DevSecOps pipeline](projects/05-devsecops-pipeline.md) | Advanced |
| 6 | [LLM security testing](projects/06-llm-security-testing.md) | Advanced |
| 7 | [Incident response capstone](projects/07-incident-response-capstone.md) | Advanced |

Project 1 includes finished code. Projects 2 to 7 are step-by-step guides for you to build.

## Security+ exam preparation

- [Study guide](security-plus/README.md) for the current exam, V8 (SY0-801): an 8-week plan, all 27 objectives linked to lessons, and hands-on tasks.
- [Mock tests](https://abpandey-dev.github.io/cyber-security-from-scratch-to-advance-level/mock-test/): two timed tests of 90 questions and 50 practice questions by topic.

You do not need a certificate to work in security, but it can help a beginner get an interview.

## Interview preparation

[Practise all the questions by topic](interview/README.md), with hidden answers so that you can test yourself.

## How to study

```mermaid
flowchart LR
    R[Read one lesson] --> H[Do the hands-on task] --> Q[Practice: easy, medium, hard] --> S{5 or 6 correct?}
    S -->|Yes| N[Next lesson]
    S -->|No| R
```

At 8 to 10 hours a week, plan for roughly 9 to 12 months. These lessons are the map. Labs, projects and repetition build the skill, and no course can guarantee a job.

## Legal and ethical use

Test only systems that you own or have clear written permission to test. Never publish secrets, personal data or employer data.
