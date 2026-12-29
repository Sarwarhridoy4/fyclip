export const siteConfig = {
  name: "FyClip",
  // Tagline from the app repository README.
  description:
    "A desktop clipboard manager for text, images, HTML, and files, built with Go and Fyne.",
  url: "https://fyclip.vercel.app",
  ogImage: "https://fyclip.vercel.app/og-image.png",
  links: {
    github: "https://github.com/Sarwarhridoy4/FyClip__Advanced-Clipboard-Manager",
    discord: "#",
    twitter: "#",
  },
}

/*
 * Everything below is taken from the FyClip app repository README
 * (Features / Feature Overview / Performance / Security / Configuration).
 * No marketing claims beyond what the app documents.
 */
export const features = [
  {
    category: "Capture",
    items: [
      {
        title: "Clipboard history",
        description:
          "Text, images, HTML and files are tracked automatically and saved across sessions.",
        icon: "history",
      },
      {
        title: "Automatic categories",
        description:
          "Content is categorised at capture — Links, Code, Contacts, Images, Files, Text — and shown in each row.",
        icon: "tags",
      },
      {
        title: "Image thumbnails",
        description:
          "150×150px thumbnails are generated in the background at capture/load and shown in list rows.",
        icon: "image",
      },
      {
        title: "Rich-text preview",
        description:
          "Select an item to preview its full content with “Render rich text”; JSON is pretty-printed automatically.",
        icon: "file-text",
      },
    ],
  },
  {
    category: "Search",
    items: [
      {
        title: "Debounced search",
        description:
          "Type in the search bar (Ctrl+F) to filter history; matching is debounced and the result count updates live.",
        icon: "search",
      },
      {
        title: "Search modes (Aa)",
        description:
          "Case-insensitive substring by default, with case-sensitive, regex and fuzzy modes in the Aa popover. Invalid regexes show an inline error.",
        icon: "case-sensitive",
      },
      {
        title: "Date sort & filter",
        description:
          "Sort history by calendar date, or filter with start and end dates in YYYY-MM-DD format.",
        icon: "calendar",
      },
      {
        title: "Recency & frequency",
        description:
          "Each row shows when it was copied and how many times (×N copies), so recent, frequent clips stand out.",
        icon: "clock",
      },
    ],
  },
  {
    category: "Organize",
    items: [
      {
        title: "Pinning",
        description:
          "Pin an item to keep it at the top of your history, whatever else you copy afterwards.",
        icon: "pin",
      },
      {
        title: "Pinned-only view",
        description:
          "One toggle in the toolbar filters the list down to pinned items only.",
        icon: "pin-off",
      },
      {
        title: "Snippets",
        description:
          "Reusable text templates with an editor, optional abbreviation trigger and category — plus variables like {{date}} and {{clipboard}}.",
        icon: "notebook",
      },
      {
        title: "History limit",
        description:
          "Unpinned history retention defaults to 1,000 items (Settings presets: 100 / 500 / 1000), applied at startup and live.",
        icon: "layers",
      },
    ],
  },
  {
    category: "Actions",
    items: [
      {
        title: "Copy & hide",
        description:
          "Enter or Ctrl+C copies the selected item; Ctrl+Enter copies it and hides the window.",
        icon: "copy",
      },
      {
        title: "Bulk operations",
        description:
          "Selection mode lets you select all, clear, and batch pin, unpin or delete items.",
        icon: "bulk-check",
      },
      {
        title: "Undo",
        description:
          "Deleted or cleared items can be restored from the status bar — within 30 seconds.",
        icon: "undo",
      },
      {
        title: "Export",
        description:
          "Export the selected item's text or image straight from the app.",
        icon: "export",
      },
    ],
  },
  {
    category: "Security",
    items: [
      {
        title: "Encrypted history",
        description:
          "Clipboard history is encrypted at rest with AES-256-GCM, stored locally in ~/.fyclip (gzip-compressed before encryption).",
        icon: "lock",
      },
      {
        title: "PBKDF2 key derivation",
        description:
          "Storage and backup keys are derived with PBKDF2 at 100,000 iterations.",
        icon: "key",
      },
      {
        title: "Password-protected backups",
        description:
          "Create encrypted backups of your history with per-backup salting, and restore them when needed.",
        icon: "hard-drive",
      },
      {
        title: "Verified updates",
        description:
          "Update downloads are verified with SHA-256 digests before anything is installed.",
        icon: "shield",
      },
    ],
  },
  {
    category: "System",
    items: [
      {
        title: "Quick Panel",
        description:
          "Ctrl+Shift+V from any application, F1 while FyClip is focused, or Quick Paste from the tray.",
        icon: "command",
      },
      {
        title: "Pause capture",
        description:
          "Pause monitoring for a configurable duration (default 5 minutes); the status bar shows the remaining pause time.",
        icon: "pause",
      },
      {
        title: "Autostart & tray-only mode",
        description:
          "Start minimized or tray-only, with tray actions, recent items, and remembered window size and split.",
        icon: "tray",
      },
      {
        title: "Settings & themes",
        description:
          "Light, Dark and System themes plus monitoring interval, pause duration, notifications and history limit — all saved to config.json and applied live.",
        icon: "settings",
      },
    ],
  },
]

