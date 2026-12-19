---
title: "KeePass and KeePassXC vs Bitwarden: which to choose"
seoTitle: "KeePass vs Bitwarden vs KeePassXC: which to choose"
author: "Bongani Mbigi"
date: 2026-12-19
category: "Security"
announce: false
description: "Bitwarden syncs your passwords for you; KeePass and KeePassXC keep them in a file you control. How they compare on sync, phones, price, security and audits."
---

Choose **Bitwarden** if you want your passwords on every device, phones included, without setting anything up. Choose
**KeePassXC** if you want them in an encrypted file you control, with no account and no server. Choose **KeePass**, the
original, over KeePassXC if you use Windows and want its plugins. All three are free to use, and all three have been
independently reviewed.

<!--more-->

*This is the OpenVireo blog, and OpenVireo is a fork of KeePassXC, so we have a stake in the KeePass side. We've linked
the sources so you can check us. Prices and features were checked on 19 December 2026.*

## The real difference: a service or a file

**Bitwarden is a service.** You create an account, your apps encrypt your passwords, and Bitwarden's servers (or
[your own](/blog/vaultwarden-vs-bitwarden/)) pass the encrypted copy between your devices.

**KeePass and KeePassXC are programs that open a file.** Your passwords live in one encrypted `.kdbx` database. Where
that file goes, how it's backed up and how it reaches your phone are up to you.

Most of the other differences follow from that one.

## At a glance

| | KeePass | KeePassXC | Bitwarden |
|---|---|---|---|
| **Account needed** | No | No | Yes |
| **Where passwords live** | A `.kdbx` file | A `.kdbx` file | Bitwarden's servers or your own, with a copy in each app |
| **Sync** | Built-in merge with another copy of the file; you provide the location | You provide it: a cloud folder, or your own sync commands | Automatic |
| **Desktop** | Windows; Linux and macOS through Mono | Native on Windows, macOS and Linux | Windows, macOS and Linux |
| **Phone** | Apps by other developers | Apps by other developers | Its own iOS and Android apps |
| **Browser filling** | Through plugins | Its own extension for Firefox, Chrome and Edge | Its own extensions, Safari included |
| **Types into desktop apps** | Yes, auto-type | Yes, auto-type | Not yet |
| **Passkeys** | Through plugins | Yes, with the browser extension | Yes |
| **One-time codes (TOTP)** | Yes | Yes | Paid plans |
| **Sharing** | Share the file | KeeShare, through a shared file | Shared vaults with permissions |
| **Emergency access** | No | No | Paid plans |
| **Price** | Free | Free | Free plan; Premium $19.80 a year; Families $47.88 a year for 6 people |
| **Licence** | GPLv2 or later | GPLv3 | GPLv3 and AGPLv3, with some parts under Bitwarden's own licence |

