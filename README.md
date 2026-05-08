# OpenFAST Workflow Navigator

An interactive React app for exploring the OpenFAST wind turbine simulation workflow diagram.

## Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production
```bash
npm run build
```

---

## Interactions

| Action | Result |
|---|---|
| **Click a highlighted section** | Zooms smoothly into that pipeline stage |
| **← Back to Overview** button | Returns to full diagram view |
| **Scroll wheel** | Zoom in/out centred on cursor |
| **Click + Drag** | Pan around the diagram |
| **`+` / `−` buttons** | Zoom in/out |
| **`⊡` button** | Reset to current section view |
| **`Escape` key** | Return to full overview |
| **Hover over section** | Highlights the section + shows tooltip |

## Sections

1. **① Build** — Github/Local, Model Converter/Translator, Builder, Blade, Hub, Pitch System, Validator, BLADED, HACW2, Flex5, External Model GUI
2. **② Simulate & Post-Process** — Turbine Model (Config 1), Parametric Studies, Simulate (Serial/Parallel/Cloud), Post-Process, Modal Analysis, Extreme/Fatigue Loads
3. **② Inputs / Config Visualization** — Visualization & Comparison GUI, Config 2, Config n, Compare/Combine Loads, Parametric Comparison
4. **③ Results** — Results Visualization GUI, Auto-Documentation, Plotters, Load Documents, Campbell Plotter, Standstill Stability

## Tech Stack

- React 18
- Vite 5
- Vanilla CSS (no UI library)
