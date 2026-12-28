# Lesson 22: Data Protection, Privacy and PKI

**Level:** Intermediate | **Goal:** Protect data from creation to deletion, and understand digital certificates.

**Study after:** Lessons 5 and 17

## The data life cycle

```mermaid
flowchart LR
    C[Create] --> L[Classify] --> S[Store] --> U[Use and share] --> A[Archive] --> D[Destroy]
```

## Classification

| Label | Example | Typical handling |
|---|---|---|
| Public | Website text | Protect against changes |
| Internal | Team guide | Staff only |
| Confidential | Customer list | Need to know, encrypted |
| Restricted | Health data, passwords | Strictest access and full logging |

Names differ between companies. What matters is that each label has clear rules.

## Three states of data

| State | Example | Protection |
|---|---|---|
| At rest | Database, laptop disk | Disk or database encryption |
| In transit | API call | TLS |
| In use | Data in memory | Access control, secure enclaves |

## Hiding data

| Method | How it works | Can the original be recovered? |
|---|---|---|
| **Masking** | Shows `****-****-****-1234` | Not from the masked copy |
| **Tokenization** | Replaces data with a token; the original is in a secure vault | Yes, through the vault |
| **Encryption** | Scrambles data with a key | Yes, with the key |
| **Pseudonymization** | Replaces names with IDs | Yes, with extra information |
| **Anonymization** | Makes people no longer identifiable | It should not be possible |

Hashing an email address does **not** make it anonymous. Someone can hash a list of known emails and compare the results.

## Privacy principles

- Collect only what you need (**data minimisation**).
- Use it only for the stated purpose.
- Keep it only as long as needed.
- Respect people's rights, such as access and deletion where the law provides them.
- Know where data is stored. **Data sovereignty** means data may fall under the laws of the country it is in.

Under GDPR, a **controller** decides why and how personal data is used. A **processor** handles it for the controller.

## Deleting data safely

Deleting a file often removes only the reference to it. **Clearing** overwrites data, **purging** uses stronger methods, **cryptographic erase** destroys the encryption key, and **destruction** physically destroys the device. Overwriting is less reliable on SSDs, so use the maker's secure erase or cryptographic erase.

## PKI: how certificates create trust

```mermaid
flowchart TD
    R[Root CA: trusted by your device] --> I[Intermediate CA] --> S[Website certificate]
    B[Browser] -->|Checks name, dates, signature and chain| S
```

A **certificate authority (CA)** signs a certificate that links a public key to a name. If a private key is stolen, the certificate must be **revoked**. Revocation information comes from a CRL or OCSP. An **HSM** is a hardened device that protects important keys.

## Hands-on

Open any HTTPS site, view its certificate and find who issued it, when it expires and the full chain. Then classify ten types of data that you use, without copying any real work data.

## Check yourself

1. A test team needs realistic customer data. What would you give them?
2. A certificate expires tomorrow. Is this a confidentiality or an availability risk first?

<details><summary>Show answers</summary>

1. Synthetic data is best. Otherwise use properly masked data with controlled access, not a copy of production.
2. Availability, because browsers and services may refuse the connection. Teaching users to ignore the warning then creates a wider security risk.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Is a database backup on a disk data at rest or in transit?

<details><summary>Show answer</summary>

At rest.

</details>

**2.** What does a certificate authority do?

<details><summary>Show answer</summary>

It verifies and signs certificates that link a name to a public key.

</details>

### Medium

**3.** Masking or tokenization: which one lets an approved system get the original back?

<details><summary>Show answer</summary>

Tokenization, through the secure vault.

</details>

**4.** A dataset has no names but includes birth date, postcode and gender. Is it anonymous?

<details><summary>Show answer</summary>

Not necessarily. The combination may identify a person when joined with other data.

</details>

### Hard

**5.** An analyst needs monthly sales by city, but asks for the full customer table. What do you provide?

<details><summary>Show answer</summary>

A summarised view by month and city, with very small groups hidden. This applies data minimisation.

</details>

**6.** Personal data must be deleted after two years, but it also exists in backups, logs and a test database. Plan the deletion.

<details><summary>Show answer</summary>

Map every copy, delete live and test data, let backups expire on a documented schedule and make sure restores repeat the deletion, limit logs, respect legal holds and keep proof.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 23: Business continuity and disaster recovery](23-business-continuity.md)
