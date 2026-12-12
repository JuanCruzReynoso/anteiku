export interface GrindOption {
  value: string;
  label: string;
  hint: string;
}

/**
 * Grind options offered for coffee. The value is what gets persisted on the
 * order; the label and hint are user-facing (Spanish, matching the storefront).
 */
export const GRIND_OPTIONS: GrindOption[] = [
  {
    value: "grano",
    label: "En grano",
    hint: "Molienda en casa: necesitás molinillo. Conserva el aroma por más tiempo.",
  },
  {
    value: "espresso",
    label: "Espresso",
    hint: "Molienda fina para máquina de espresso.",
  },
  {
    value: "moka",
    label: "Moka / Italiana",
    hint: "Molienda media-fina para cafetera italiana o moka.",
  },
  {
    value: "prensa-francesa",
    label: "Prensa francesa",
    hint: "Molienda gruesa para prensa francesa.",
  },
  {
    value: "v60",
    label: "V60 / Chemex",
    hint: "Molienda media para filtros de goteo.",
  },
  {
    value: "aeropress",
    label: "Aeropress",
    hint: "Molienda media-fina para Aeropress.",
  },
  {
    value: "cold-brew",
    label: "Cold brew",
    hint: "Molienda extra gruesa para extracción en frío.",
  },
];

export function grindLabel(value?: string): string {
  if (!value) return "";
  return GRIND_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

export function grindHint(value?: string): string {
  if (!value) return "";
  return GRIND_OPTIONS.find((o) => o.value === value)?.hint ?? "";
}
