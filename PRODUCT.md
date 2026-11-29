# Product

<!-- impeccable:product-schema 1 -->

The interview in the design setup was not answered. This record is taken from the dockdev repository, its public GitHub pages, the live Microsoft Store listings, and the request to build a GitHub Pages site. Sentences marked inferred were not confirmed by a person in this session.

## Platform

web

## Stack

Inferred: static HTML, CSS and JavaScript in `site/`, with no framework and no build step, deployed by GitHub Actions to GitHub Pages. The request was a website for GitHub Pages, and the repository is a Windows application.

## Users

Windows developers who need to format, convert, decode, hash, diff or mask text, and who do not want to paste that text into a website. Inferred from the README: they are at a desk, often with a secret, a log or a token already on the clipboard.

## Product Purpose

dockdev is a native WinUI 3 floating dock of offline developer tools for Windows. It keeps formatting, decoding, hashing and masking inside the dockdev process on the PC. Success is a person installing it and doing that work without an account, a browser tool, or a network call.

## Positioning

The same jobs as a browser-based developer tool, reached from a dock, quick-launch search, or a file drop, with the paste never leaving the process. Nineteen tools ship in one closed catalog. The only networked capability is an optional update check, off by default, and hidden in the Microsoft Store build.

## Operating Context

Windows 11 is where it is designed and tested. Windows 10 version 1809 (build 17763) is the minimum. x64 and ARM64, no x86 build. No administrator rights. Settings live in `%AppData%\dockdev\dock.json`. The dock stays off the taskbar and Alt-Tab. A fresh install pins seven tools: JSON, Data Formatter, Base64, JWT Decoder, Data Masker, Text Diff and Timestamp. Summon shortcut defaults to Ctrl+Alt+A.

## Capabilities and Constraints

- Nineteen local tools, documented in `src/dockdev/Models/ToolCatalog.cs` and `src/dockdev/Strings/en.json`.
- Eight UI languages. The Microsoft Store listing declares en-US only, on purpose.
- Portable zip from GitHub Releases, and a Microsoft Store listing at `https://apps.microsoft.com/detail/9n9p794jzq7p` (live listing titled dockdev).
- The URL supplied with the website request, `https://apps.microsoft.com/detail/9nlp5cwmkdj0`, is the Anchor Dock listing, a different app from the same developer.
- Version in this repository: 1.1.0.0. The fourth version component stays 0 because the Store reserves it.
- No accounts, telemetry, analytics, ads, or crash-reporting service. Tool text is not written to disk. The masker does not log what it analyses.
- Do not claim the Data Masker makes anything GDPR-compliant or certified. It finds and masks common personal data.
- Releases are not code-signed yet. SmartScreen can warn on the zip. Inferred as still true from the README; not re-checked against a downloaded installer in this session.
- Currency Converter is not in the product. There is no plugin SDK.
- Translations are machine-assisted and not reviewed by native speakers.

## Brand Commitments

The request makes two constraints binding. The visual theme and type follow Apple's product-page design. The site's scope follows `https://www.anchordock-app.com`: a detailed product page plus Changelog, Feedback, More apps, FAQ, GitHub, the Microsoft Store, and an About page for the author. The product name is dockdev, set in lowercase. The author signs the license as ʞɐ and is named Ajay Kontham in the README.

## Evidence on Hand

- README, CHANGELOG, privacy policy, store-submission notes, and the English string table in this repository.
- Screenshots in `images/`: the dock, the mark, JSON, JWT, Settings and the Tools list. Copied into `site/assets/` for Pages.
- Author facts that are public: Ajay Kontham, GitHub `ajaykontham` (Toronto) and `framedparadox` (Canada; "Developer | Photographer | Blogger"), site `https://www.framedparadox.com`, email `dev@framedparadox.com`, sponsors `https://github.com/sponsors/ajaykontham`.
- Other products and their links, as published on the Anchor Dock site's apps page. Not re-verified one by one beyond that page and a live Store title for dockdev.
- Absent: a custom domain, a signed download size, Store screenshots beyond the listing title, and a biography the author has not published. Do not invent those.

## Product Principles

- Say what the app does with the words it already uses.
- Privacy is a behavior, described specifically, not a slogan.
- The Store build and the portable zip are different. Say which behavior belongs to which.
- The website demonstrates with samples that ship on the page. It does not ask anyone to paste secrets into it.
- Other apps from the developer stay labeled as their own products.
