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

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which service normally uses port 53, and which uses port 443?

<details><summary>Show answer</summary>

DNS uses 53. HTTPS uses 443.

</details>

**2.** Is `172.20.5.9` a private address?

<details><summary>Show answer</summary>

Yes. The range 172.16.0.0/12 covers 172.16.0.0 to 172.31.255.255.

</details>

### Medium

**3.** A site opens by IP address but not by name. What do you check first?

<details><summary>Show answer</summary>

DNS: the resolver settings and the answer from `dig`.

</details>

**4.** You see many SYN packets to one server, but few completed handshakes. Name two possible causes.

<details><summary>Show answer</summary>

A SYN flood or a port scan. A network fault or blocked return traffic is also possible.

</details>

### Hard

**5.** A laptop sends DNS queries with very long random names to one domain every few seconds. What do you suspect, and what do you check?

<details><summary>Show answer</summary>

Possible DNS tunnelling. Check the process, query volume, domain age and owner, and whether other devices do the same. Some security and CDN tools also use long names.

</details>

**6.** Draw the path for opening an HTTPS site and mark where you could collect evidence at each step.

<details><summary>Show answer</summary>

DNS logs, firewall or flow logs for TCP, proxy or TLS metadata, web server logs for HTTP, and endpoint logs for the process.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 3: Linux and Windows](03-linux-and-windows.md)
