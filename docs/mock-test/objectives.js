// The 27 Security+ V8 objectives, in our own words, with the lessons that help.
(function (root) {
  root.DOMAINS = {
    1: { name: "General Security Concepts", weight: 16 },
    2: { name: "Threats, Vulnerabilities, and Attacks", weight: 24 },
    3: { name: "Security Architecture", weight: 19 },
    4: { name: "Security Operations", weight: 27 },
    5: { name: "Security Program Management and Oversight", weight: 14 },
  };
  root.OBJECTIVES = {
    "1.1": ["Security ideas and control types", [1, 6, 24]],
    "1.2": ["Change management", [26]],
    "1.3": ["Cryptography and certificates", [5, 22]],
    "2.1": ["Threats, vulnerabilities and scoring", [9, 25]],
    "2.2": ["Threat actors and motives", [24]],
    "2.3": ["Ways that attackers get in", [7, 20, 21]],
    "2.4": ["Weak points in systems", [9, 27, 14]],
    "2.5": ["Signs of an attack", [7, 11, 19]],
    "2.6": ["AI threats", [16]],
    "3.1": ["Architecture models", [14, 21]],
    "3.2": ["Protecting infrastructure", [10, 19, 6]],
    "3.3": ["Protecting data", [22]],
    "3.4": ["Resilience and recovery", [23]],
    "4.1": ["Security controls and tools", [10, 15, 20]],
    "4.2": ["Asset management", [26]],
    "4.3": ["Vulnerability management", [9]],
    "4.4": ["Alerts and monitoring", [11, 12]],
    "4.5": ["Identity and access", [6, 26]],
    "4.6": ["Automation and AI in operations", [25, 15, 16]],
    "4.7": ["Incident response", [13]],
    "4.8": ["Evidence and investigations", [13, 11, 3]],
    "5.1": ["Policies, standards and procedures", [17]],
    "5.2": ["Risk management", [17, 26]],
    "5.3": ["Supplier risk", [26, 17]],
    "5.4": ["Compliance and privacy", [17, 22]],
    "5.5": ["Audits, assessments and pentests", [9, 17]],
    "5.6": ["Security awareness", [24]],
  };
  root.LESSON_FILES = {
    1: "01-security-mindset.md", 3: "03-linux-and-windows.md", 5: "05-cryptography.md", 6: "06-identity-and-access.md",
    7: "07-how-attacks-work.md", 9: "09-vulnerability-and-pentesting.md", 10: "10-network-and-endpoint-defence.md",
    11: "11-soc-and-siem.md", 12: "12-detection-engineering.md", 13: "13-incident-response.md", 14: "14-cloud-and-containers.md",
    15: "15-devsecops-and-supply-chain.md", 16: "16-ai-security.md", 17: "17-governance-risk-compliance.md",
    19: "19-network-design-and-attacks.md", 20: "20-wireless-mobile-macos.md", 21: "21-iot-and-ot-security.md",
    22: "22-data-protection-and-privacy.md", 23: "23-business-continuity.md", 24: "24-people-physical-and-ethics.md",
    25: "25-threat-intel-osint-malware.md", 26: "26-assets-change-and-risk.md", 27: "27-software-and-api-weaknesses.md",
  };
})(typeof self !== "undefined" ? self : globalThis);
