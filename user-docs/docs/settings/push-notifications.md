---
title: Notifications
---

# Notifications

Notifications tell you when a reply is ready, so you can do something else while the AI writes. They work on your phone, in a browser, and in Lumiverse Desktop.

---

## Turn them on

1. Open **Settings → Notifications**.
2. Turn on **Enable push notifications**.
3. Under **This Device**, click **Enable**.
4. Allow notifications when your browser or phone asks.

Do this on each device you want notifications on.

## Test it

Click **Test**. A test notification arrives even while Lumiverse is open, so you can check it right away.

!!! success "You're done when"
    The test notification shows up on your device.

!!! warning "Browsers need HTTPS or localhost"
    In a browser, notifications only work at a `localhost` address or over HTTPS. At a plain `http://` address like `http://192.168.1.50:7860`, they won't turn on. Lumiverse Desktop and the phone apps don't have this limit.

---

## What you get notified about

Under **Notification Events**:

| Event | What you see |
|-------|--------------|
| **Generation completed** | The character's name and the start of the reply. |
| **Generation failed** | The connection's name and the error. |

Turn each one on or off.

You won't get notifications while Lumiverse is open and visible on any of your devices. They start again once every Lumiverse window is hidden or closed.

---

## Your devices

**Registered Devices** lists every device that gets notifications. Remove one with **Remove device**, or use **Unsubscribe All**. Browsers that stop accepting notifications are removed on their own.

<details markdown>
<summary>Desktop, iPhone and Android app details</summary>

Lumiverse Desktop registers as a native destination. Its device identity and revocable enrollment credential are stored in the operating system's per-app configuration directory, so rebuilding or updating the desktop bundle does not require you to sign in again just to keep receiving notifications. The credential is pinned to that server's origin and identity; removing the destination in Settings revokes it.

The iOS app uses Apple's native push service (APNs), so it does not require
browser Push API support. It needs an IPA signed with the Push Notifications
capability. The official app uses the Lumiverse notification relay, automatically
verifies the device, and encrypts notification previews between your backend and
your iPhone. A one-time connection alert may appear while enabling notifications.
Self-built IPAs can use their owner's Apple provider credentials on the backend. Free
Personal Team signing cannot enable APNs; the iOS notification settings show
missing app or server configuration. Once configured, notifications can arrive
while the app is backgrounded or closed. If iOS can't decrypt a preview, it shows a plain Lumiverse alert instead. Switching servers or signing out in the iOS app turns its notifications off, so turn them on again afterward.

The Android app gets native notifications too. Android 13 and later ask for permission first, and the app's Android settings have separate channels for finished replies and errors. Tapping an alert opens its chat. When the app connects to a remote server, the app and the server both need matching Firebase setup; Settings tells you if it's missing. Force-stopping the app stops notifications until you open it again.

</details>

!!! tip "Add Lumiverse to your home screen"
    On a phone, add Lumiverse to your home screen and turn on notifications. You'll hear when a reply is ready, even with the app in the background.
