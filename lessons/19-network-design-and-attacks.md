# Lesson 19: Network Design and Network Attacks

**Level:** Intermediate | **Goal:** Read network addresses, choose safe network designs and recognise common attacks.

**Study after:** Lessons 2 and 10

## Subnets in simple words

An IPv4 address has 32 bits. The number after `/` says how many bits name the **network**. The rest name the **devices**.

| Network | Total addresses | Usable for devices |
|---|---|---|
| `192.168.1.0/24` | 256 | 254 |
| `192.168.1.0/26` | 64 | 62 |
| `192.168.1.0/30` | 4 | 2 |

Total addresses = 2^(32 - prefix). In a normal subnet, the first address names the network and the last is for broadcast, so subtract 2.

**IPv6** uses 128 bits, for example `2001:db8::1`. Monitor and filter it too. A network that filters only IPv4 may leave an open path.

## Building a safer network

```mermaid
flowchart TB
    U[User device] --> N{NAC and 802.1X: is this device allowed?}
    N -->|Yes| V1[Staff VLAN]
    N -->|Guest| V2[Guest VLAN]
    N -->|No| X[Blocked]
    V1 --> F[Firewall]
    V2 --> I[Internet only]
    F --> S[Server VLAN]
    A[Administrator] --> J[Jump server] --> S
```

| Technology | What it does |
|---|---|
| **VLAN** | Splits one physical network into separate logical networks |
| **802.1X / NAC** | Checks a user or device before it joins the network |
| **VPN** | Creates an encrypted tunnel over another network |
| **Proxy** | Makes web requests for users, and can filter and log them |
| **Load balancer** | Spreads traffic across servers |
| **Jump server** | A controlled, logged entry point for administrators |
| **SASE** | Combines network access and security as a cloud service |

If a security device fails, **fail-closed** blocks traffic (safer) and **fail-open** lets it pass (more available). The right choice depends on the system.

## Common network attacks

| Attack | How it works | Main defences |
|---|---|---|
| Sniffing | Reads traffic that is not encrypted | TLS, SSH, VPN |
| On-path (man in the middle) | Sits between two sides | TLS certificate checks, ARP inspection |
| ARP spoofing | Links the attacker's device to another IP on a local network | Dynamic ARP inspection, segmentation |
| DNS poisoning | Gives a false DNS answer | DNSSEC, trusted resolvers, TLS |
| Session hijacking | Steals or reuses a session token | Secure cookies, TLS, short sessions |
| DDoS | Many systems flood a target | DDoS protection service, rate limits, CDN |

In an **amplification** attack, a small request with a faked source address causes a large reply to the victim.

## Deception

A **honeypot** is a fake system that nobody should use. A **honeytoken** is fake data, such as a decoy password or key. Because there is no normal reason to touch them, any use is a strong warning. Keep honeypots isolated so attackers cannot use them to reach real systems.

## Hands-on

```bash
python3 -c "import ipaddress as i; n=i.ip_network('192.168.10.0/26'); print(n.num_addresses, n[0], n[-1])"
```

Change `/26` to `/28`. Predict the result before you run it.

## Check yourself

1. How many usable device addresses are in a `/27`?
2. Someone uses a decoy AWS key saved in an internal file. Why is this alert valuable?

<details><summary>Show answers</summary>

1. 2^(32-27) = 32 addresses, minus 2 = 30.
2. The key has no real use, so any attempt suggests that someone searched internal files and tried a stolen credential.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** How many usable device addresses are in a `/28`?

<details><summary>Show answer</summary>

2^4 = 16, minus 2 = 14.

</details>

**2.** What is a VLAN used for?

<details><summary>Show answer</summary>

To split one physical network into separate logical networks.

</details>

### Medium

**3.** Can `192.168.1.70` and `192.168.1.20` be in the same `/26` network?

<details><summary>Show answer</summary>

No. The /26 blocks are 0-63 and 64-127, so 20 and 70 are in different networks.

</details>

**4.** Which attack floods a victim with large replies to small faked requests?

<details><summary>Show answer</summary>

An amplification (reflected) DDoS attack.

</details>

### Hard

**5.** Design zones for an office with staff, guests, cameras and a payment system. Which connections do you allow?

<details><summary>Show answer</summary>

Use four zones. Guests reach the internet only, cameras reach only their recorder, payment devices reach only the payment service, and staff reach approved apps. Deny the rest.

</details>

**6.** A honeypot receives a connection from an internal laptop. What are two possible explanations, and what do you do?

<details><summary>Show answer</summary>

A compromised laptop, or an approved scanner or curious employee. Check the process, user and other connections, and isolate the laptop if evidence supports an attack.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 20: Wireless, mobile and macOS security](20-wireless-mobile-macos.md)
