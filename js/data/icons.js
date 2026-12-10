const OPENMOJI_72 = "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/72x72/";
export const APP_ICON_PNG_URL = "https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@17.0.0/color/618x618/1F5FA.png";

export const ICON_HEX = Object.freeze({
  guideMap: "1F5FA",
  money: "1F4B0",
  video: "1F3AC",
  boost: "26A1",
  weed: "1F33F",
  shroom: "1F344",
  meth: "1F48E",
  cocaine: "1F3ED",
  mixingHub: "1F4E6",
  empire: "1F451",
  pot: "1F331",
  sprinkler: "1F4A7",
  drying: "1F343",
  ac: "1F300",
  coldAc: "1F9CA",
  mixer: "1F9EA",
  chem: "1F52C",
  spawn: "1F9EB",
  oven: "1F525",
  cauldron: "1F372",
  press: "1F9F1",
  pack: "1F4E6",
  storage: "1F5C4",
  locker: "1F510",
  loadingBay: "1F69A",
  door: "1F6AA",
  window: "1FA9F"
});

export function iconUrl(key) {
  const hex = Object.prototype.hasOwnProperty.call(ICON_HEX, key) ? ICON_HEX[key] : ICON_HEX.guideMap;
  return `${OPENMOJI_72}${hex}.png`;
}

export function detectTileFunction(it, propId) {
  if (it.fn) return it.fn;
  const raw = `${it.label || ""} ${it.info || ""}`.toLowerCase();
  if (raw.includes("loading bay")) return "loadingBay";
  if (raw.includes("mushroom")) return "shroom";
  if (raw.includes("spore")) return "spawn";
  if (raw.includes("air pot") || raw.includes("moisture-preserving") || raw.includes("pot")) return "pot";
  if (raw.includes("sprinkler")) return "sprinkler";
  if (raw.includes("drying")) return "drying";
  if (raw.includes("ac unit") || raw.includes("ac")) return propId === "storage" ? "coldAc" : "ac";
  if (raw.includes("chemistry")) return "chem";
  if (raw.includes("cauldron")) return "cauldron";
  if (raw.includes("lab oven") || raw.includes("oven")) return "oven";
  if (raw.includes("mixing") || raw.includes("banana") || raw.includes("cuke") || raw.includes("horse") || raw.includes("bean")) return "mixer";
  if (raw.includes("brick")) return "press";
  if (raw.includes("packaging") || raw.includes("packing")) return "pack";
  if (raw.includes("locker")) return "locker";
  if (raw.includes("door") || raw.includes("entrance") || raw.includes("shutter")) return "door";
  if (raw.includes("window") || raw.includes("vent")) return "window";
  if (
    raw.includes("storage") || raw.includes("closet") || raw.includes("supplies") ||
    raw.includes("soil") || raw.includes("seed") || raw.includes("coca") ||
    raw.includes("gas") || raw.includes("pgr") || raw.includes("baggies") ||
    raw.includes("jars") || raw.includes("station a") || raw.includes("station b") ||
    raw.includes("station c")
  ) {
    return "storage";
  }
  return null;
}
