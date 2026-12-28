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

**Next:** [Lesson 6: Identity and access](06-identity-and-access.md)
