const e=`# Phishing Email Analysis — LetsDefend Challenge

*March 31, 2026 · Thomas Greenlee*

**Platform:** LetsDefend &nbsp;·&nbsp; **Category:** Phishing / Email Forensics &nbsp;·&nbsp; **Difficulty:** Easy
**Tools:** Mozilla Thunderbird, VirusTotal &nbsp;·&nbsp; **Verdict:** TRUE POSITIVE

---

## 1. Overview

I analyzed a phishing email impersonating PayPal, written in German and targeting a recipient named Krystyalia. Despite surface-level legitimacy (a PayPal-branded layout and a link hosted on Google's own infrastructure) the email contained multiple clear indicators of compromise. My analysis confirmed this as a True Positive phishing attempt designed to harvest credentials or deliver malware through a malicious HTML page hosted on Google Cloud Storage.

> **Key Finding:** The phishing URL abused legitimate Google Cloud Storage infrastructure (\`storage.googleapis.com\`) to evade domain reputation filters. VirusTotal flagged the full URL 8/95 with Phishing, Malware, and Malicious verdicts.

---

## 2. Email Analysis

Figure 1 below shows the email as rendered in Mozilla Thunderbird. Multiple spoofing indicators are immediately visible.

![Figure 1 — Phishing email rendered in Mozilla Thunderbird](/writeup-assets/phishing-email/figure1-thunderbird.png)

*Figure 1 — Phishing email rendered in Mozilla Thunderbird showing PayPal impersonation in German*

### 2.1 Display Name Spoofing

The sender presented itself as \`★P.A.Y.P.A.L★\`. The Unicode star characters (★) are a classic evasion technique. They make the name visually resemble "PAYPAL" to a human reader while being a completely different string to email filters performing exact-match lookups on "PayPal". This is an immediate red flag.

### 2.2 Sender Address Mismatch

The actual sending address was \`IHKH0MFEWW@kodehexa.net\` with no affiliation with PayPal whatsoever. Legitimate PayPal emails originate from \`@paypal.com\` domains. The randomized all-caps local part is consistent with auto-generated addresses used by phishing kits.

### 2.3 Social Engineering

The email body told the recipient they were "Kunde Nr. 12819202501" (Customer No.) who had a pending "PayPal-Guthabenkarte 1000" (PayPal gift card worth 1000) waiting since August 9, 2022. This urgency framing implies a reward is being held and needs activation. It is a textbook pressure tactic designed to override critical thinking.

### 2.4 SPF Pass and Why It's Misleading

> **Note:** SPF passing does NOT mean the email is legitimate. SPF only validates that the sending server was authorized to send on behalf of that specific domain. In this case that domain is \`designclub.uk.com\`, which has nothing to do with PayPal.

---

## 3. Header Analysis

I opened the raw email source in Thunderbird to trace the full routing chain. Figure 2 shows the complete raw headers.

![Figure 2 — Raw email headers](/writeup-assets/phishing-email/figure2-headers.png)

*Figure 2 — Raw email headers showing the full relay chain and authentication results*

### 3.1 Relay Chain

Origination chain identified from headers:

\`\`\`
efianalytics.com [216.244.76.116]
  -> foresthillrestaurant.com (capchrist.org) [134.195.196.43]
  -> mx.google.com (delivered to krystyalia@gmail.com)
\`\`\`

The email did not originate from any PayPal infrastructure. It passed through \`efianalytics.com\` and was relayed through \`foresthillrestaurant.com\` (\`capchrist.org\`), almost certainly compromised third-party servers used as relay infrastructure to add perceived legitimacy and distance the attacker from the true origin.

### 3.2 Return-Path

The Return-Path header read:

\`\`\`
bounce@rjttznyzjjzydnillquh.designclub.uk.com
\`\`\`

The subdomain \`rjttznyzjjzydnillquh\` is a long randomized string, a hallmark of phishing infrastructure generated programmatically. Legitimate services use recognizable, stable subdomains.

---

## 4. Malicious URL Analysis

### 4.1 URL Extraction from HTML Source

The email contained a call-to-action button "Setzen Sie die Lieferung fort" (Continue the delivery). Inspecting the raw HTML source revealed the full phishing URL embedded in the anchor tag. Figure 3 shows this extraction.

![Figure 3 — Raw HTML source showing embedded phishing URL](/writeup-assets/phishing-email/figure3-html-source.png)

*Figure 3 — Raw HTML source of the email body showing the embedded phishing URL in the anchor tag*

**Extracted URL:**
\`\`\`
https://storage.googleapis.com/hqyoqzatqthj/aemmfcylvxeo.html
\`\`\`

### 4.2 Google Cloud Storage Abuse

At first glance, the domain \`storage.googleapis.com\` is completely legitimate. It is Google's own object storage service, and that is intentional. Attackers host phishing pages on trusted cloud platforms specifically because the base domain carries a high reputation score, content is served over valid HTTPS with a trusted Google certificate, and many security tools implicitly trust Google infrastructure.

The suspicious indicators are in the path. The bucket name (\`hqyoqzatqthj\`) and filename (\`aemmfcylvxeo.html\`) are both randomized strings with no semantic meaning, consistent with auto-generated phishing kit deployments.

### 4.3 VirusTotal Analysis

I submitted the full URL to VirusTotal, which returned **8 out of 95 security vendors flagged as malicious**, with a community score of -121.

![Figure 4 — VirusTotal results: 8/95 vendors flagged the URL as malicious](/writeup-assets/phishing-email/figure4-virustotal.png)

*Figure 4 — VirusTotal results: 8/95 vendors flagged the URL as Phishing, Malware, or Malicious*

**Phishing verdict** (credential harvesting): Forcepoint ThreatSeeker, Fortinet, Lionic

**Malware verdict** (malicious payload detected): BitDefender, G-Data, VIPRE

**Malicious verdict**: ADMINUSLabs, Webroot

**Suspicious**: ESET (anomalous behavior flagged)

The split between Phishing and Malware verdicts suggests the page may serve a dual purpose, combining credential harvesting with a potential malware delivery component.

---

## 5. Lab Challenge Q&A

**What is the return path of the email?**
\`bounce@rjttznyzjjzydnillquh.designclub.uk.com\`

**What is the domain name of the URL in this mail?**
\`https://storage.googleapis.com/hqyoqzatqthj/aemmfcylvxeo.html\`

**Is the domain mentioned in the previous question suspicious?**
Yes. The base domain (\`storage.googleapis.com\`) appears legitimate, but the randomized bucket name and filename are consistent with phishing infrastructure. Confirmed malicious via VirusTotal (8/95).

---

## 6. Indicators of Compromise

**Sender Display:** \`★P.A.Y.P.A.L★\` (Unicode star characters spoofing the PayPal name)

**Sender Email:** \`IHKH0MFEWW@kodehexa.net\` (no affiliation with PayPal)

**Return-Path:** \`bounce@rjttznyzjjzydnillquh.designclub.uk.com\` (randomized subdomain, programmatically generated)

**Relay IP:** \`134.195.196.43\` via foresthillrestaurant.com (likely compromised relay server)

**Origin IP:** \`216.244.76.116\` via efianalytics.com

**Phishing URL:** \`storage.googleapis.com/hqyoqzatqthj/aemmfcylvxeo.html\` (8/95 on VirusTotal)

**GCS Bucket:** \`hqyoqzatqthj\` (randomized name consistent with phishing kit automation)

**Target Email:** \`Krystyalia@gmail.com\`

---

## 7. Verdict

> **VERDICT: TRUE POSITIVE — Phishing Confirmed.**
>
> Recommended response: Block sender domain \`kodehexa.net\` and Return-Path domain \`designclub.uk.com\`. Report the GCS URL to Google abuse. Notify the targeted user.

This email is a confirmed phishing attempt. No single indicator alone is conclusive, but the combination is unambiguous. The sender address and display name have zero affiliation with PayPal. The routing chain passes through compromised third-party relay servers. The Return-Path subdomain is randomized phishing infrastructure. The embedded URL is hosted on Google Cloud Storage using a randomized bucket and filename as a deliberate evasion technique. VirusTotal flagged the URL 8/95 for Phishing, Malware, and Malicious activity.

---

## 8. Lessons Learned

**SPF does not equal legitimacy.** A passing SPF record only validates the sending domain, not whether that domain is trusted or affiliated with the claimed sender. Understanding this distinction is critical to avoiding false negatives.

**Trusted infrastructure abuse.** Attackers actively host malicious content on legitimate cloud platforms (GCS, S3, Azure) to bypass domain reputation filters. A high-trust domain in a URL does not make the full URL safe — the path matters.

**Display name spoofing via Unicode.** Email clients show the friendly name by default. Always inspect the actual sender address behind the display name and never trust what is rendered without checking the raw value.

**Header analysis workflow.** Tracing the full relay chain from raw headers gives a clearer picture of the email's true origin than anything visible in the rendered client view.

**VirusTotal URL submission.** Submitting the full URL (not just the domain) surfaces verdicts specific to the phishing page rather than the host platform's overall reputation.
`;export{e as default};
