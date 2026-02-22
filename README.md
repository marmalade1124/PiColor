# 🎨 PiColor

![Build Status](https://img.shields.io/badge/build-passing-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue) ![Version](https://img.shields.io/badge/version-1.0.0-orange)

An elegant, mathematically precise 3-color palette generator designed for both web and native desktop environments.

## 📖 Overview

**PiColor** solves the blank canvas problem for designers and developers by instantly generating visually harmonious color palettes based on mathematical rules. Instead of guessing secondary themes, you can select one focal color and let our algorithms calculate the rest.

Targeted towards UI/UX designers, frontend engineers, and digital artists, PiColor provides a seamless workflow from color picking to accessibility verification.

### ✨ Key Features

- **Mathematical Color Harmonies:** Generate colors using the Golden Angle (137.5° hue shift), Analogous, Triadic, Split Complementary, and Monochromatic rules.
- **Image Color Extraction:** Drag and drop any image onto the application to instantly extract its dominant focal color and generate a matching palette.
- **Vision Simulator:** Check how your entire dashboard and color palette look to users with Protanopia, Deuteranopia, Tritanopia, or Achromatopsia using real-time SVG math filters.
- **WCAG Accessibility Checker:** Instantly validates text contrast ratios on your generated colors for a more inclusive workflow.
- **Save & History Loop:** Temporarily stores your latest iterations and lets you "favorite" palettes into local storage for quick access.
- **Interactive UI Mockups:** Preview your active color scheme injected directly into a mock SaaS dashboard modal.
- **Native Desktop App:** Packaged as a blisteringly fast Rust-based standalone desktop widget.

---

## 💻 Tech Stack

- **Framework:** React 18 / Vite
- **Language:** TypeScript
- **Desktop Bundler:** Tauri / Rust
- **Styling:** Tailwind CSS / Shadcn UI
- **Animations:** Framer Motion
- **Core Libraries:** `colord` (color processing), `colorthief` (image extraction), `@uiw/react-color-wheel` (visual UI)

---

## 🚀 Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Git](https://git-scm.com/)
- [Rust & Cargo](https://rustup.rs/) (Only required for building the Desktop App)
- Microsoft Visual Studio C++ Build Tools (Windows only)

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/marmalade1124/PiColor.git
   cd PiColor/palette-maker
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the Web Application (Development)**

   ```bash
   npm run dev
   ```

4. **Run the Native Desktop Application**

   ```bash
   npm run tauri dev
   ```

5. **Build for Production**

   ```bash
   # Web Only
   npm run build

   # Desktop App Wrapper (.exe / .msi)
   npm run tauri build
   ```

---

## 🎯 Usage

1. Open the application (Browser or Desktop).
2. Use the **Live Color Wheel** or enter a precise **Hex code** to set your primary base tone.
3. Select an **Algorithm** from the dropdown (e.g., _Golden Angle_ or _Triadic_).
4. Watch the palette dynamically adapt, complete with WCAG contrast ratios.
5. Click **Preview Mock UI Dashboard** to view the theme applied contextually to buttons, sidebars, and containers.
6. Drag and drop any `.jpg` or `.png` directly onto the application window to pull colors from inspiration photos.
7. Click the **Copy to Clipboard** icons on any generated color to steal the Hex codes for your project.

---

## 📁 Project Structure

```text
PiColor/
└── palette-maker/
    ├── src/
    │   ├── components/       # Reusable UI fragments (MockUI, ColorPicker, Display)
    │   ├── components/ui/    # Shadcn atomic components (Buttons, Dialogs, Selects)
    │   ├── hooks/            # Custom React hooks (usePaletteStorage)
    │   ├── lib/              # Utility configurations (Tailwind merge)
    │   ├── utils/            # Core math and color logic (colord processing)
    │   ├── App.tsx           # Main Application Layout and States
    │   └── index.css         # Global Styles and Tailwind imports
    ├── src-tauri/            # Rust Backend & OS window configurations
    ├── public/               # Static assets
    ├── package.json          # Node dependencies and scripts
    └── vite.config.ts        # Vite bundling configuration
```

---

## 🛠️ Configuration

PiColor relies on Vite's default environment loading. For local Tauri desktop testing, the `vite.config.ts` has been tightly bound to `server.port: 1420` to prevent Webview conflicts. Ensure port `1420` is explicitly available when running dev servers.

---

## 🤝 Contributing

Contributions are always welcome! If you have suggestions to improve the color algorithms or UI, please follow these steps:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the **MIT License**. Feel free to use and modify the code as you wish.

---

## 🎓 Author

**Raziel Renz C. Salamat**
_4th Year Computer Engineering_
_UM Tagum College, Philippines_
