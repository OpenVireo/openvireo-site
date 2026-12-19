---
title: "Vaultwarden vs Bitwarden: which should you use?"
seoTitle: "Vaultwarden vs Bitwarden, hosted and self-hosted compared"
author: "Bongani Mbigi"
date: 2026-12-19
category: "Security"
announce: false
description: "Vaultwarden or Bitwarden? Hosted Bitwarden, self-hosted Bitwarden, Bitwarden lite and Vaultwarden compared on cost, requirements, features, audits and support."
---

Use **Bitwarden's hosted service** unless you have a reason to run a server. If you do want one for yourself, your family
or a small group, **Vaultwarden** gives you most of Bitwarden's paid features free, in one small container. If you're a
business that has to self-host, or you need official support, **run Bitwarden's own server**.

<!--more-->

*This is the OpenVireo blog. OpenVireo is a KeePassXC fork with a self-hosted sync server of its own, so we compete with
both. This post is about choosing between these two, and the sources are linked. Checked on 19 December 2026.*

## What's the difference?

Bitwarden is a company, with apps and a server. **Vaultwarden is a different server for the same apps.** It's an
independent, open-source project that reimplements Bitwarden's server in Rust. You install the normal Bitwarden apps
and extensions and point them at your own address.

So the apps look and work the same either way. What changes is who runs the server, what it costs, and who helps when it
breaks. Vaultwarden [isn't associated with Bitwarden](https://github.com/dani-garcia/vaultwarden#disclaimer), though one
of its maintainers works there and contributes in their own time.

There are really four options, because Bitwarden has two self-hosted versions: the **standard** server, and
**Bitwarden lite**, a single Docker image meant for personal use and home labs.

## At a glance

| | Hosted Bitwarden | Self-hosted Bitwarden | Vaultwarden |
|---|---|---|---|
| **Who runs it** | Bitwarden | You | You |
| **Best for** | Most people | Businesses; lite for home labs | Individuals, families, small groups |
| **Minimum hardware** | None | Standard: 2 GB RAM, 12 GB disk, x64. Lite: 200 MB RAM, 1 GB disk, ARM too | None published; runs as a single container |
| **Database** | None to manage | Standard: SQL Server, included. Lite: SQLite, PostgreSQL, MySQL/MariaDB or SQL Server | SQLite, PostgreSQL or MySQL/MariaDB |
| **Cost** | Free plan; Premium $19.80 a year; Families $47.88 a year | The same plans, plus your server | Free, plus your server |
| **TOTP codes, file attachments, emergency access** | Paid plans | With a paid licence | Included |
| **Sharing** | 2 people free; more on paid plans | Families or Enterprise licence | Included |
| **Single sign-on** | Enterprise | Enterprise licence | OpenID Connect |
| **SCIM, Secrets Manager** | Business plans and add-on | With a licence | Not supported |
| **Outside audits** | Several a year | Same apps and server code | A BSI code review (2024) and a partial review (2024) |
| **Support** | Bitwarden | Bitwarden | Community |

Sources: Bitwarden [plans](https://bitwarden.com/help/password-manager-plans/), [prices](https://bitwarden.com/pricing/),
[standard](https://bitwarden.com/help/install-on-premise-linux/) and
[lite](https://bitwarden.com/help/install-and-deploy-lite/) requirements; the Vaultwarden
[README](https://github.com/dani-garcia/vaultwarden) and [wiki](https://github.com/dani-garcia/vaultwarden/wiki).

## Self-hosting Bitwarden: what you need, and what it costs

You can self-host Bitwarden with a free account. What surprises people is that **running the server yourself doesn't
unlock the paid features.** You buy the same plan, download a
[licence file](https://bitwarden.com/help/licensing-on-premise/) and upload it to your server. An organisation's licence
has to be renewed on the server within 60 days of each billing renewal, or the organisation is disabled.

Only **Families and Enterprise** organisations can run on a self-hosted server. Teams can't. That's worth knowing
before you plan around the cheaper business plan: Teams is $4 per user a month and Enterprise is $6, billed yearly.

On hardware, the choice is between:

- **Standard.** Bitwarden asks for at least 2 GB of RAM and 12 GB of disk, and recommends 4 GB and 25 GB. It comes with
  SQL Server Express. This is the one for a business.
- **Lite.** At least 200 MB of RAM and 1 GB of disk. It runs on ARM, so a Raspberry Pi or a NAS will do. It left beta in
  December 2025, and Bitwarden says it isn't for business use.

Lite changes the old argument. Vaultwarden used to be the obvious answer if the official server was too heavy for your
hardware. Now the main differences are licences, features and who maintains it.

## Where Vaultwarden is better

- **No licences.** File attachments, TOTP codes, emergency access, organisations and groups come
  [with the server](https://github.com/dani-garcia/vaultwarden#features). On Bitwarden, Premium is $19.80 a year, and
  Families is $47.88 for six people.
- **Simple to run.** One container, with SQLite by default. Backups are
  [a database file and a few folders](https://github.com/dani-garcia/vaultwarden/wiki/Backing-up-your-vault).
- **Fully open source.** The server is AGPLv3. Bitwarden's server is mostly AGPLv3 too, but some business features are
  under a licence that [needs a paid subscription](https://github.com/bitwarden/server/blob/main/LICENSE_FAQ.md) for
  production use.

If you don't need those features or your own server, there's no saving: hosted Bitwarden is free for unlimited passwords
on unlimited devices.

## Where Bitwarden is better

- **Someone is responsible.** Bitwarden sells support. Vaultwarden is
  [maintained in people's spare time](https://github.com/dani-garcia/vaultwarden/wiki/FAQs), with no release schedule.
- **The apps and the server come from the same place.** Bitwarden
  [expects its apps to work](https://bitwarden.com/help/hosting-faqs/) with servers such as Vaultwarden, but doesn't
  guarantee it. An app update can need a server update first, so you have to keep up.
- **More scrutiny.** Bitwarden publishes [several outside assessments a year](https://bitwarden.com/help/is-bitwarden-audited/).
- **Business features.** SCIM provisioning and Secrets Manager aren't in Vaultwarden.
- **Nothing to look after,** if you use the hosted version. Updates, backups and uptime are Bitwarden's job.

## Is Vaultwarden safe?

It can be, if you keep it updated. Your passwords are encrypted in the Bitwarden apps before they reach the server, so
Vaultwarden stores data it can't read. But the server still matters: it decides who can sign in and who can see what,
and it serves the web vault you type your master password into.

The record shows both sides:

- Germany's federal cyber security office, the BSI, had Vaultwarden's code reviewed and
  [published the results](https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/Codeanalyse-KeePass-Vaultwarden_241014.html)
  in October 2024. It found two high-severity flaws and says the developers have responded to the findings.
- A penetration test that month found three more, including
  [an authentication bypass](https://insinuator.net/2024/11/vulnerability-disclosure-authentication-bypass-in-vaultwarden-versions-1-32-5/).
  They were reported to the project privately first.
- Fixes keep coming. The [advisories page](https://github.com/dani-garcia/vaultwarden/security/advisories) lists several
  from October 2026, and version 1.37.5, on 1 November, fixed two more.

That's what a project that takes security seriously looks like, and also why an old, forgotten install is a risk. If you
run it:

- **Use HTTPS.** The web vault won't work without it.
- **Subscribe to releases** and install them promptly.
- **Turn off open registration** once your people are in, and keep the server behind a VPN if you don't need it public.
- **Back up** every day, keep a copy elsewhere, and test that you can restore it.

## Do you need a server at all?

Self-hosting a password manager gives you control over where the encrypted data lives. It doesn't make the encryption
stronger, and it makes you responsible for a server that your whole household may depend on. Bitwarden's apps
[still open offline](https://bitwarden.com/help/using-bitwarden-offline/) if it goes down, but read-only.

If you mainly want your passwords off other people's servers, a file-based manager such as KeePassXC needs no server at
all. We've compared [KeePass, KeePassXC and Bitwarden](/blog/keepass-keepassxc-vs-bitwarden/). And if you want a file
*and* a server, our own [self-hosted password manager](/self-hosted/) syncs KeePass files between your devices, though
it can't share passwords between people the way Vaultwarden can.

## Which to choose

- **You just want a good password manager:** hosted Bitwarden, on the free plan.
- **You want TOTP codes and attachments, and don't want a server:** Bitwarden Premium.
- **You enjoy running servers and want everything included:** Vaultwarden.
- **You want a small official server at home:** Bitwarden lite, with a licence if you need paid features.
- **You're a business that must self-host:** standard Bitwarden, on Enterprise.

## Moving between them

Because the apps are the same, switching is mostly an export and an import. Export your vault as `.json`, sign in to the
new server and import it. Three things need care, according to
[Bitwarden's export guide](https://bitwarden.com/help/export-your-data/):

- **Shared items** aren't in your own export. An owner or admin exports those separately.
- **Attachments** only come with the `.zip` export, not plain `.json`.
- **Sends and anything in the trash** are never exported.

A plain `.json` or `.zip` export isn't encrypted, so delete it when you're done. Keep the old account until you've
checked the new one.
