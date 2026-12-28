# Lesson 8: Web Application Security

**Level:** Intermediate | **Goal:** Explain, find and fix the most common web weaknesses.

> Practise only on systems you own or have written permission to test.

## OWASP Top 10:2025

| Rank | Category | Simple example |
|---|---|---|
| A01 | Broken Access Control | Changing an ID in the URL shows another user's data |
| A02 | Security Misconfiguration | Default password left on an admin page |
| A03 | Software Supply Chain Failures | A trusted package is compromised |
| A04 | Cryptographic Failures | Sensitive data sent or stored without proper encryption |
| A05 | Injection | User input runs as SQL or script |
| A06 | Insecure Design | Password reset has no attempt limit by design |
| A07 | Authentication Failures | Weak login or session handling |
| A08 | Software or Data Integrity Failures | Updates accepted without checking a signature |
| A09 | Security Logging and Alerting Failures | An attack happens and nobody is alerted |
| A10 | Mishandling of Exceptional Conditions | An error causes the app to allow access |

Source: [OWASP Top 10:2025](https://owasp.org/Top10/2025/0x00_2025-Introduction/).

## SQL injection

```mermaid
flowchart LR
    I["Input: ' OR '1'='1"] --> B[Query built by joining text]
    B --> X[Input changes the query logic]
    I --> P[Parameterized query]
    P --> S[Input is treated only as data]
```

```python
# Vulnerable: input becomes part of the SQL
cursor.execute(f"SELECT * FROM users WHERE name = '{name}'")

# Fixed: input is always treated as data
cursor.execute("SELECT * FROM users WHERE name = ?", (name,))
```

## Cross-site scripting (XSS)

The site shows user input as code, so it runs in another person's browser.

- **Stored:** saved on the server, such as in a comment.
- **Reflected:** comes back immediately from a request, such as a crafted link.
- **DOM-based:** caused by unsafe JavaScript in the browser.

**Fix:** encode output for its context, use a framework that escapes by default, and add a Content Security Policy as a second layer.

## CSRF and SSRF

| | Who is tricked? | Main defence |
|---|---|---|
| **CSRF** | The user's browser sends an unwanted request | CSRF tokens, SameSite cookies |
| **SSRF** | The server requests an address chosen by the attacker | Allow-list destinations, block internal addresses |

## Hands-on

1. Do the free SQL injection and access control labs at [PortSwigger Web Security Academy](https://portswigger.net/web-security).
2. Then start [Project 3](../projects/03-web-app-security-assessment.md).

## Check yourself

1. Is input validation alone the best fix for SQL injection?
2. A page hides the "Delete user" button from normal users. Is that access control?

<details><summary>Show answers</summary>

1. No. Parameterized queries are the main fix. Validation is an extra layer.
2. No. The server must check permission on the delete request itself.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which OWASP 2025 category covers changing an ID to see another user's data?

<details><summary>Show answer</summary>

A01, Broken Access Control.

</details>

**2.** What is the main fix for SQL injection?

<details><summary>Show answer</summary>

Parameterized queries.

</details>

### Medium

**3.** A comment containing a script runs for every visitor. Which type of XSS is it?

<details><summary>Show answer</summary>

Stored XSS.

</details>

**4.** A developer blocks the word `script` to stop XSS. Why is that weak?

<details><summary>Show answer</summary>

There are many other ways to run code, such as event handlers. Encode output for its context and use safe framework features.

</details>

### Hard

**5.** Find two problems: `query = "SELECT * FROM users WHERE id=" + request.args["id"]` and the result is returned without checking who is logged in.

<details><summary>Show answer</summary>

SQL injection, and missing authorization. `SELECT *` may also return more data than needed. Fixing only one problem leaves the other.

</details>

**6.** A site lets users enter a URL for a profile picture, and the server downloads it. What could go wrong, and how do you fix it?

<details><summary>Show answer</summary>

SSRF: the server could reach internal services or cloud metadata. Allow-list destinations, check the resolved address and redirects, block internal ranges, limit type and size, and restrict outgoing traffic.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 9: Vulnerability management and penetration testing](09-vulnerability-and-pentesting.md)
