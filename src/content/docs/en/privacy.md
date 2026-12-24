---
title: Privacy Policy
description: How PicFerry handles cloud connections, private media, consent and local data.
---

相册摆渡 PicFerry · Version 2026-12-24

Operated by 武汉市东湖新技术开发区迪米特网络科技工作室（个体工商户）. Privacy contact [service1@jqknono.com](mailto:service1@jqknono.com). This policy covers HarmonyOS, Android, iOS, Windows, macOS, Linux and the web preview, depending on the features available. PicFerry has no advertising, analytics or crash reporting SDK. We provide no PicFerry cloud accounts or server for receiving your photos.

## Your choices

On first use and after material changes, read this policy and choose whether to agree. **Only after you agree does PicFerry load saved cloud connections and try to resume sessions.** If you decline, you can still explore offline samples and clear previously saved account data in Settings. Your choice and the policy version are stored on this device.

**Sign-in requires account credentials. Protect your passwords, verification codes and sessions. If exposed, they could give someone else access to your library.** Only connect accounts you own or are authorized to manage. Sharing original photos or videos may reveal faces or recording locations. PicFerry does not identify people from photos or request device location permission.

## Personal information collected

**Connecting accounts.** We save provider, local label, Apple account, region, paths and connection settings on this device. For iCloud, PicFerry processes the password to generate authentication proofs and forwards verification codes when needed. Saving passwords is off for new accounts. When enabled, verified passwords go to system secure storage, including Asset Store on HarmonyOS. Existing choices are retained. Xiaomi, vivo and OPPO use provider webpages. PicFerry reads matching cookies and tokens and saves sessions. Desktop users can select external credential files.

**Session refresh.** On startup we try to restore configured iCloud, Xiaomi and vivo sessions. Connected Xiaomi accounts refresh every 120 seconds in the foreground. The timer pauses in the background and refresh resumes on return. Rotated credentials may be saved. Requests already started may complete.

**Browsing, downloads and deletion.** We process album and file identifiers, names, sizes, types, dates, addresses, metadata including possible locations, previews and originals to display, play, save, check for duplicates and delete on request. Progress, save locations, receipts and errors are processed on device. Installed apps include eight synthetic images and two videos for local use. Sample copies only enter your library or a folder when saved. Web preview does not download real cloud files or store passwords.

Deleting a demo copy only affects local samples. You can restore them from the bundled assets. You manage any copies you saved separately.

**Device permissions.** Networking is needed for authentication and media transfer. HarmonyOS uses INTERNET and GET_NETWORK_INFO so sign-in pages can detect connectivity. System version informs compatibility. HarmonyOS confirms saving through a system dialog for up to 100 items at a time and checks only assets identified by this app’s receipts. Android 10 and later use MediaStore for saves and duplicate checks. Android 9 and earlier request permission to write to external storage when saving. On iOS, saving to account albums and checking for duplicates require full Photos access. The app caches local album identifiers. Manage permissions in system settings. You can still browse if you decline, but saving and duplicate checks may be limited. Desktop apps save to a folder you choose.

## Sharing with third parties

Your device connects directly to the cloud provider you select. **The operator does not route your account information, photos or videos through its own servers.** The provider receives your IP address, browser or client identifiers, authentication data, media identifiers and requests to look up, download or delete items as needed. See the provider’s terms and privacy policy for your account region to learn who processes your data, where it is processed and how long it is kept.

Apple (iCloud) receives your account, authentication proofs, verification codes and session for authentication and photo access. https://www.apple.com/legal/privacy/

Xiaomi (including REDMI and POCO) processes sign-in forms, cookies, tokens and refresh requests through official webpages and service interfaces. https://privacy.mi.com/

vivo (including iQOO) processes sign-in forms, cookies, service-issued device identifiers and download credentials in your selected region. https://www.vivo.com.cn/

OPPO (including OnePlus and realme) processes sign-in forms, cookies and library requests via official account and gallery pages. https://www.oppo.com/en/privacy/

