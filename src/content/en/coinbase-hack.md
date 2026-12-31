---
title: "Coinbase Hack Explained: How Fake Solana Deposits Took $87.5 Million"
category: "Security"
excerpt: "Coinbase says fake Solana deposits let an attacker withdraw about $87.5 million on Christmas Day 2026. How it worked, what is unknown and what to do."
answer: "On December 25, 2026, an attacker used a flaw in how Coinbase processed Solana deposits to get credited for money that never arrived, then withdrew about $87.5 million. Coinbase says the money was its own, customer funds were not affected, and the flaw was fixed the same day. Customers do not need to do anything, but should expect scammers posing as Coinbase support."
zh: "coinbase-hack"
pubDate: 2026-12-31
cover: "/en/coinbase-hack/00-cover.png"
faqs:
  - q: "Was Coinbase hacked in December 2026?"
    a: "Yes, in the sense that an attacker exploited a software flaw and withdrew about $87.5 million of company funds. Coinbase says nobody gained unauthorized access to its systems or to customer accounts."
  - q: "Is my money on Coinbase safe?"
    a: "Coinbase says no customer funds were affected and that customer assets are held 1:1. The estimated loss is about 1% of the $8.6 billion in cash the company reported at the end of September 2026."
  - q: "Do I need to do anything?"
    a: "Coinbase says no action is needed. It is still sensible to look over your recent activity and to ignore anyone who contacts you about a refund, a migration or a safe wallet."
  - q: "Has Coinbase recovered the money?"
    a: "Only partly. Coinbase says it recovered a portion before the funds left the platform and is tracing the rest. It has not given an amount."
  - q: "Who was behind the Coinbase hack?"
    a: "Coinbase has not named anyone, and we have found no official attribution as of December 31, 2026."
---

For four days, Coinbase would only say that "a small amount" had been taken on Christmas Day. On December 29 it published a number: **about $87.5 million**.

<img src="/en/coinbase-hack/00-cover.png" alt="Coinbase hack explained: fake Solana deposits led to 87.5 million dollars in withdrawals on December 25, 2026" loading="lazy" />

The company's [incident report](https://www.coinbase.com/blog/update-on-our-december-25-2026-incident) also explains the flaw. This article puts it in plain English and separates what is confirmed from what is not. Facts were checked on December 31, 2026.

## The short version

- The attacker made Coinbase believe deposits had arrived when they had not.
- Coinbase's internal ledger credited the accounts, and the attacker withdrew real crypto against those balances.
- The money belonged to Coinbase, not to customers.
- No password, private key or customer account was stolen, according to Coinbase.

Think of a cash machine that adds money to your balance because it miscounted the envelope. **The vault was never opened. The bookkeeping was wrong.**

## How the fake deposits worked

On Solana, tokens sit in small containers called token accounts. Each has an address and an owner, and an empty one can be closed and then reopened at the same address **under a different owner**.

According to Coinbase, the attack went like this:

1. The attacker set up an empty token account that belonged to a Coinbase deposit address, and kept the right to close it.
2. In one transaction, the attacker closed that account, reopened it at the same address under their own wallet, and sent tokens to it.
3. Coinbase's software saw the balance rise at an address it knew and credited a deposit.
4. The software did not check that the owner had changed halfway through. The tokens were still the attacker's, ready to be used again.

It is like a parcel arriving at your address after someone has swapped the name on the door. The courier's record says "delivered". You never got it.

## Timeline

| UTC, December 25 | What happened |
|---|---|
| 07:45 | First false deposits credited, with automated withdrawals seconds later |
| 07:53 | Balance monitoring spots a mismatch |
| 08:05 | On-call engineers open an incident |
| 08:16 to 08:23 | Solana processing paused in stages |
| 08:19 | Last false deposit credited |
| 09:09 | Fix goes live |
| 12:10 | First public statement, describing "a small amount" of corporate cash |

Monitoring worked within eight minutes. Stopping the credits took 34. In that gap, automated withdrawals did the damage.

## The numbers

| Item | Coinbase's figure |
|---|---|
| Fake deposits attempted | 298, across 54 accounts |
| Blocked before being credited | 42, worth $16.2 million |
| Reversed before withdrawal | About $11 million |
| Withdrawn | About $87.5 million |
| Rejected after the fix | Another 162 attempts |

The final figure is close to what outside analysts had already worked out from public blockchain data. By December 28, [Crypto Briefing](https://cryptobriefing.com/coinbase-christmas-day-security-incident-84-million/) reported roughly 43,435 ETH and 18.68 million DAI sitting unmoved in 43 to 44 wallets.

## What we still don't know

- **How much was recovered.** Coinbase says "a portion", without a number.
- **Whether insurance covers it**, and what the final cost will be.
- **Whether other exchanges lost money.** Coinbase says the attacker's tests also reached deposit addresses at several other exchanges, and that blockchain data alone cannot show whether those were credited.
- **Why earlier tests were missed.** Coinbase traces the first tests involving its own platform to June 2026, six months before the attack.
- **Who did it.**

The six-month gap bothers me more than the amount. The company can absorb a loss of about 1% of its cash. Rehearsals that go unnoticed for half a year are a monitoring problem.

## What Coinbase users should do

1. **Don't panic-withdraw.** Nothing published so far suggests withdrawals are at risk.
2. **Check your activity** in the official app. If you see a transfer you did not make, treat it as a separate problem and lock your account.
3. **Assume anyone who contacts you is a scammer.** There is no customer refund programme, because Coinbase says no customer lost money.
4. **Move away from SMS codes** to a passkey, security key or authenticator app.
5. **Keep long-term holdings in your own wallet.** That was good advice before Christmas too.

Point 3 matters more than usual. In the same month, Coinbase told some customers that [a breach at its identity-check supplier, AU10TIX](https://securityonline.info/coinbase-au10tix-breach/), had exposed names, ID numbers and links to ID photos. We have seen no evidence that the two events are connected. But a caller who knows your ID number and mentions "the Coinbase hack" will sound convincing.

## How it compares

| Incident | Loss | What failed |
|---|---|---|
| Bybit, February 2025 | About $1.5 billion | The approval process for transfers |
| Binance, October 2026 | About $6.3 billion | Access to hot wallet signing |
| Coinbase, December 2026 | About $87.5 million | Deposit accounting |

The lesson is the same each time: **customers were fine because the company could afford the loss.** A smaller exchange with the same flaw might not have been able to. When you choose where to keep money, ask how much of a loss the company could survive.

If you live in Taiwan, our [guide to buying crypto as a foreign resident](/en/posts/buy-crypto-taiwan-foreigner/) explains which local exchanges are registered and what that registration does and does not protect.
