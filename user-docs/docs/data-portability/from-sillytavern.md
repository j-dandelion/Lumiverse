---
status: guide
title: Move over from SillyTavern
---

# Move over from SillyTavern

Coming from SillyTavern? Lumiverse can bring your characters, lorebooks, personas and chats across in one go. Your SillyTavern files aren't changed, so you can keep using it while you try Lumiverse.

**Before you start:** you need an admin account. The account you made when you set up Lumiverse is one.

---

## <span class="lv-num">1</span> Get your SillyTavern data ready

Pick one of these:

- **A backup ZIP.** In SillyTavern, download a backup of your user data. It comes as one `.zip` file. This is the easiest way, and works even if SillyTavern is on another computer.
- **The SillyTavern folder.** If SillyTavern is installed on the same computer as Lumiverse, you can point Lumiverse at its folder instead.

## <span class="lv-num">2</span> Open the migration

Open **Settings** (the gear icon) and choose **Migration**. The **Choose SillyTavern Source** step opens.

![The Choose SillyTavern Source step, with Upload ZIP backup circled and a file picker under it](../assets/guides/data-portability/sillytavern-upload-zip.webp)

=== "Backup ZIP"

    1. Click **Upload ZIP backup**.
    2. Pick your `.zip` file and click **Upload and process**. A big backup can take a few minutes.
    3. When it says the file **is ready to migrate**, click **Next**.

=== "SillyTavern folder"

    1. Click **Browse installation** and leave the source on your own computer.
    2. Browse to your SillyTavern folder. Lumiverse says when a folder looks right.
    3. Click **Validate**, then **Next**. If SillyTavern has several user profiles, pick yours and click **Next**.

## <span class="lv-num">3</span> Choose what to bring

The **Select Data to Migrate** step shows what Lumiverse found. Everything is ticked to start: **Characters**, **World Books**, **Personas**, **Chat History**, **Group Chats** and **Galleries & Media**. Untick what you don't want. If you take chats, their characters come too, because the chats need them.

Click **Next**, pick your own account as the **Target user**, and click **Next** again.

## <span class="lv-num">4</span> Start it

Check the summary and click **Start Migration**. You can watch each part come in.

Characters you already brought over before are skipped, so running it again is safe.

!!! success "You're done when"
    The window says **Migration Complete** with how many things were imported, and your characters show in the **Chars** tab.

    Your AI connections and API keys don't come across this way. Set up a model in the **Connect** tab, as in [Connect an AI model](../connections/index.md).

---

## Next guide

[Find your way around](../getting-started/interface-overview.md)  
Your things are moved over. This one shows where Lumiverse keeps the parts you know from SillyTavern, and which tabs to look at first.

!!! docs "Want the details?"
    - [Importing & updating cards](../characters/importing-characters.md): bring in single character cards from SillyTavern or anywhere else.
    - [Lorebook import & export](../world-books/importing-exporting.md): lorebook files from SillyTavern.
    - [Migrating from SillyTavern](../reference/advanced-install.md#migrating-from-sillytavern): a SillyTavern on another machine (SFTP, SMB, Google Drive or Dropbox), and the command-line version.
    - [Migrating from CharacterLibrary](character-library.md): bring characters over from SillyTavern's CharacterLibrary.
