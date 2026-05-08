// SVG canvas dimensions
export const SVG_W = 5792.584497508294;
export const SVG_H = 2820.622526690827;

// Viewbox regions for each section
export const REGIONS = {
  overview: { x: 0,    y: 0,    w: SVG_W, h: SVG_H },
  build:    { x: 0,    y: 790,  w: 1280,  h: 1110 },
  sim:      { x: 1430, y: 890,  w: 2360,  h: 700  },
  viz:      { x: 2060, y: 1520, w: 2780,  h: 1430 },
  results:  { x: 4820, y: 980,  w: 980,   h: 590  },
};

// Clickable hit areas drawn over the SVG (in SVG coordinate space)
export const SECTIONS = [
  {
    id: 'build',
    x: 0,
    y: 790,
    w: 1280,
    h: 1110,
    color: '#2f9e44',
    label: '① Build',
    description:
      'Github/Local · Model Converter/Translator · Builder · Blade · Hub · Pitch System · Main Bearing/Drive Train/GBX · OpenFAST Compatibility Validator · BLADED · HACW2 · Flex5 · External Model GUI',
  },
  {
    id: 'sim',
    x: 1430,
    y: 890,
    w: 2360,
    h: 700,
    color: '#e03131',
    label: '② Simulate & Post-Process',
    description:
      'Turbine Model (Config 1) · Parametric Studies GUI · Simulate Local Serial/Parallel · Cloud Serial/Parallel · Post-Process · Extreme & Fatigue Loads · Sensor Ranking · Power Curve · Surrogate Loads · Modal Analysis · Mode Identification · Margins to 1P/3P/6P',
  },
  {
    id: 'viz',
    x: 2060,
    y: 1520,
    w: 2780,
    h: 1430,
    color: '#1971c2',
    label: '② Inputs / Config Visualization',
    description:
      'Inputs/Config Visualization & Comparison GUI · Blade Geometry · Blade Sectional Properties · Controller · Tower Geometry & Properties · Compare Loads · Combine Loads · Parametric Comparison · Turbine Model Config 2 · Config n',
  },
  {
    id: 'results',
    x: 4820,
    y: 980,
    w: 980,
    h: 590,
    color: '#1971c2',
    label: '③ Results',
    description:
      'Results Visualization GUI · One-click Auto-Documentation · Time Series Plotter · Statistics Plotter · Power Curve Plotter · DLC-wise Loads Plotter · Bode Plotter · Maintenance Wind Speeds · Tower/Foundation/Main/Blade/Interpretation Load Documents · Campbell Plotter · Standstill Stability',
  },
];