Sources: KeePass [features](https://keepass.info/features.html), [downloads](https://keepass.info/download.html) and
[plugins](https://keepass.info/plugins.html); KeePassXC [user guide](https://keepassxc.org/docs/KeePassXC_UserGuide) and
[FAQ](https://keepassxc.org/docs/); Bitwarden [plans](https://bitwarden.com/help/password-manager-plans/) and
[prices](https://bitwarden.com/pricing/).

## Sync and phones

This is where Bitwarden is plainly ahead. Sign in on a new phone and your passwords are there. The free plan covers
unlimited passwords on unlimited devices.

With KeePass or KeePassXC, you put the file somewhere your devices can all reach, such as Dropbox, OneDrive, Nextcloud
or Syncthing. That works well for many people, and the file is encrypted before it leaves your computer. But you need
to know two things:

- **Phones need another developer's app.** KeePassXC has no mobile app and
  [recommends](https://keepassxc.org/docs/) KeePassDX or Keepass2Android on Android, and Strongbox or KeePassium on
  iOS. They open the same file.
- **Two edits can collide.** If you change the file on two devices before it syncs, you can end up with two versions.
  KeePass can [synchronise](https://keepass.info/help/v2/sync.html) them into one. KeePassXC can merge one database
  into another, and since [2.8.0](https://keepassxc.org/blog/2026-10-21-2.8.0-released/) it can also sync a remote copy
  using commands you supply, though its guide warns that changes made by someone else mid-sync are overwritten.

Being offline turns this round. A `.kdbx` file doesn't care whether you have a connection. Bitwarden's apps
[work offline too](https://bitwarden.com/help/using-bitwarden-offline/) once unlocked, but read-only: you can look up a
password, not add or change one.

## Is KeePass more secure than Bitwarden?

Not in general. All three encrypt your passwords on your device, and in all three a weak master password is the
likeliest way in. They differ in what could go wrong.

- **With Bitwarden,** the encrypted vault sits on a server, alongside many other people's. Bitwarden
  [can't read it](https://bitwarden.com/help/bitwarden-security-white-paper/), but if it were ever stolen, your master
  password is what would stand between a thief and your passwords. You can add two-step login to your account, with
  security keys even on the free plan. That protects signing in, not a stolen copy of the vault.
- **With KeePass or KeePassXC,** there's no central server to attack. The same logic applies to your file if someone
  copies it from your laptop or cloud folder. You can strengthen it with a key file, kept apart from the database, and
  KeePassXC can use a YubiKey as well.
- **You're also responsible for more.** Lose the only copy of a `.kdbx` file, or its key file, and nobody can help you.
  Backups are your job.

Whichever you pick, use a long, unique master password. It matters more than the choice between them.

### What the audits say

| | Published reviews |
|---|---|
| **KeePass** | A European Commission audit, and a [code analysis](https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/Codeanalyse-KeePass-Vaultwarden_241014.html) by Germany's BSI published in 2024. KeePass [reports](https://keepass.info/ratings.html) that neither found a serious problem |
| **KeePassXC** | An independent [review](https://keepassxc.org/audits/) in 2023, and a security certification from France's ANSSI in 2025 for version 2.7.9 on Windows |
| **Bitwarden** | [Several every year](https://bitwarden.com/help/is-bitwarden-audited/), by firms such as Cure53, plus SOC 2 and ISO 27001 |

Bitwarden has had the most outside scrutiny, and it's the most recent. It also has the most to examine, because it runs
servers. An audit covers the version that was looked at, not the ones after it.

## Is Bitwarden still open source?

Mostly, but the details changed recently. In October 2026, Bitwarden
[announced](https://community.bitwarden.com/t/published-version-update-in-app-stores/102750) that the apps in the app
stores and on its download page would be its commercially licensed builds. A GPLv3 build is still published on GitHub, and
Bitwarden says all current features are in both, but some future ones will only be in the commercial build.

The code for both stays public. Bitwarden's own
[licence FAQ](https://github.com/bitwarden/server/blob/main/LICENSE_FAQ.md) says the Bitwarden License isn't open source
by the Open Source Initiative's definition. If that matters to you, KeePass and KeePassXC are simpler: everything is GPL.

## KeePass or KeePassXC?

If you've decided on a file, this is the second choice. They open the same databases, so you can switch, or use both.

- **KeePassXC** suits most people. It's native on all three desktop systems, and browser filling, passkeys, one-time
  codes and an SSH agent integration are built in or come from the same team.
- **KeePass** suits Windows users who want to tailor it. Plugins add browser integration, cloud storage and much more.
  They come from many different authors, so choose them with care. KeePassXC
  [doesn't support plugins](https://keepassxc.org/docs/), on purpose, for that reason.

One catch: a database locked with a YubiKey in one can't be opened in the other, because they use the key differently.

## Who should choose which

- **You want it to just work, on a phone and a computer:** Bitwarden.
- **You share passwords with family or colleagues:** Bitwarden. Sharing through a KeePass file works, but everyone
  needs the file and its password.
- **You don't want your passwords on a company's server, even encrypted:** KeePassXC.
- **You log in to desktop programs, not just websites:** KeePassXC or KeePass. Auto-type is
  [still in progress](https://community.bitwarden.com/t/desktop-app-auto-type-windows-macos-linux/158) at Bitwarden.
- **You want one-time codes without paying:** KeePassXC or KeePass.
- **You like the file but not the syncing:** look at something in between. Our own app,
  [OpenVireo](/compare/keepassxc/), adds optional sync to KeePass files. It's new, has no Android app and hasn't been
  audited yet.

## You can change your mind

None of these locks you in. KeePassXC
[imports](https://keepassxc.org/docs/KeePassXC_UserGuide) Bitwarden's `.json` export, and Bitwarden
[imports](https://bitwarden.com/help/import-from-keepass/) `.kdbx` files directly.

Check two things after moving. Attachments need moving by hand when you go to Bitwarden, and it doesn't import passkeys
from KeePass files. And if you exported to an unencrypted file, delete it once you've checked that everything arrived.
