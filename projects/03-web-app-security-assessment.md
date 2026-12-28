# Project 3: Web Application Security Assessment

**Goal:** Test a deliberately vulnerable app and write a professional report.

**Legal target:** [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/), running on your own computer.

```bash
docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
```

Open `http://localhost:3000`. Binding to `127.0.0.1` keeps the vulnerable app off your network.

```mermaid
flowchart LR
    M[Map pages and APIs] --> R[Test roles and access] --> I[Test inputs] --> S[Test sessions] --> W[Write report] --> F[Suggest fixes]
```

## Steps

1. Browse the app through Burp Suite Community or OWASP ZAP.
2. List every page, API, input and user role.
3. Test using the [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/).
4. Find at least five issues in at least three OWASP categories.
5. Verify each one by hand.
6. Write the report without copying a walkthrough.

## Report template for each finding

```text
Title:
Severity and reason:
Affected location:
OWASP category:
Steps to reproduce:
Evidence:
Business impact:
Recommended fix:
How to retest:
```

## Deliverables

- [ ] One-page summary for managers
- [ ] Five verified findings
- [ ] Scope, method and limits
- [ ] One example of vulnerable code and its fix

## Interview talking point

Explain your most serious finding twice: once for a developer and once for a manager.
