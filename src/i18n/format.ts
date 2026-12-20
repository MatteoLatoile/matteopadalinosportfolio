/**
 * Interpolation minimale `{clé}` — suffisante pour les quelques libellés
 * paramétrés de l'interface, sans embarquer de moteur de template.
 */
export function fill(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** Numéro affiché dans les repères techniques : « 01 », « 06 »… */
export const pad = (value: number): string => String(value).padStart(2, "0");
