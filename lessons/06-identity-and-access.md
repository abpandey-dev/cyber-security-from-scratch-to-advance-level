# Lesson 6: Identity and Access

**Level:** Intermediate | **Goal:** Control who gets in and what they can do.

## Authentication and authorization

```mermaid
flowchart LR
    U[User] --> N{Authentication: who are you?}
    N -->|Fail| X[Deny]
    N -->|Pass| Z{Authorization: may you do this?}
    Z -->|No| X
    Z -->|Yes| R[Resource]
    R --> L[Log the action]
```

Logging in does not mean you should see everything. Many serious web bugs come from forgetting the second check.

## Multi-factor authentication (MFA)

Use two different kinds of proof: something you **know**, **have** or **are**. Two passwords are not MFA.

| Method | Strength |
|---|---|
| SMS code | Better than nothing, but open to SIM swap and phishing |
| Authenticator app code | Better, but can still be phished |
| Push approval | Convenient, but open to "MFA fatigue" spam unless number matching is used |
| Passkey or hardware security key (FIDO2) | Strongest common option, because it is tied to the real site |

## Access models

- **RBAC:** access by role, such as "analyst".
- **ABAC:** access by attributes, such as department, device and time.
- **ACL:** a list on each resource of who can do what.

## Single sign-on

| Technology | Main use |
|---|---|
| **SAML** | Enterprise single sign-on |
| **OAuth 2.0** | Lets an app access something on your behalf (authorization) |
| **OpenID Connect** | Adds login identity on top of OAuth 2.0 |

## Zero trust

Do not trust a request just because it comes from inside the network. Check identity, device and context, give the least access needed, and keep checking.

## The account lifecycle

```mermaid
flowchart LR
    J[Joiner: grant role access] --> M[Mover: remove old, add new] --> V[Leaver: disable quickly]
    M --> R[Regular access review]
    R --> M
```

Movers are often missed. People change teams, keep old access and slowly collect too much. This is called **privilege creep**.

## Hands-on

Turn on MFA for your email and GitHub accounts. Then list the third-party apps connected to them and remove any you do not use.

## Check yourself

1. You log in and change `/invoice/101` to `/invoice/102` and see someone else's invoice. Which check is missing?
2. Is OAuth 2.0 alone a login protocol?

<details><summary>Show answers</summary>

1. Authorization. This is an insecure direct object reference (IDOR), a type of broken access control.
2. No. It is for delegated authorization. OpenID Connect adds identity.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** A password and a PIN: is that MFA?

<details><summary>Show answer</summary>

No. Both are something you know.

</details>

**2.** Which comes first: authentication or authorization?

<details><summary>Show answer</summary>

Authentication.

</details>

### Medium

**3.** A user receives 40 push requests and approves one to stop them. What is the attack, and what helps?

<details><summary>Show answer</summary>

MFA fatigue. Use number matching or, better, passkeys, limit prompts and train users to report them.

</details>

**4.** Someone moves from Finance to Marketing. What should happen to their access?

<details><summary>Show answer</summary>

Remove Finance access and add Marketing access on the same day, then confirm with the managers.

</details>

### Hard

**5.** A service account has admin rights, a password that never changes and no owner. Give a safe plan to fix it.

<details><summary>Show answer</summary>

Find where it is used, assign an owner, reduce rights in stages, replace the password with a managed or short-lived credential, block interactive login and monitor it. Test, because sudden removal may break services.

</details>

**6.** Design roles for a small shop with cashiers, a manager and an accountant. Which person should not be able to approve their own refund?

<details><summary>Show answer</summary>

Example: the cashier creates sales and refund requests, the manager approves refunds, the accountant reads reports. Nobody should approve a refund that they created.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 7: How attacks work](07-how-attacks-work.md)
