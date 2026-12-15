<!-- cinematic-vfx-2026:begin -->
<p align="center"><img src="./readme-vfx/cinematic-2026.svg" width="100%" alt="Project-specific animated artwork" /></p>

<div align="center">

*One name. A thousand petals. An entire universe.*

**Divyabharathi · திவ்யபாரதி**

</div>

## The visual story

> From a flower of multilingual typography to a luminous burst of text: a procedural artwork built in the browser.

**Bloom** ⟶ **Collapse** ⟶ **Supernova**

See the original documentation below for the actual animation controls and source files.

<!-- cinematic-vfx-2026:end -->

<div align="center">
  <img src="./rose-nova.svg" width="100%" alt="Rose Namee — animated cosmic rose and Divyabharathi title" />

  <h1>🌹 ROSE-NAMEE | ROSE NOVA</h1>
  <p><em>One name. A thousand petals. An entire universe.</em></p>
  <h3>Divyabharathi · திவ்யபாரதி</h3>

  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-663399?style=for-the-badge&logo=css&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img alt="Canvas 2D" src="https://img.shields.io/badge/Canvas-2D-ff477e?style=for-the-badge" />
  <br />
  <a href="https://github.com/divyabharathi2006/Rose-Namee"><img alt="Repository" src="https://img.shields.io/badge/Explore-Source_Code-211625?style=for-the-badge&logo=github&logoColor=white" /></a>
  <a href="https://github.com/divyabharathi2006/Rose-Namee/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/divyabharathi2006/Rose-Namee?style=for-the-badge&color=ff6b9d" /></a>
  <a href="https://github.com/divyabharathi2006/Rose-Namee/network/members"><img alt="Forks" src="https://img.shields.io/github/forks/divyabharathi2006/Rose-Namee?style=for-the-badge&color=9d79e7" /></a>
  <br /><br />
  <a href="https://divyabharathi2006.github.io/Rose-Namee/"><img alt="Launch Website" src="https://img.shields.io/badge/Launch-Live_Experience-ff477e?style=for-the-badge&logo=googlechrome&logoColor=white" /></a>
  <br /><br />
  <a href="https://divyabharathi2006.github.io/Rose-Namee/">Launch Website</a> · <a href="#-the-cinematic-sequence">Cinematic sequence</a> · <a href="#-inside-the-engine">Engine</a> · <a href="#-controls">Controls</a>
</div>

---

## ✦ The concept

**Rose-Namee** is a browser-based generative art experience that transforms the name **Divyabharathi** into a living flower, using thousands of animated text particles, mathematical geometry and a cosmic particle finale. It is generated in real time rather than played as a prerecorded video.

An integrated source-code panel streams the actual JavaScript source with syntax highlighting and identifies the active animation function. The project combines creative coding, typography and cinematic motion in a single interactive page.

<div align="center">

| Text particles | Catalog entries (UI) | Flower modes | Finale fragments |
| :---: | :---: | :---: | :---: |
| **22,186** | **630** | **7** | **4,700** |

</div>

## 🎬 The cinematic sequence

| Act | Scene | Visual effect |
| :---: | --- | --- |
| I | **Gather** | Name particles assemble into the initial flower form. |
| II | **Blossom** | Petals unfold through mathematical interpolation. |
| III | **Orbit** | Rotation, depth and zoom reveal the typographic structure. |
| IV | **Collapse** | The flower contracts into a luminous core. |
| V | **Big Bang** | Expanding rings, glowing fragments and particle trails fill the scene. |
| VI | **Name reveal** | Fragments converge into the glowing word **Divyabharathi**. |

The animation repeats automatically. The 24-second internal timeline plays at 0.75× speed, giving a nominal 32-second loop when uninterrupted.

```mermaid
flowchart LR
    A[Name catalog] --> B[Gather]
    B --> C[Blossom]
    C --> D[Orbit]
    D --> E[Collapse]
    E --> F[Big Bang]
    F --> G[Name reveal]
    G --> B
    classDef rose fill:#541c38,stroke:#ff82ae,color:#fff0f5
    classDef nova fill:#31204d,stroke:#c4a2ff,color:#fff0f5
    class B,C,D,E rose
    class F,G nova
```

## 🌷 The flower collection

| Mode | Visual identity |
| --- | --- |
| 🌹 **Rose** | Layered pink and crimson petals |
| 🪷 **Lotus** | Soft pink, multi-ring geometry |
| 🌼 **Jasmine** | Ivory petals with lavender shading |
| 🌻 **Sunflower** | Golden radial petals |
| 🌼 **Daisy** | White petals and a central disk |
| 🌷 **Tulip** | Warm coral and red cup-shaped petals |
| 🪻 **Lily** | Violet petals and curved geometry |

