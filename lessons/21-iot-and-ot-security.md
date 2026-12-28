# Lesson 21: IoT and Industrial (OT) Security

**Level:** Advanced | **Goal:** Protect devices that sense or control the physical world.

**Study after:** Lessons 10 and 19

## Know the words

| Term | Meaning | Example |
|---|---|---|
| **IoT** | Everyday devices connected to a network | Camera, smart lock |
| **OT** | Technology that controls physical processes | Factory equipment |
| **ICS** | Systems that control industrial processes | Power plant controls |
| **SCADA** | Monitors and controls equipment over a wide area | Water pipeline |
| **PLC** | A small, tough computer that controls a machine | Opens a valve |
| **RTOS** | An operating system that responds within strict time limits | Medical device |

## IT and OT have different priorities

```mermaid
flowchart TB
    subgraph IT["Typical IT priority"]
        A[Confidentiality] --> B[Integrity] --> C[Availability]
    end
    subgraph OT["Typical OT priority"]
        D[Safety] --> E[Availability] --> F[Integrity] --> G[Confidentiality]
    end
```

Restarting an office laptop is a small problem. Restarting a chemical process can be dangerous. In OT, always ask the engineers before you scan, patch or isolate anything.

## Why these devices are hard to protect

- Default or fixed passwords
- No easy update method, or a vendor that has stopped support
- Very long life, sometimes more than 20 years
- Old protocols with no login or encryption, such as classic Modbus
- Little space for security software

**Mirai** (2016) infected IoT devices by trying common default passwords, then used them for huge DDoS attacks. **Stuxnet** (found in 2010) changed how industrial equipment behaved and showed that software can cause physical damage.

## A safer design

```mermaid
flowchart LR
    I[Internet] --> F1[Firewall] --> B[Business network] --> F2[Firewall] --> D[Industrial DMZ] --> F3[Firewall] --> O[Control network] --> P[PLCs and machines]
    O -.passive monitoring.-> M[OT monitoring]
```

1. **Make an inventory.** You cannot protect a device you do not know about.
2. **Separate** IoT and OT from the business network.
3. **Change default passwords** and turn off unused services.
4. **Control vendor remote access** with MFA, approval, time limits and recording.
5. **Monitor passively.** Active scans can crash old devices.
6. If you cannot patch, use **compensating controls** such as isolation and strict firewall rules.

An **air gap** means there is no network connection. It helps, but USB drives, laptops and vendors can still carry malware across.

## Hands-on

List every connected device in your home. For each one, record the maker, whether updates are available, whether the default password was changed, and whether it could move to a guest network. **Scan only your own network.**

## Check yourself

1. A hospital scanner runs an old system that cannot be patched. What do you do?
2. Why might a normal vulnerability scan be dangerous in a factory?

<details><summary>Show answers</summary>

1. Isolate it, allow only required connections, monitor it, control physical access, and plan its replacement with the clinical team.
2. Old controllers may freeze or restart when they receive unexpected traffic, which can stop production or create a safety risk.

</details>

## Practice

Finish the lesson first, then answer without looking back. Open each answer only after you have tried.

### Easy

**1.** Which usually comes first in OT: confidentiality or safety?

<details><summary>Show answer</summary>

Safety.

</details>

**2.** What does a PLC do?

<details><summary>Show answer</summary>

It controls a machine or physical process.

</details>

### Medium

**3.** Why is a camera on the same network as payroll a risk?

<details><summary>Show answer</summary>

If the camera is compromised, the attacker may reach payroll. Put cameras in a separate zone.

</details>

**4.** A vendor wants permanent remote access to a factory machine. What do you offer instead?

<details><summary>Show answer</summary>

Access on request through a controlled gateway with MFA, approval, a time limit and recording.

</details>

### Hard

**5.** Malware is found on a control room computer while the plant is running. Who do you involve, and what do you avoid?

<details><summary>Show answer</summary>

Involve plant operations, safety and the incident lead. Avoid shutting down or isolating equipment before they confirm it is safe.

</details>

**6.** Write a purchase checklist for 500 smart sensors.

<details><summary>Show answer</summary>

Unique passwords, signed updates, support period, encryption, ability to turn off services, logs, a vulnerability contact, data location and an end-of-life plan.

</details>

**Score:** 5 or 6 correct, move on. 3 or 4, review the parts you missed. 0 to 2, read the lesson again tomorrow and retry.

**Next:** [Lesson 22: Data protection and privacy](22-data-protection-and-privacy.md)
