// FLiPT Starter Figma Plugin
// Sets up pages and sample frames using FLiPT brand tokens

const COLORS = {
  primary: "#00A69C",
  primaryHover: "#00857A",
  secondary: "#0068BA",
  dark: "#404041",
  white: "#FFFFFF",
  coral: "#FF6B6B",
  amber: "#FFB347"
};

async function loadFonts() {
  await Promise.all([
    figma.loadFontAsync({ family: "Karla", style: "Regular" }),
    figma.loadFontAsync({ family: "Karla", style: "Semibold" }).catch(() => {}),
    figma.loadFontAsync({ family: "Karla", style: "Bold" }),
    figma.loadFontAsync({ family: "Karla", style: "ExtraBold" }).catch(() => {})
  ]);
}

function ensurePage(name) {
  const existing = figma.root.children.find(p => p.type === "PAGE" && p.name === name);
  if (existing) return existing;
  const page = figma.createPage();
  page.name = name;
  return page;
}

function createSwatch(name, hex, x, y) {
  const frame = figma.createFrame();
  frame.resize(180, 120);
  frame.x = x; frame.y = y;
  frame.name = `Swatch/${name}`;
  frame.fills = [{ type: "SOLID", color: hexToRgb(hex) }];
  frame.cornerRadius = 12;

  const label = figma.createText();
  label.name = `Label/${name}`;
  label.characters = `${name}\n${hex.toUpperCase()}`;
  label.fontName = { family: "Karla", style: "Bold" };
  label.fontSize = 12;
  label.lineHeight = { value: 16, unit: "PIXELS" };
  label.fills = [{ type: "SOLID", color: hexToRgb(COLORS.white) }];
  label.x = 12; label.y = 80;

  frame.appendChild(label);
  return frame;
}

function createButtonSample(labelText, fillHex, x, y) {
  const frame = figma.createFrame();
  frame.resize(200, 48);
  frame.x = x; frame.y = y;
  frame.cornerRadius = 12;
  frame.fills = [{ type: "SOLID", color: hexToRgb(fillHex) }];

  const label = figma.createText();
  label.characters = labelText;
  label.fontName = { family: "Karla", style: "Bold" };
  label.fontSize = 16;
  label.fills = [{ type: "SOLID", color: hexToRgb(COLORS.white) }];

  frame.appendChild(label);
  // center label
  label.x = (frame.width - label.width) / 2;
  label.y = (frame.height - label.height) / 2;
  return frame;
}

function hexToRgb(hex) {
  const a = hex.replace('#','');
  const bigint = parseInt(a, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r: r/255, g: g/255, b: b/255 };
}

async function createBrandPage() {
  await loadFonts();
  const page = ensurePage("Brand");
  figma.currentPage = page;
  page.selection = [];

  // Title
  const title = figma.createText();
  title.characters = "FLiPT Brand Kit";
  title.fontName = { family: "Karla", style: "ExtraBold" };
  title.fontSize = 48;
  title.x = 40; title.y = 40;
  page.appendChild(title);

  // Palette
  const palette = figma.createFrame();
  palette.name = "Palette";
  palette.layoutMode = "HORIZONTAL";
  palette.itemSpacing = 16;
  palette.paddingLeft = palette.paddingRight = palette.paddingTop = palette.paddingBottom = 16;
  palette.counterAxisSizingMode = "AUTO";
  palette.primaryAxisSizingMode = "AUTO";
  palette.cornerRadius = 12;
  palette.fills = [{ type: "SOLID", color: hexToRgb("#F8FAFC") }];
  palette.strokes = [{ type: "SOLID", color: hexToRgb("#E2E8F0") }];
  palette.strokeWeight = 1;
  palette.x = 40; palette.y = 120;

  const swatches = [
    ["Primary", COLORS.primary],
    ["Primary Hover", COLORS.primaryHover],
    ["Secondary", COLORS.secondary],
    ["Coral", COLORS.coral],
    ["Amber", COLORS.amber],
    ["Dark", COLORS.dark]
  ];
  for (const [name, hex] of swatches) {
    const sw = createSwatch(name, hex, 0, 0);
    palette.appendChild(sw);
  }
  page.appendChild(palette);

  // Buttons sample
  const buttons = figma.createFrame();
  buttons.name = "Buttons";
  buttons.layoutMode = "VERTICAL";
  buttons.itemSpacing = 12;
  buttons.paddingLeft = buttons.paddingRight = buttons.paddingTop = buttons.paddingBottom = 16;
  buttons.counterAxisSizingMode = "AUTO";
  buttons.primaryAxisSizingMode = "AUTO";
  buttons.cornerRadius = 12;
  buttons.fills = [{ type: "SOLID", color: hexToRgb("#F8FAFC") }];
  buttons.strokes = [{ type: "SOLID", color: hexToRgb("#E2E8F0") }];
  buttons.strokeWeight = 1;
  buttons.x = 40; buttons.y = 360;

  const b1 = createButtonSample("Primary", COLORS.primary, 0, 0);
  const b2 = createButtonSample("Secondary", COLORS.secondary, 0, 0);
  const b3 = createButtonSample("Accent (Primary)", COLORS.primary, 0, 0);
  buttons.appendChild(b1);
  buttons.appendChild(b2);
  buttons.appendChild(b3);
  page.appendChild(buttons);
}

async function createComponentsPage() {
  const page = ensurePage("Components");
  // Placeholder; designers can map Tokens to components here
  figma.currentPage = page;
}

async function createSamplesPage() {
  await loadFonts();
  const page = ensurePage("Samples");
  figma.currentPage = page;

  const hero = figma.createFrame();
  hero.name = "Hero Card";
  hero.resize(1200, 360);
  hero.cornerRadius = 16;
  hero.fills = [
    {
      type: "GRADIENT_LINEAR",
      gradientTransform: [
        [0.707, 0.707, 0],
        [-0.707, 0.707, 0]
      ],
      gradientStops: [
        { position: 0, color: { ...hexToRgb(COLORS.primary), a: 1 } },
        { position: 1, color: { ...hexToRgb(COLORS.secondary), a: 1 } }
      ]
    }
  ];

  const heroText = figma.createText();
  heroText.characters = "Unnecessarily. Dramatic. Disc Golf.";
  heroText.fontName = { family: "Karla", style: "ExtraBold" };
  heroText.fontSize = 48;
  heroText.fills = [{ type: "SOLID", color: hexToRgb(COLORS.white) }];
  heroText.x = 32; heroText.y = 32;
  hero.appendChild(heroText);
  page.appendChild(hero);
}

async function run() {
  await createBrandPage();
  await createComponentsPage();
  await createSamplesPage();
  figma.notify("FLiPT Starter: Pages and samples created");
  figma.closePlugin();
}

run();