Select a flower from the dropdown to restart the experience with its own geometry and color palette.

## 🌐 One name, many scripts

| Script / language | Name |
| --- | --- |
| English | Divyabharathi |
| Tamil | திவ்யபாரதி |
| Hindi | दिव्यभारती |
| Bangla | দিব্যভারতী |
| Chinese | 迪维亚巴拉蒂 |
| Arabic | ديفيا بهاراتي |
| Greek | Ντίβια Μπάρατι |

**International Morse code**

```text
-.. .. ...- -.-- .- -... .... .- .-. .- - .... ..
```

The built-in catalog uses approximate transliterations or the original spelling where appropriate. It is not a translation service or a complete inventory of every language, and repeated spellings are deduplicated for rendering. Morse code is a separate encoding, not a spoken language.

## ⚙ Inside the engine

| Component | Implementation |
| --- | --- |
| Graphics | HTML Canvas 2D with projected 3D-style coordinates |
| Flower geometry | Procedural petal, stem and leaf sampling |
| Text rendering | Cached offscreen text sprites with palette variations |
| Depth | Layered drawing and rotation transforms |
| Finale | Radial gradients, expanding rings, fragments and text-mask sampling |
| Animation | `requestAnimationFrame`, easing and a timed scene controller |
| Code panel | Actual function source, syntax highlighting, line numbers and active-function label |
| Layout | Responsive CSS and viewport-aware canvas sizing |

No framework, backend, database or npm installation is required to launch the project. Font availability and device performance can affect appearance and frame rate.

## 🎮 Controls

| Action | Control |
| --- | --- |
| Change flower | Flower dropdown |
| Pause / resume | Pause button |
| Pause / resume | Click or tap the canvas |
| Pause / resume | Spacebar when not interacting with an input |
| Read the source | Pause and scroll through the code panel |

The panel streams the source in order; it is not a line-by-line JavaScript debugger.

## 🚀 Launch the experience

[**🌹 Launch the live website**](https://divyabharathi2006.github.io/Rose-Namee/)

### Option 1 — Open locally

```bash
git clone https://github.com/divyabharathi2006/Rose-Namee.git
cd Rose-Namee
```

Open `index.html` in Chrome, Edge, Firefox or another modern browser. On Windows, you can use:

```powershell
start index.html
```

### Option 2 — Run a local server

If Python is installed:

```bash
python -m http.server 8000
```

Open **http://localhost:8000** in your browser. VS Code Live Server is another option.

### Option 3 — Publish with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose `main` and `/ (root)`, then save.
4. After deployment completes, open the site URL shown by GitHub Pages.

Expected project URL after successful deployment: `https://divyabharathi2006.github.io/Rose-Namee/`.

## 📂 Project structure

```text
Rose-Namee/
├── index.html          # Canvas, flower selector and playback controls
├── style.css           # Cinematic layout, typography and responsive styling
├── garden.js           # Catalog, geometry, animation and code viewer
├── README.md           # Project documentation
└── rose-nova.svg   # Animated README artwork (documentation only)
```

## 🧪 Explore and customize

<details>
<summary><b>Change the displayed name</b></summary>
<br />
Update the headings and accessibility labels in <code>index.html</code>, the name constant and catalog renderings in <code>garden.js</code>, and the related accessibility labels and documentation. The Morse encoder and finale text mask derive from the name constant. Update the alphabet mapping if the new name requires characters outside A–Z.
</details>

<details>
<summary><b>Change the speed, colors or particle count</b></summary>
<br />
Adjust <code>playbackRate</code>, the flower palettes and the particle-generation loops in <code>garden.js</code>. Changing the total duration may also require adjusting scene timing and the finale trigger. Test on both desktop and mobile before increasing particle density.
</details>

## ✨ Future possibilities

- Custom name input and script selection
- Reduced-motion and low-particle performance modes
- Additional flower shapes and color themes
- Exportable animation and optional soundtrack

These are potential enhancements, not existing features.

## 🤝 Contribute

Ideas for improved typography, new flower geometries, accessibility and rendering performance are welcome. Open an [issue](https://github.com/divyabharathi2006/Rose-Namee/issues) or submit a pull request. Check with the repository owner before redistributing the project; no license was visible in the original repository listing.

---

<div align="center">
  <h3>✦ Created with code. Designed to bloom. ✦</h3>
  <p>Repository by <a href="https://github.com/divyabharathi2006">@divyabharathi2006</a></p>
  <p><em>From a single name to a universe of light.</em></p>
  <a href="https://github.com/divyabharathi2006/Rose-Namee/stargazers">⭐ Star the project</a>
</div>
