# Lesson 20: Wireless, Mobile and macOS Security

**Level:** Intermediate | **Goal:** Protect Wi-Fi networks, phones and Macs.

**Study after:** Lessons 3 and 19

## Wi-Fi security versions

| Version | Use it? | Why |
|---|---|---|
| WEP | Never | Broken, and can be cracked quickly |
| WPA | No | Old and weak |
| WPA2 with AES | Acceptable | Use a long password, or Enterprise mode |
| WPA3 | Preferred | Better protection against offline password guessing |

**Personal** mode uses one shared password. **Enterprise** mode gives each user their own login through 802.1X and a RADIUS server, so you can remove one person without changing everyone's password.

## Wireless attacks

```mermaid
flowchart LR
    U[User's laptop] -->|Joins a familiar name| E[Evil twin: fake access point]
    E -->|Passes traffic on| I[Internet]
    E --> P[Fake login page steals passwords]
```

| Attack | Meaning | Defence |
|---|---|---|
| Evil twin | A fake network with a trusted name | Certificate checks, VPN, turn off auto-join |
| Rogue access point | An unapproved device connected to the company network | Wireless monitoring, NAC |
| Deauthentication | Forces devices to disconnect | WPA3 or Protected Management Frames |
| Bluetooth attacks | Abuse of pairing or old software | Update, turn off when unused, reject unknown pairing |

Hiding the network name is not real protection, because it can still be discovered.

## Mobile devices

| Model | Who owns the device? | Main concern |
|---|---|---|
| **BYOD** | The employee | Privacy and less company control |
| **COPE** | The company, personal use allowed | Separating work and personal data |
| **CYOD** | Employee chooses from an approved list | Supporting several models |

**MDM** (mobile device management) can require a screen lock, encryption and updates, and can remotely remove company data.

Main risks are malicious apps, apps with too many permissions, **sideloading** (installing from outside the approved store), and **jailbreaking or rooting**, which removes built-in protections.

```mermaid
flowchart LR
    L[Phone lost] --> R[Report quickly] --> K[Lock remotely] --> S[End sessions and disable access] --> W[Wipe work data] --> D[Record the incident]
```

## macOS security features

| Feature | Purpose |
|---|---|
| **Gatekeeper** | Checks that downloaded apps are signed and notarised |
| **XProtect** | Built-in malware detection |
| **FileVault** | Encrypts the disk |
| **System Integrity Protection** | Protects important system files |
| **TCC** | Asks before apps use the camera, files or microphone |

Macs can get malware too. Infostealers often trick users into running a command or entering their password.

## Hands-on

On your own Mac, check disk encryption and system protection:

```bash
fdesetup status
```
```bash
csrutil status
```

Then review which apps on your phone can use your location, microphone and contacts. Remove what is not needed.

## Check yourself

1. Why is WPA2-Enterprise often better for a company than one shared password?
2. An employee's personal phone is lost. Why might the company wipe only the work area?

<details><summary>Show answers</summary>

1. Each person has separate access, so activity can be linked to a user and one account can be removed alone.
2. The phone belongs to the employee. Removing only work data protects the company and respects personal data.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which Wi-Fi security version is preferred: WEP, WPA2 or WPA3?

<details><summary>Show answer</summary>

WPA3.

</details>

**2.** What does FileVault do?

<details><summary>Show answer</summary>

It encrypts a Mac's disk.

</details>

### Medium

**3.** Explain the difference between a rogue access point and an evil twin.

<details><summary>Show answer</summary>

A rogue access point is an unapproved device connected to the company network. An evil twin copies a trusted network's name to trick users.

</details>

**4.** A torch app asks for contacts and SMS access. What do you do?

<details><summary>Show answer</summary>

Refuse or remove it. A torch does not need those permissions.

</details>

### Hard

**5.** Write five rules for personal phones that read company email.

<details><summary>Show answer</summary>

Example: screen lock, encryption, current OS, no jailbreak or root, and a separate work area that can be wiped. Tell staff what the company can and cannot see.

</details>

**6.** A website tells a Mac user to paste a command into Terminal to "fix" a problem. They did it. What are your next steps?

<details><summary>Show answer</summary>

Treat it as possible infostealer malware. Disconnect the Mac, keep the command as evidence, end sessions and change passwords from a clean device, rotate keys, investigate and rebuild if needed.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 21: IoT and industrial security](21-iot-and-ot-security.md)
