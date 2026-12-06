/* ==========================================================================
   Rebahan Byte Apps — Central Site Configuration
   Edit URLs, donation links, screenshots, and video paths in this single file.
   ========================================================================== */

window.RB_CONFIG = {
  brandName: "Rebahan Byte",
  appName: "Rebahan Byte Apps",
  githubOwner: "rebahanbyte",
  githubRepo: "rebahan-byte-apps",

  // Fallback metadata shown before or if GitHub API rate-limits
  fallback: {
    version: "0.1.1",
    stars: 0,
    downloads: 0,
    forks: 0,
    installerName: "rebahan-byte-0.1.1-x64-setup.exe",
    installerSize: "5,9 MB",
    portableName: "rebahan-byte.exe",
    portableSize: "17,6 MB",
    sha256Setup: "acc878e25eaf26a62152d464670104d67631750c4e2d37577e172253f45fcc8b",
    sha256Portable: "c285b6f4aba6e3823f640e57c920ce87861d1b2f17f7233933c9fb1b6b162f31",
    releaseDate: "2026-12-07",
  },

  // Faithful UI screen previews (1600x1000 SVG); swap with PNG screenshots if desired
  screens: [
    {
      id: "beranda",
      labelId: "Beranda",
      labelEn: "Home",
      src: "rebahan-byte-apps/assets/screens/beranda.svg",
      altId: "Tampilan Beranda Rebahan Byte Apps",
      altEn: "Rebahan Byte Apps Home screen",
      ram: "13,2 MB",
    },
    {
      id: "monitor",
      labelId: "Monitor",
      labelEn: "Monitor",
      src: "rebahan-byte-apps/assets/screens/monitor.svg",
      altId: "Tampilan Monitor Sistem Rebahan Byte Apps",
      altEn: "Rebahan Byte Apps System Monitor screen",
      ram: "14,2 MB",
    },
    {
      id: "bersih",
      labelId: "Bersih",
      labelEn: "Cleanup",
      src: "rebahan-byte-apps/assets/screens/bersih.svg",
      altId: "Tampilan Pembersihan Sistem Rebahan Byte Apps",
      altEn: "Rebahan Byte Apps System Cleanup screen",
      ram: "10,1 MB",
    },
    {
      id: "cache-browser",
      labelId: "Cache Browser",
      labelEn: "Browser Cache",
      src: "rebahan-byte-apps/assets/screens/cache-browser.svg",
      altId: "Tampilan Pembersihan Cache Browser",
      altEn: "Rebahan Byte Apps Browser Cache screen",
      ram: "10,1 MB",
    },
    {
      id: "recycle-bin",
      labelId: "Recycle Bin",
      labelEn: "Recycle Bin",
      src: "rebahan-byte-apps/assets/screens/recycle-bin.svg",
      altId: "Tampilan Recycle Bin Rebahan Byte Apps",
      altEn: "Rebahan Byte Apps Recycle Bin screen",
      ram: "9,8 MB",
    },
    {
      id: "uninstaller",
      labelId: "Uninstaller",
      labelEn: "Uninstaller",
      src: "rebahan-byte-apps/assets/screens/uninstaller.svg",
      altId: "Tampilan Uninstaller Aplikasi",
      altEn: "Rebahan Byte Apps App Uninstaller screen",
      ram: "10,1 MB",
    },
  ],

  // Video demo: set videoSrc to "rebahan-byte-apps/assets/video/demo.mp4" once ready
  video: {
    videoSrc: "",
    posterSrc: "rebahan-byte-apps/assets/video/poster.svg",
  },

  // Donation / Support config (update URL & QRIS image when ready)
  donate: {
    platformName: "Saweria / Trakteer",
    displayHandle: "saweria.co/rebahanbyte",
    primaryUrl: "https://saweria.co/rebahanbyte",
    secondaryName: "Trakteer",
    secondaryUrl: "https://trakteer.id/rebahanbyte",
    qrisImage: "rebahan-byte-apps/assets/donate/qris-placeholder.svg",
    isPlaceholder: true,
  },

  // Static fallback changelog if GitHub Releases / CHANGELOG.md is not yet published
  fallbackChangelog: [
    {
      version: "v0.1.1",
      date: "2026-12-07",
      latest: true,
      summaryId: "Logo resmi aplikasi (Desktop, Titlebar, Taskbar, dan Installer) serta pemeriksa pembaruan otomatis yang mengarah ke rebahanbyte.github.io.",
      summaryEn: "Official app logo (Desktop, Titlebar, Taskbar, and Installer) plus a lightweight update checker pointing to rebahanbyte.github.io.",
      groups: [
        {
          type: "new",
          titleId: "Baru",
          titleEn: "New",
          itemsId: [
            "Logo resmi Rebahan Byte (Tumpukan Rapi) disematkan ke file .exe, pintasan Desktop, titlebar, taskbar, sidebar, halaman Tentang, dan installer NSIS.",
            "Pemeriksa pembaruan ringan berbasis WinHTTP dengan kartu notifikasi di sidebar, tombol lewati (skip) per versi, dan catatan rilis ke rebahanbyte.github.io/#changelog.",
            "Bagian Pembaruan permanen di Pengaturan → Tentang serta opsi hidup/matikan cek otomatis di Pengaturan → Umum.",
          ],
          itemsEn: [
            "Official Rebahan Byte app logo embedded into the .exe, Desktop shortcut, titlebar, taskbar, sidebar, About page, and NSIS installer.",
            "Lightweight WinHTTP update checker with a sidebar notification card, per-version skip, and release notes linking to rebahanbyte.github.io/#changelog.",
            "Permanent Updates section in Settings → About and an auto-check toggle in Settings → General.",
          ],
        },
      ],
    },
    {
      version: "v0.1.0",
      date: "2026-12-06",
      latest: false,
      summaryId: "Rilis pertama Rebahan Byte Apps untuk perawatan PC Windows yang ringan dan sepenuhnya offline.",
      summaryEn: "First release of Rebahan Byte Apps for lightweight, fully offline Windows PC care.",
      groups: [
        {
          type: "new",
          titleId: "Baru",
          titleEn: "New",
          itemsId: [
            "Beranda ringkas untuk status kesehatan PC dan pintasan pembersihan cepat.",
            "Monitor Sistem real-time untuk CPU, RAM, dan penyimpanan dengan puncak memori 14,3 MB di Windows 11.",
            "Pembersihan file sementara Windows dan Cache Browser dengan pratinjau aman sebelum hapus.",
            "Pengelola Recycle Bin dan Uninstaller aplikasi bawaan yang cepat.",
            "Dukungan penuh bahasa Indonesia dan Inggris langsung di dalam aplikasi.",
            "Tersedia Installer Windows x64 (5,6 MB) dan versi Portable (.exe) lengkap dengan SHA256SUMS.",
          ],
          itemsEn: [
            "Compact Home overview for PC health status and quick cleanup actions.",
            "Real-time System Monitor for CPU, RAM, and storage with 14.3 MB peak memory on Windows 11.",
            "Windows temp files and Browser Cache cleanup with safe preview before deletion.",
            "Built-in Recycle Bin manager and fast App Uninstaller.",
            "Full Indonesian and English language support inside the app.",
            "Available as a Windows x64 Installer (5.6 MB) and Portable (.exe) with SHA256SUMS.",
          ],
        },
      ],
    },
  ],
};
