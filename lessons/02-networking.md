# Lesson 2: Networking

**Level:** Beginner | **Goal:** Follow a web request from your laptop to a server, and know where attacks happen.

## What happens when you open a website

```mermaid
sequenceDiagram
    participant You as Your browser
    participant DNS as DNS server
    participant Web as Web server
    You->>DNS: What is the IP of example.com?
    DNS-->>You: Here is the IP address
    You->>Web: TCP SYN
    Web-->>You: TCP SYN-ACK
    You->>Web: TCP ACK
    Note over You,Web: TLS handshake creates an encrypted connection
    You->>Web: GET / (HTTP request)
    Web-->>You: 200 OK and the page
```

- **IP address:** where a device is on the network.
- **Port:** which service you want on that device.
- **DNS:** turns names into IP addresses.
- **TCP:** reliable delivery that starts with a three-step handshake.
- **UDP:** faster, with no handshake or delivery guarantee.
- **TLS:** encrypts the traffic. HTTPS is HTTP over TLS.

## The layers

| TCP/IP layer | Examples | Example attack |
|---|---|---|
| Application | HTTP, DNS, SSH | SQL injection, DNS spoofing |
| Transport | TCP, UDP | SYN flood, port scan |
| Internet | IP, ICMP | IP spoofing |
| Link | Ethernet, Wi-Fi, ARP | ARP spoofing |

The OSI model splits the same idea into seven layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.

## Ports worth memorising

| Port | Service | Port | Service |
|---|---|---|---|
| 22 | SSH | 443 | HTTPS |
| 25 | SMTP (email) | 445 | SMB (Windows file sharing) |
| 53 | DNS | 3306 | MySQL |
| 80 | HTTP | 3389 | RDP (remote desktop) |

## Private addresses

These ranges are used inside networks and are not routed on the internet: `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`. In logs, this helps you tell internal traffic from external traffic.

## Hands-on

```bash
dig example.com
```
```bash
curl -v https://example.com
```

Find the DNS answer, the TLS version and the HTTP status code. Then install [Wireshark](https://www.wireshark.org/), capture your own traffic, and filter with `dns` or `tcp.flags.syn == 1`.

## Check yourself

1. Which happens first: DNS lookup, TLS handshake or HTTP request?
2. Why is port 3389 open to the internet a concern?
3. Does HTTPS prove that a site is honest?

<details><summary>Show answers</summary>

1. The DNS lookup, then TCP, then TLS, then HTTP.
2. It exposes remote desktop login, so attackers can guess passwords or exploit bugs in it.
3. No. It shows the connection is encrypted and the certificate matches the domain. A phishing site can have HTTPS too.

</details>

**Next:** [Lesson 3: Linux and Windows](03-linux-and-windows.md)
