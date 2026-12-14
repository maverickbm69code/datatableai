const nbsp = (s: string) => s.replace(/\u202F/g, "\u00A0");
const eur = { format: (v: number) => nbsp(new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(v)) };
const dec = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const dec2 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** 15156 -> « 15 156 € » (espace insécable fine) */
export const euros = (value: number) => `${eur.format(Math.round(value))} €`;
export const nombre = (value: number) => eur.format(Math.round(value));
export const prix = (value: number) => (Number.isInteger(value) ? `${value} €` : `${dec.format(value)} €`);
export const decimal = (value: number) => dec.format(value);
export const decimal2 = (value: number) => dec2.format(value);
