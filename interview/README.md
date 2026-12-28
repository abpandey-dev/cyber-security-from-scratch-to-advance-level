# Interview Questions

Say your answer aloud **before** you open it. The answers are short models, so add examples from your own projects.

```mermaid
flowchart LR
    R[Read question] --> S[Answer aloud] --> C[Compare] --> G{Clear and complete?}
    G -->|No| L[Review the lesson] --> S
    G -->|Yes| N[Next question]
```

**Topics:** [Fundamentals](#fundamentals) | [Networking](#networking) | [Systems and identity](#systems-and-identity) | [Cryptography](#cryptography) | [Web security](#web-security) | [Vulnerability management](#vulnerability-management) | [SOC and detection](#soc-and-detection) | [Incident response](#incident-response) | [Cloud and DevSecOps](#cloud-and-devsecops) | [AI security](#ai-security) | [GRC](#grc) | [Scenarios](#scenarios) | [Behavioural](#behavioural)

## Fundamentals

<details>
<summary><b>1. What is the CIA triad?</b></summary>

Confidentiality, integrity and availability: keep data private, correct and accessible. Give one example of each.

</details>

<details>
<summary><b>2. What is the difference between a threat, a vulnerability and a risk?</b></summary>

A threat can cause harm, a vulnerability is a weakness, and risk combines the likelihood and impact of the threat using that weakness.

</details>

<details>
<summary><b>3. What is defence in depth?</b></summary>

Several layers of controls, so one failure does not lead to full compromise. Example: MFA, segmentation, EDR and backups.

</details>

<details>
<summary><b>4. What is least privilege?</b></summary>

Giving users and systems only the access they need, for only as long as they need it.

</details>

<details>
<summary><b>5. What are preventive, detective and corrective controls?</b></summary>

They stop, notice and repair problems. Examples are MFA, a SIEM alert and restoring a backup.

</details>

## Networking

<details>
<summary><b>6. What happens when you type a URL into a browser?</b></summary>

DNS lookup, TCP handshake, TLS handshake, HTTP request, server response, then the browser renders the page. Mention caching, and that HTTP/3 uses QUIC over UDP instead of TCP.

</details>

<details>
<summary><b>7. TCP or UDP: what is the difference?</b></summary>

TCP sets up a connection and gives ordered, reliable delivery. UDP has no handshake or delivery guarantee, but has less overhead.

</details>

<details>
<summary><b>8. Explain the TCP three-way handshake.</b></summary>

SYN, SYN-ACK, ACK. A SYN flood abuses it by leaving many connections half open.

</details>

<details>
<summary><b>9. What is the difference between a stateful and a stateless firewall?</b></summary>

A stateful firewall tracks connections and recognises return traffic. A stateless one checks each packet by itself.

</details>

<details>
<summary><b>10. How can attackers abuse DNS?</b></summary>

Spoofing, tunnelling data inside queries, and domains used for phishing or command and control. Long random names and high query volume are clues.

</details>

## Systems and identity

<details>
<summary><b>11. What is the difference between authentication and authorization?</b></summary>

Authentication proves who you are. Authorization decides what you may do.

</details>

<details>
<summary><b>12. Which Windows event IDs do you know?</b></summary>

4624 successful login, 4625 failed login, 4672 special privileges, 4688 new process, 4720 account created, 1102 security log cleared.

</details>

<details>
<summary><b>13. How does Kerberos work, in simple terms?</b></summary>

The user proves identity to the Key Distribution Center and receives a ticket-granting ticket, uses it to request a service ticket, then shows that ticket to the service.

</details>

<details>
<summary><b>14. What does chmod 750 mean?</b></summary>

The owner has read, write and execute. The group has read and execute. Others have nothing.

</details>

<details>
<summary><b>15. Which MFA method resists phishing best, and why?</b></summary>

FIDO2 passkeys or security keys. The login is tied to the real website, so a fake site cannot reuse it.

</details>

<details>
<summary><b>16. What is zero trust?</b></summary>

Access is not granted because of network location. Verify identity, device and context, give least privilege and assume breach.

</details>

## Cryptography

<details>
<summary><b>17. What is the difference between encoding, encryption and hashing?</b></summary>

Encoding changes format and anyone can reverse it. Encryption is reversible with a key. Hashing is a one-way fingerprint.

</details>

<details>
<summary><b>18. How should passwords be stored?</b></summary>

With a slow password hash such as Argon2id, scrypt or bcrypt, and a unique salt for each password.

</details>

<details>
<summary><b>19. What is a salt?</b></summary>

A unique random value added before hashing. It makes equal passwords look different and defeats precomputed tables. It does not need to be secret.

</details>

<details>
<summary><b>20. How does TLS use both types of encryption?</b></summary>

Certificates and asymmetric methods authenticate the server and establish shared keys. Symmetric encryption then protects the data quickly.

</details>

<details>
<summary><b>21. What does a digital signature prove?</b></summary>

That the holder of the private key signed the data and that it has not changed. It does not hide the data.

</details>

## Web security

<details>
<summary><b>22. What is SQL injection and how do you prevent it?</b></summary>

User input changes a database query. Use parameterized queries first, plus least-privilege database accounts and input validation.

</details>

<details>
<summary><b>23. What are the three types of XSS?</b></summary>

Stored, reflected and DOM-based. Prevent it with context-aware output encoding, safe frameworks and a Content Security Policy.

</details>

<details>
<summary><b>24. What is the difference between XSS and CSRF?</b></summary>

XSS runs attacker script in the user's browser on the trusted site. CSRF makes the browser send an unwanted request using the user's session.

</details>

<details>
<summary><b>25. What is SSRF and why is it serious in the cloud?</b></summary>

The server is tricked into making requests. It may reach internal services or the cloud metadata service and expose credentials. Use allow-lists, network limits and IMDSv2 on AWS.

</details>

<details>
<summary><b>26. What is IDOR?</b></summary>

The app uses an ID from the user without checking permission for that object. Fix it with a server-side check on every request.

</details>

<details>
<summary><b>27. What leads the OWASP Top 10:2025?</b></summary>

Broken Access Control, then Security Misconfiguration, then Software Supply Chain Failures.

</details>

## Vulnerability management

<details>
<summary><b>28. What is the difference between a vulnerability scan and a penetration test?</b></summary>

A scan finds possible known weaknesses, mostly automatically. A penetration test checks whether they can be used and shows the impact.

</details>

<details>
<summary><b>29. How do you prioritise 5,000 vulnerabilities?</b></summary>

Start with known exploitation (KEV) and internet exposure, then asset importance, EPSS, CVSS and existing controls. Assign owners and deadlines, and verify the fixes.

</details>

<details>
<summary><b>30. What is the difference between CVE, CVSS and EPSS?</b></summary>

CVE identifies a vulnerability, CVSS scores its severity, and EPSS estimates the chance of exploitation in the next 30 days.

</details>

<details>
<summary><b>31. A critical patch could break production. What do you do?</b></summary>

Assess exposure, test quickly, agree on a change window and use temporary controls. If it is delayed, record an approved exception with an end date.

</details>

## SOC and detection

<details>
<summary><b>32. What is a SIEM?</b></summary>

A platform that collects, normalises, searches and correlates logs, and raises alerts.

</details>

<details>
<summary><b>33. What is the difference between a false positive and a false negative?</b></summary>

A false positive is an alert with no attack. A false negative is an attack with no alert.

</details>

<details>
<summary><b>34. How do you triage an alert?</b></summary>

Check that the data is valid, gather user, device and time context, compare with normal behaviour, decide scope and severity, then close with evidence or escalate.

</details>

<details>
<summary><b>35. What is the difference between brute force and password spraying?</b></summary>

Brute force tries many passwords on one account. Spraying tries a few common passwords on many accounts to avoid lockouts.

</details>

<details>
<summary><b>36. How do you reduce alert fatigue?</b></summary>

Tune with evidence, add context, group related alerts, remove rules with no value and measure precision. Do not silence rules without understanding what you will miss.

</details>

<details>
<summary><b>37. How do you test a detection rule?</b></summary>

Use malicious and normal samples, test the threshold edges and bad data, simulate the technique in a lab, then watch precision after release.

</details>

<details>
<summary><b>38. What is the difference between an IOC and a TTP?</b></summary>

An IOC is evidence such as an IP or hash and is easy to change. A TTP describes behaviour and is harder to change.

</details>

<details>
<summary><b>39. How would you find a log source that silently stopped?</b></summary>

Monitor the last event time, volume against a baseline, delay, and the parsing or NULL rate for each source. Alert when they cross a limit.

</details>

## Incident response

<details>
<summary><b>40. What are the incident response phases?</b></summary>

Prepare, identify, contain, eradicate, recover and learn. Mention that NIST SP 800-61 Revision 3 aligns response with CSF 2.0.

</details>

<details>
<summary><b>41. What is the order of volatility?</b></summary>

Collect what disappears first: memory and network state, processes, disk, then remote logs and backups.

</details>

<details>
<summary><b>42. What is chain of custody?</b></summary>

A record of who collected, held and transferred evidence, and when and why. It supports trust in the evidence.

</details>

<details>
<summary><b>43. Why might a password reset not remove an attacker?</b></summary>

Active sessions, app permissions, forwarding rules, API keys or added MFA devices may remain.

</details>

## Cloud and DevSecOps

<details>
<summary><b>44. What is the shared responsibility model?</b></summary>

The provider secures the cloud itself. The customer secures data, identities and settings. The exact split depends on the service.

</details>

<details>
<summary><b>45. How does AWS decide whether an action is allowed?</b></summary>

The default is deny, applicable policies must allow it, and an explicit deny always wins.

</details>

<details>
<summary><b>46. A secret was pushed to GitHub. What do you do?</b></summary>

Revoke or rotate it first, check for use, clean the history if needed, find the cause and add secret scanning.

</details>

<details>
<summary><b>47. What is the difference between SAST, DAST and SCA?</b></summary>

SAST checks source code, DAST tests the running app, and SCA checks third-party components.

</details>

<details>
<summary><b>48. What is an SBOM?</b></summary>

A list of the components in software. It helps you find quickly whether you use a vulnerable package.

</details>

<details>
<summary><b>49. Are containers as isolated as virtual machines?</b></summary>

Usually not. Containers share the host kernel, while virtual machines have separate operating system kernels.

</details>

## AI security

<details>
<summary><b>50. What is indirect prompt injection?</b></summary>

Malicious instructions hidden in content that the model reads, such as an email or a web page.

</details>

<details>
<summary><b>51. Can a strong system prompt prevent prompt injection?</b></summary>

Not reliably. Enforce permissions outside the model, limit tools and require approval for high-impact actions.

</details>

<details>
<summary><b>52. What is excessive agency?</b></summary>

The AI has more functions, permissions or independence than its task needs, so a mistake or attack can cause real harm.

</details>

<details>
<summary><b>53. How do you secure a RAG system?</b></summary>

Apply user permissions during retrieval, control who can add documents, treat retrieved text as untrusted, keep data separate by tenant and log access.

</details>

## GRC

<details>
<summary><b>54. What are the four ways to treat risk?</b></summary>

Mitigate, transfer, avoid or accept. The accountable risk owner approves acceptance.

</details>

<details>
<summary><b>55. What is the difference between ISO 27001 and SOC 2?</b></summary>

ISO 27001 is a standard for a security management system and leads to certification. SOC 2 is an auditor's report on controls against the Trust Services Criteria.

</details>

<details>
<summary><b>56. What is the difference between a SOC 2 Type I and Type II report?</b></summary>

Type I looks at control design at one point in time. Type II also tests whether controls worked over a period.

</details>

<details>
<summary><b>57. What are the NIST CSF 2.0 functions?</b></summary>

Govern, Identify, Protect, Detect, Respond and Recover.

</details>

## Scenarios

<details>
<summary><b>58. A user says they clicked a phishing link. What do you do?</b></summary>

Thank them and ask what they entered or opened. Save the email, check sign-in and endpoint logs, end sessions and reset credentials if exposed, isolate the device if needed, find other recipients, then block and remove the message.

</details>

<details>
<summary><b>59. At 2 a.m. a server starts sending 50 GB to an unknown address. What do you do?</b></summary>

Check that the traffic is real and whether it is an approved backup. If it is suspicious, contain it using the approved plan, keep memory and logs, find the process and account, check what data was involved and escalate.

</details>

<details>
<summary><b>60. An executive logs in from two countries within an hour. What do you check?</b></summary>

VPN or proxy use, IP owner, device, MFA result, session details and later actions. Confirm through a trusted channel. If it is not explained, end sessions and investigate.

</details>

<details>
<summary><b>61. Many files are being renamed with a strange extension. What do you do?</b></summary>

Treat it as possible ransomware. Isolate affected machines, call the incident lead, protect backups, find the source account and process, and measure the spread.

</details>

<details>
<summary><b>62. A developer wants to skip a security fix to meet a deadline. How do you respond?</b></summary>

Explain the realistic impact, offer a smaller fix or temporary control, and take the decision to the risk owner. Record any exception with an expiry date.

</details>

## Behavioural

<details>
<summary><b>63. Why do you want to move into cybersecurity?</b></summary>

Connect your past work to the role and show proof. Example for a data QA engineer: "I already investigate why data is wrong. I built detection rules with tests because I want to apply that skill to attacks."

</details>

<details>
<summary><b>64. Tell me about a mistake you made.</b></summary>

Use a real example. Take responsibility, explain the fix, and focus on the change that prevents a repeat.

</details>

<details>
<summary><b>65. How do you explain a technical risk to a manager?</b></summary>

Say what could happen, how likely it is, the business effect, the options with cost, and your recommendation. Avoid jargon.

</details>

<details>
<summary><b>66. How do you stay up to date?</b></summary>

Name sources you truly use, such as CISA KEV and vendor research, and one thing you changed or tested because of them.

</details>

