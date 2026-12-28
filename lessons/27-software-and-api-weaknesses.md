# Lesson 27: Software and API Weaknesses

**Level:** Advanced | **Goal:** Recognise weaknesses beyond the basic web attacks and explain how to fix them.

**Study after:** Lessons 8 and 15

> Practise only on systems you own or have written permission to test.

## Important software weaknesses

| Weakness | In simple words | Main fix |
|---|---|---|
| **Buffer overflow** | More data is written than the space can hold | Memory-safe languages, length checks, ASLR and DEP |
| **Race condition** | The result depends on which action finishes first | Locks and atomic operations |
| **Directory traversal** | `../` is used to reach files outside a folder | Resolve the path, then check it is inside the allowed folder |
| **Command injection** | Input becomes part of a system command | Avoid the shell; pass arguments as a list |
| **Insecure deserialization** | Untrusted data is turned into program objects | Use simple formats such as JSON and validate them |
| **Unsafe file upload** | An uploaded file can run on the server | Check type and size, rename, store outside the web folder |

A **zero-day** is a weakness that the maker did not know about, or had no fix for, when attackers began to use it.

## Time of check, time of use

```mermaid
sequenceDiagram
    participant A as Request A
    participant D as Database
    participant B as Request B
    A->>D: Is the coupon unused?
    B->>D: Is the coupon unused?
    D-->>A: Yes
    D-->>B: Yes
    A->>D: Use coupon
    B->>D: Use coupon again
    Note over A,B: Both checks passed before either update
```

**Fix:** check and update in one atomic step.

```sql
UPDATE coupons SET used = 1 WHERE code = ? AND used = 0;
```

Give the discount only if exactly one row changed.

## Safe file paths

```python
from pathlib import Path

BASE = Path("reports").resolve()

def safe_path(name):
    path = (BASE / name).resolve()
    if not path.is_relative_to(BASE):
        raise ValueError("Path is outside the reports folder")
    return path
```

## API security

APIs return data directly, so a missing check can expose many records quickly.

| Risk | Example | Fix |
|---|---|---|
| Broken object level authorization | `GET /orders/102` returns another user's order | Check ownership on every request |
| Too much data returned | The app hides a field, but the API sends it | Return only needed fields |
| Mass assignment | A user adds `"role": "admin"` to a profile update | Allow-list fields that can change |
| No rate limit | Unlimited login or code guesses | Limits per user and IP |
| Forgotten API version | `/v1` is still running without fixes | Inventory and retire old versions |

See the [OWASP API Security Project](https://owasp.org/www-project-api-security/) for the full list.

## Tokens and JWTs

A normal signed JWT is **encoded, not encrypted**, so anyone holding it can read its contents. The server must verify the signature, expected algorithm, issuer, audience and expiry. Do not store secrets in it, and keep its lifetime short.

## Secure cookies

| Setting | Protects against |
|---|---|
| `HttpOnly` | JavaScript reading the cookie |
| `Secure` | Sending it without HTTPS |
| `SameSite` | Many cross-site requests |

## Hands-on

Save the `safe_path` example and test it with `january.csv`, `../secret.txt` and `/etc/passwd`. Predict each result first. Then do the API testing topic at [PortSwigger Web Security Academy](https://portswigger.net/web-security/api-testing).

## Check yourself

1. The mobile app does not show users' phone numbers, but the API response includes them. Is this a problem?
2. Why does checking a coupon in one query and updating it in another create a risk?

<details><summary>Show answers</summary>

1. Yes. Anyone can read the API response directly. The server must not send data that the user should not see.
2. Two requests can both pass the check before either one updates it, so the coupon is used twice.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** What does `../` try to do in a file path?

<details><summary>Show answer</summary>

Move up to the parent folder, which may escape the allowed folder.

</details>

**2.** Is the content of a normal signed JWT secret?

<details><summary>Show answer</summary>

No. It is encoded, not encrypted.

</details>

### Medium

**3.** A user adds `"is_admin": true` to a profile update and becomes an admin. Name the weakness and the fix.

<details><summary>Show answer</summary>

Mass assignment. Accept only an allow-list of fields and check permission for sensitive changes.

</details>

**4.** Which cookie setting stops JavaScript from reading a session cookie?

<details><summary>Show answer</summary>

`HttpOnly`.

</details>

### Hard

**5.** Fix this race condition: the app reads a balance of 100, checks that 80 is available, then writes the new balance. Two requests arrive together.

<details><summary>Show answer</summary>

Use one atomic update: `UPDATE accounts SET balance = balance - 80 WHERE id = ? AND balance >= 80;` and continue only if one row changed. A transaction with a proper lock also works.

</details>

**6.** Write four security tests for `GET /api/orders/{id}`.

<details><summary>Show answer</summary>

No login (401), another user's order (403 or 404), an invalid ID (safe 400 or 404 with no internal details), and many fast requests (rate limited). Also check that the response has only the needed fields.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 18: Becoming job-ready](18-becoming-job-ready.md)
