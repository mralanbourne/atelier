<h1 align="center">
  <a href="https://atelier.foo.ng/"><img src="site/assets/guide/Atelier.svg" width="100%" alt="Atelier — Your desktop, every session."></a>
</h1>

<p align="center">Bring your apps, files and settings to a Windows desktop inside GeForce NOW.</p>

<p align="center">
  <a href="https://updates.ruka.pw/mralanbourne/atelier/releases/latest/download/Atelier.exe"><strong>↓ Download Atelier.exe</strong></a>
  &nbsp; · &nbsp; <a href="https://atelier.foo.ng/#guide"><strong>▶ Watch the guide</strong></a>
  &nbsp; · &nbsp; <a href="https://atelier.foo.ng/#apps"><strong>Try the desktop</strong></a>
  &nbsp; · &nbsp; <a href="https://discord.gg/Tj7XdGaysG"><strong>Discord</strong></a>
</p>

<a href="https://atelier.foo.ng/#layout-guide"><img src="site/assets/guide/Start.webp" width="100%" alt="Atelier with the Pacific wallpaper, Start menu open and floating dock below"></a>

## Your first session

1. **Check your membership.** Atelier supports Performance and Ultimate plans sold directly by NVIDIA. Free accounts and Alliance providers are unsupported. [Check your provider ↗](https://nvidia.custhelp.com/app/answers/detail/a_id/5023/)
2. **Choose storage.** To keep installed games between sessions, use [Persistent Cloud Storage](https://www.nvidia.com/en-us/account/gfn/manage-storage/). Single-session storage clears when you leave.
3. **Follow the [installation video](https://atelier.foo.ng/#guide).** On first launch, Desktop setup walks you through your theme, layout and apps. You can reopen it anytime.

## Choose your apps

Pick one from each row. Your dock or taskbar and Start menu follow your choices. Atelier checks for browser updates during setup and at startup.

| | Option 1 | Option 2 | Option 3 |
| :--- | :--- | :--- | :--- |
| **Browser** | <img src="site/assets/icons/zen.webp" width="24" align="middle" alt=""> Zen Browser | <img src="site/assets/icons/waterfox.png" width="24" align="middle" alt=""> Waterfox | <img src="site/assets/icons/chrome.png" width="24" align="middle" alt=""> Google Chrome Stable |
| **File manager** | <img src="site/assets/icons/EdenExplorer.webp" width="24" align="middle" alt=""> Pacific Explorer | <img src="site/assets/icons/explorer.png" width="24" align="middle" alt=""> Explorer++ | <img src="site/assets/icons/rusty.png" width="24" align="middle" alt=""> RustyFiles |
| **Task manager** | <img src="site/assets/icons/Argus.webp" width="24" align="middle" alt=""> Argus | <img src="site/assets/icons/informer.png" width="24" align="middle" alt=""> System Informer | |

[Preview your combination](https://atelier.foo.ng/#apps) and explore the rest of the library, including Steam, Heroic, CloudStore, 7-Zip and Notepad++.

## Make it yours

<p align="center">
  <a href="https://atelier.foo.ng/#desktop"><img width="24%" src="site/assets/themes/Compact.webp" alt="Pacific"></a>
  <a href="https://atelier.foo.ng/#desktop"><img width="24%" src="site/assets/themes/Titanium.webp" alt="Titanium"></a>
  <a href="https://atelier.foo.ng/#desktop"><img width="24%" src="site/assets/themes/Frost.webp" alt="Frost"></a>
  <a href="https://atelier.foo.ng/#desktop"><img width="24%" src="site/assets/themes/Graphite.webp" alt="Graphite"></a>
</p>
<p align="center">Pacific &nbsp; · &nbsp; Titanium &nbsp; · &nbsp; Frost &nbsp; · &nbsp; Graphite</p>

Press <kbd>Alt</kbd> + <kbd>Space</kbd> and select the **gear beside the power button**. [See the highlighted controls ↗](https://atelier.foo.ng/#layout-guide)

| [Desktop setup](site/assets/guide/Settings.webp) | [Animated wallpaper](site/assets/guide/Motion.webp) |
| :--- | :--- |
| [![Start settings showing Desktop setup](site/assets/guide/Settings.webp)](site/assets/guide/Settings.webp) | [![Wallpaper effects in Start](site/assets/guide/Motion.webp)](site/assets/guide/Motion.webp) |
| Choose a floating dock, a centered or left-aligned taskbar, or neither. Set auto-hide, the top bar and your Start layout. | Choose Reflex, Aurora or Schwebe. Select Still to turn off wallpaper motion. |

## Around the desktop

| Open Start | Open your file manager | Switch windows | Show desktop |
| :---: | :---: | :---: | :---: |
| <kbd>Alt</kbd> + <kbd>Space</kbd> | <kbd>Alt</kbd> + <kbd>E</kbd> | <kbd>Ctrl</kbd> + <kbd>Tab</kbd> | <kbd>Alt</kbd> + <kbd>D</kbd> |

<details>
<summary><strong>How do I select a file or folder?</strong></summary>

Check the path in your chosen file manager. If the Windows **Restrictions** message appears, click **OK** to continue to the picker. Enter the full path at the bottom, then select **Open** or **OK**.

- For a file, use a path like `I:\Apps\MyApp\MyApp.exe`.
- For a folder, use `I:\Apps\MyApp`.

Replace the examples with the location of your own files. [Open the file guide ↗](https://atelier.foo.ng/#file-picker)

</details>

<details>
<summary><strong>How do I change resolution or arrange windows?</strong></summary>

Choose the resolution and aspect ratio in the GeForce NOW client. If the previous format persists after reconnecting, save your work and start a new session with the desired settings.

Drag a window to an edge or corner to snap it. For thirds or to restore its previous size, right-click the running app on the bar and choose **Snap**.

</details>

<details>
<summary><strong>How do I end a session?</strong></summary>

Save your work, open **Start**, choose **End session** and confirm within four seconds.

</details>

<details>
<summary><strong>What does Atelier share for diagnostics and live counts?</strong></summary>

Diagnostic sharing is on by default. Automatic summaries sent to mclo.gs contain the build version and warning and error counts. **Opening Log with sharing enabled uploads a redacted session log.** Anyone with the link can read it. Review it before sharing the link.

With live counting enabled, the taskbar sends a timestamp, a random per-session ID, the build version, setup duration, a memory sample and warning and error flags to a Cloudflare Worker. It reports at startup, after the memory sample and then every five minutes. Cloudflare can see the connection IP address. The count excludes account names, file paths and game titles. A session stays active for seven minutes after its last signal. Minute totals are kept for 30 days.

Right-click **Log** on the Atelier taskbar to turn live counting off for this and future sessions. This leaves diagnostic sharing unchanged.

</details>

---

<p align="center">
  <a href="https://discord.gg/Tj7XdGaysG"><strong>Get help or suggest a feature on Discord</strong></a>
  &nbsp; · &nbsp; <a href="https://github.com/mralanbourne/atelier/releases">Release notes</a>
  &nbsp; · &nbsp; <a href="https://atelier.foo.ng/">atelier.foo.ng</a>
</p>
<p align="center"><sub>Atelier is an independent community project. NVIDIA does not develop, endorse or support it.</sub></p>
