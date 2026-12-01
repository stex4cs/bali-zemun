import type { L10n } from "@/lib/i18n";

/** Approximate driving distances from the hotel. TODO: double-check with the hotel. */
export const distances: { place: L10n; km: number; min: number }[] = [
  { place: { sr: "Aerodrom Nikola Tesla", en: "Nikola Tesla Airport" }, km: 13, min: 15 },
  { place: { sr: "Centar Zemuna i Gardoš", en: "Zemun centre & Gardoš Tower" }, km: 6, min: 12 },
  { place: { sr: "Zemunski kej (Dunav)", en: "Zemun Quay (Danube)" }, km: 6, min: 12 },
  { place: { sr: "Štark Arena", en: "Štark Arena" }, km: 9, min: 14 },
  { place: { sr: "TC Ušće", en: "Ušće Shopping Centre" }, km: 10, min: 15 },
  { place: { sr: "Knez Mihailova i Kalemegdan", en: "Knez Mihailova St. & Kalemegdan" }, km: 12, min: 20 },
  { place: { sr: "Beogradski sajam", en: "Belgrade Fair" }, km: 13, min: 18 },
  { place: { sr: "Ada Ciganlija", en: "Ada Ciganlija" }, km: 14, min: 20 },
];
