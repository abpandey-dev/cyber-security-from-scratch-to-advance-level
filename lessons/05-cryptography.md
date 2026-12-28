# Lesson 5: Cryptography

**Level:** Beginner to intermediate | **Goal:** Choose the right tool, and know the difference between encoding, encryption and hashing.

## Three things people confuse

| | Purpose | Reversible? | Example |
|---|---|---|---|
| **Encoding** | Change the format | Yes, by anyone | Base64 |
| **Encryption** | Keep data secret | Yes, with the key | AES |
| **Hashing** | Create a fingerprint | Not designed to be | SHA-256 |

Base64 is not security. Anyone can decode it.

## Symmetric and asymmetric encryption

```mermaid
flowchart TB
    subgraph Symmetric["Symmetric: one shared key, fast"]
        A1[Message] -->|Shared key| B1[Ciphertext] -->|Same shared key| C1[Message]
    end
    subgraph Asymmetric["Asymmetric: key pair, slower"]
        A2[Message] -->|Receiver's public key| B2[Ciphertext] -->|Receiver's private key| C2[Message]
    end
```

TLS combines both ideas. Asymmetric methods verify the server and agree on keys, then fast symmetric encryption protects the data.

## Digital signatures

The sender signs with their **private** key and anyone can check it with the **public** key. This proves who signed the data and that it was not changed. It does not hide the data.

## Storing passwords

```mermaid
flowchart LR
    P[Password] --> H[Slow password hash]
    S[Unique random salt] --> H
    H --> D[(Store salt and hash)]
```

- Use **Argon2id**, **scrypt** or **bcrypt**. They are slow on purpose, which slows down guessing.
- A **salt** makes equal passwords produce different hashes and defeats precomputed tables.
- Plain SHA-256 is too fast for passwords.

## What to use and avoid

| Use | Avoid |
|---|---|
| AES-GCM, ChaCha20-Poly1305 | DES, RC4, AES in ECB mode |
| SHA-256 or SHA-3 | MD5 and SHA-1 for security |
| TLS 1.2 or 1.3 | SSL, TLS 1.0 and 1.1 |

Never invent your own cryptography. Also watch for **post-quantum cryptography**: NIST published its first standards in 2024, including ML-KEM (FIPS 203), and organisations are planning their move.

## Hands-on

```bash
python3 -c "import hashlib; print(hashlib.sha256(b'hello').hexdigest()); print(hashlib.sha256(b'hellp').hexdigest())"
```

One letter changes, and the whole hash changes.

## Check yourself

1. A developer says passwords are safe because they are Base64 encoded. What is wrong?
2. Which key do you use to sign a message?

<details><summary>Show answers</summary>

1. Encoding can be reversed by anyone. Use a salted, slow password hash.
2. Your private key. Others verify with your public key.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Encoding, encryption or hashing: which one is Base64?

<details><summary>Show answer</summary>

Encoding.

</details>

**2.** Which key do you use to send a secret message to Priya with asymmetric encryption?

<details><summary>Show answer</summary>

Priya's public key. Only Priya's private key can open it.

</details>

### Medium

**3.** Two users have the same password but different stored hashes. Why?

<details><summary>Show answer</summary>

Each password has a unique salt.

</details>

**4.** A downloaded file and its hash are on the same hacked website. Does a matching hash prove that the file is safe?

<details><summary>Show answer</summary>

No. The attacker could change both. Check a digital signature or a hash from a separate trusted source.

</details>

### Hard

**5.** A developer encrypts passwords with AES and keeps the key on the same server. What is the problem, and what is better?

<details><summary>Show answer</summary>

An attacker who takes the server may get the key and every password. Use a salted slow password hash such as Argon2id.

</details>

**6.** Decode `cGFzc3dvcmQxMjM=` with Python. What does it teach you?

<details><summary>Show answer</summary>

`base64.b64decode("cGFzc3dvcmQxMjM=")` gives `password123`. Base64 hides nothing.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 6: Identity and access](06-identity-and-access.md)
