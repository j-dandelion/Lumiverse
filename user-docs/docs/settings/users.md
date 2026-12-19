---
title: User Management
---

# User Management

One Lumiverse can have several people on it, each with their own login. Everyone gets their own characters, chats and settings. The first account made during setup is the **owner**.

To let people sign in with an outside account (like a company login), see [Single Sign-On](sso.md).

---

## Roles

| Role | What they can do |
|------|------------------|
| **Owner** | Everything. Made during first setup. |
| **Admin** | Add users, reset passwords, disable and delete users. |
| **User** | Use Lumiverse and manage their own things. |

---

## <span class="lv-num">1</span> Add a user

You need to be an owner or admin.

1. Open **Settings → Users**.
2. Click **Add User**.
3. Enter a **Username** and **Password**.
4. Pick **User** or **Admin**.
5. Click **Create**.

They can sign in straight away.

!!! success "You're done when"
    The new person shows up in the list.

---

## Manage users

Each person in the list has buttons to:

- **Reset password:** set a new password for them.
- **Disable** or **Enable:** stop them from signing in, or let them back in. A disabled user shows a **Banned** badge.
- **Delete user:** remove them and all their data for good.

Your own row has a **You** badge.

---

## Change your own password

1. Open **Settings → Account**.
2. Click **Change Password**.
3. Enter your **Current password**, then the **New password** twice.

<details markdown>
<summary>Locked out of the owner account?</summary>

Run this in the Lumiverse folder on the computer it runs on:

```bash
bun run reset-password
```

</details>

---

## What's kept separate

- Characters, chats, personas, presets, connections and lorebooks belong to each user.
- Uploaded files are stored per user.
- API keys are encrypted per user.
- Extensions can be installed for one user (**Personal**) or for everyone (**Operator**).