**In-app purchases.** On supported platforms, PicFerry queries Huawei AppGallery, Google Play or the Apple App Store for products and purchase status. The store handles purchases and restores. To determine which features are available, PicFerry caches the store, product ID, entitlement type, expiration, renewal and pending purchase status, and verification time on this device. It updates the cache after verification.

Provider websites may use their own analytics, fraud prevention or diagnostic services. See the provider’s notice for your region. HarmonyOS uses regular web storage, so sign-in state may persist between visits.

**Local components.** Flutter’s shared_preferences and path_provider handle settings, caches and paths, with OpenHarmony adaptations on HarmonyOS. flutter_secure_storage (juliansteenbakker.com) and system storage manage optional passwords. file_picker (miguelruivo.com) handles paths you select. video_player (Flutter) and fvp (Wang Bin) process playback URLs and media. System WebView, WKWebView, ArkWeb or a separate desktop browser profile loads vendor pages. url_launcher opens selected links. PicFerry does not send account or library data to plugin authors. Component information is available at https://pub.dev/packages/shared_preferences , https://pub.dev/packages/path_provider , https://pub.dev/packages/flutter_secure_storage , https://pub.dev/packages/file_picker , https://pub.dev/packages/video_player , https://pub.dev/packages/fvp and https://pub.dev/packages/url_launcher .

## Storage and security

Account data, sessions and preferences remain until updated, removed or cleared. The preview cache has a default 1 GiB budget and evicts older items. Temporary downloads normally disappear when a task ends but can remain after interruption. Configuration, session files and caches lack uniform app-level encryption. Protect your device, backups and external folders. The in-app policy is available offline.

## Withdrawal, deletion and access

Use the account menu to view and correct connections. Turn off password saving to clear passwords for the account. Removing an account clears the connection, saved passwords, managed sessions and current gallery cache. On HarmonyOS, web storage is shared between sign-in pages, so other providers may require sign-in again. Clear all data to remove caches from older connections.

**Settings → Privacy and data → Withdraw consent and clear account data.** Confirmation stops cloud access, cancels downloads, and clears local connections, saved passwords, managed sessions, website sign-in data, gallery caches, batch settings, cached iOS album identifiers and HarmonyOS duplicate-check receipts. Retry interrupted cleanup when prompted. In offline mode, choose “Clear local cloud account data”. Language, appearance, samples, system photos, downloads and external files remain. Some files may be downloaded again after receipts are cleared.

Local cleanup does not close accounts with a provider or delete cloud originals. Contact the provider to revoke sessions, export all data or close an account. **Choosing cloud deletion or migration may affect other synced devices. Withdrawal cannot cancel requests already sent.**

## Contact and children

To access, copy, correct or delete information held by us, object, report a concern or make a complaint, contact [service1@jqknono.com](mailto:service1@jqknono.com). We use your email, description and necessary attachments only for verification and support. We will handle requests within 15 working days and retain correspondence only as necessary or legally required. Do not send passwords, verification codes, session files or private media. Minors should use PicFerry with a guardian. For children under 14 a guardian must handle and consent to the relevant processing.

## Website visits

- **ESA hosting**: this website is hosted on Alibaba Cloud ESA. The hosting service processes visits, and access logs may contain IP addresses, access times, request paths, and browser or device request information for website delivery, operation, and security. Whether logs are recorded and how long they are kept depends on the actual service configuration and provider rules. This policy does not state an unverified fixed retention period.
- **Google Fonts**: website styles request Google Fonts (`fonts.googleapis.com` and `fonts.gstatic.com`). Font requests send IP addresses and browser request information to Google, whose policies govern that processing. This applies to visits to the website. The in-app policy is available offline.
- **Email support**: only when you actively send an email does the developer receive your email address, message, and attachments you choose to provide, to respond, investigate your reported issue, or handle a privacy request. Email providers also process message delivery and storage. Share sanitized information where possible, keeping passwords, verification codes, cookies/sessions, and complete private media confidential.

[Security](/en/security/) · [中文隐私政策](https://picferry.jqknono.com/privacy/)