export const faqs = [
  {
    question: "How do I install FyClip on Linux?",
    answer:
      "Download a Linux package from GitHub Releases. For the Debian package: sudo dpkg -i fyclip_<version>_<arch>.deb. For the AppImage: chmod +x fyclip_<version>_<arch>.AppImage, then run it. On Linux you also need xclip (X11) or wl-clipboard (Wayland) installed.",
  },
  {
    question: "How do I install FyClip on Windows or macOS?",
    answer:
      "Download the Windows installer or macOS package from the GitHub releases page and run it. To build macOS yourself, use fyne package --os darwin --release (see “Building from Source” in the app repository).",
  },
  {
    question: "Is FyClip free?",
    answer:
      "Yes. FyClip is free and open-source under the MIT Licence, and its source code is on GitHub.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "Linux, Windows and macOS — it is a desktop app written in Go with Fyne. One caveat from the README: the global Ctrl+Shift+V Quick Panel hotkey may be unavailable on pure-Wayland sessions; F1 inside FyClip and the tray Quick Paste still work there.",
  },
  {
    question: "Is my clipboard data secure?",
    answer:
      "Your history is stored locally (typically ~/.fyclip, or %USERPROFILE%\\.fyclip on Windows) and encrypted at rest with AES-256-GCM. Storage and backup keys use PBKDF2 with 100,000 iterations, and backups can be password-protected. Clipboard size limits and path validation guard the write paths.",
  },
  {
    question: "Does FyClip sync across devices?",
    answer:
      "No — there is no account or sync. History lives encrypted on each device. You can create a password-protected encrypted backup in FyClip and restore it on another machine.",
  },
  {
    question: "How does FyClip stay lightweight?",
    answer:
      "Monitoring is event-driven where the platform supports it (Wayland wl-paste --watch, X11 XFixes, Windows WM_CLIPBOARDUPDATE, macOS pasteboard changeCount) with adaptive polling as a fallback. Saves are debounced (5s by default), duplicate detection uses hash maps, and image thumbnails are generated in the background so they never block capture or startup.",
  },
  {
    question: "How do I update FyClip?",
    answer:
      "Use Help → Check for Updates in the app, or run fyclip --check-update / fyclip --update. Updates come from GitHub releases and downloads are verified with SHA-256 digests. You can also pick the version and platform manually on the Download section above.",
  },
  {
    question: "Can I contribute to FyClip?",
    answer:
      "Yes — issues and pull requests are welcome on GitHub (FyClip__Advanced-Clipboard-Manager). Building from source needs Go 1.26.1 and Fyne v2.8.5: clone the repo, go mod download, then make build. On Linux, install xclip (X11) or wl-clipboard (Wayland) first.",
  },
]

/*
 * Fallback catalogue used only if the GitHub Releases API is unreachable.
 * Package names follow the patterns documented in the app README
 * (fyclip_<version>_<arch>.deb / .AppImage / .tar.gz). No sizes are
 * claimed here — they are fetched live from the latest release.
 */
export const downloads = [
  {
    platform: "Linux",
    icon: "linux",
    versions: [
      {
        name: "Debian package",
        file: "fyclip_<version>_<arch>.deb",
        size: "",
      },
      {
        name: "AppImage",
        file: "fyclip_<version>_<arch>.AppImage",
        size: "",
      },
      {
        name: "Tarball",
        file: "fyclip_<version>_<arch>.tar.gz",
        size: "",
      },
    ],
  },
  {
    platform: "Windows",
    icon: "windows",
    versions: [
      {
        name: "Windows installer",
        file: "fyclip_<version>_windows_x64_setup.exe",
        size: "",
      },
    ],
  },
  {
    platform: "macOS",
    icon: "apple",
    versions: [
      {
        name: "macOS package",
        file: "See GitHub releases",
        size: "",
      },
    ],
  },
]
