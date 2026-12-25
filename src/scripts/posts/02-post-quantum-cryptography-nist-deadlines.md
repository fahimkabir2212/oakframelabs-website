---
title: Post-Quantum Cryptography: What NIST’s 2030 and 2035 Deadlines Mean for Your Software
slug: post-quantum-cryptography-nist-deadlines
summary: NIST has set dates for retiring the encryption that protects almost every app and website today. Here is what post-quantum cryptography is, why “harvest now, decrypt later” makes it urgent, and what to do this year.
topic: Security
imageAlt: A dark metal padlock etched with glowing circuit lines, circled by orbiting blue particles and small glass cubes, beside the title Post-quantum cryptography: the 2030 deadline.
seoTitle: Post-Quantum Cryptography: NIST’s 2030/2035 Deadlines
seoDescription: NIST plans to retire today’s public-key encryption after 2030 and ban it after 2035. Learn what post-quantum cryptography means for your software.
---

Almost every secure connection you make today, whether it is logging in to your bank, paying online or opening a company dashboard, relies on two families of public-key encryption: RSA and elliptic-curve cryptography. They have protected the internet for decades. A large enough quantum computer would break both.

In October 2026, the US National Institute of Standards and Technology (NIST) published a roadmap for moving away from them, titled *Transition to Post-Quantum Cryptography Standards* (NIST IR 8547). It sets two dates every software team should now know:

- **After 2030**, quantum-vulnerable public-key algorithms are **deprecated**. You may still use them, but you are expected to understand and accept the risk.
- **After 2035**, they are **disallowed** under NIST standards.

NIST itself points out that past cryptographic transitions took 10 to 20 years. Nine years is not long.

## What is post-quantum cryptography?

Post-quantum cryptography (PQC) is a set of new encryption and signature algorithms built on maths problems that are believed to be hard for both normal and quantum computers. It runs on the computers and phones we already have. You do not need a quantum computer to use it.

NIST finalised its first PQC standards in August 2024:

- **ML-KEM** (FIPS 203) for key establishment, the step where two systems agree on a secret key.
- **ML-DSA** (FIPS 204) for digital signatures.
- **SLH-DSA** (FIPS 205), a second, hash-based signature scheme kept as a backup.

These are the algorithms the 2030 and 2035 dates push everyone towards.

## Why act now if quantum computers are years away?

Because of a strategy called **harvest now, decrypt later**. An attacker records your encrypted traffic or steals an encrypted database today, stores it, and waits until a capable quantum computer exists to unlock it.

If the data only matters for a week, that is not a problem. If it is medical records, contracts, customer identity documents, trade secrets or anything that must stay private for ten years or more, it already has a quantum problem.

The second reason is simply time. Encryption is buried deep in software: in libraries, frameworks, hardware, third-party services and old systems nobody wants to touch. Finding it all takes longer than people expect.

## What the roadmap means in practice

For US federal systems the roadmap is a requirement. For everyone else it is a strong signal, because large customers, insurers and auditors tend to follow NIST. Expect security questionnaires to start asking about your PQC plan well before 2030.

The good news is that a lot of the work happens below you. Major browsers, cloud providers and content delivery networks already support hybrid key exchange that combines a classic algorithm with ML-KEM. If your website sits behind a modern CDN and your servers run current software, some of your traffic may already be protected.

What does not update itself is your own code and your own data.

## A practical migration plan

**1. Build a cryptography inventory.** List every place your systems use encryption or signatures: TLS certificates, VPNs, API authentication, signed tokens such as JWTs, encrypted database fields, backups, code signing, payment integrations and any hardware security modules. Include third-party services. This is the step most teams skip and the one that matters most.

**2. Rank by data lifetime.** Start with the systems that protect information which must stay secret the longest. A marketing site is low priority. A document vault or health record system is high.

**3. Build crypto-agility into new work.** Do not hard-code algorithms. Put cryptographic choices behind configuration or a small internal library, so swapping RSA for ML-KEM later is a settings change and a test run, not a rewrite.

**4. Keep your stack current.** Most PQC support will arrive through updates to operating systems, TLS libraries, language runtimes and cloud services. Teams running unsupported versions will be stuck.

**5. Ask your vendors.** Request each critical vendor’s PQC roadmap in writing. A vendor with no plan is a risk to put on your register now.

**6. Plan replacements.** Some old systems, embedded devices and legacy apps will never support new algorithms. Identify them early, because replacing them is the slowest part.

**7. Test performance.** PQC keys and signatures are larger than the ones we use today. That can affect bandwidth, storage, mobile apps on slow networks and tight embedded devices. Test before you switch.

## Common mistakes

- **Waiting for a “quantum moment”.** There will not be a single headline day. By the time it is obvious, it is too late for data already stolen.
- **Writing your own crypto.** Use well-maintained libraries that implement the NIST standards. Never roll your own.
- **Treating it as an IT-only project.** Contracts, data retention policies and vendor choices are part of the work.

## Frequently asked questions

**Is quantum computing a threat to my website today?**

Not directly. No public quantum computer can break RSA today. The risk is that encrypted data captured now could be decrypted in the future.

**Do I need new hardware for post-quantum cryptography?**

Usually not. PQC algorithms run on ordinary servers, laptops and phones. Very constrained devices may need replacing.

**Does symmetric encryption like AES need to change?**

Far less. Quantum attacks weaken symmetric encryption much less than public-key encryption. Using longer keys, such as AES-256, is the usual advice.

**What should a small business do first?**

Make sure your hosting, CDN and software are on supported, up-to-date versions, and ask your developers or vendors where your app uses encryption.

## The bottom line

Post-quantum migration is a slow, unglamorous engineering project with a fixed deadline. Teams that start with an inventory and build crypto-agility into new software now will move through it calmly. Teams that wait will be doing it in a hurry, under pressure from customers and auditors.

If you want a clear inventory of where your software relies on encryption, or you are building something new and want it ready for the switch, the Oakframe Labs team can help.
