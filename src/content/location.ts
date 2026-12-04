import { l, type L10n } from "@/lib/i18n";

/** Approximate driving distances from the hotel. TODO: double-check with the hotel. */
export const distances: { place: L10n; km: number; min: number }[] = [
  { place: l("EXPO 2027 (Surčin)", "EXPO 2027 (Surčin)", "EXPO 2027 (Surčin)", "EXPO 2027 (Сурчин)"), km: 13, min: 15 },
  { place: l("Aerodrom Nikola Tesla", "Nikola Tesla Airport", "Flughafen Nikola Tesla", "Аэропорт имени Николы Теслы"), km: 13, min: 15 },
  { place: l("Centar Zemuna i Gardoš", "Zemun centre & Gardoš Tower", "Zentrum Zemun & Gardoš-Turm", "Центр Земуна и башня Гардош"), km: 6, min: 12 },
  { place: l("Zemunski kej (Dunav)", "Zemun Quay (Danube)", "Kai von Zemun (Donau)", "Набережная Земуна (Дунай)"), km: 6, min: 12 },
  { place: l("Štark Arena", "Štark Arena", "Štark Arena", "Штарк Арена"), km: 9, min: 14 },
  { place: l("TC Ušće", "Ušće Shopping Centre", "Einkaufszentrum Ušće", "ТЦ Ушће"), km: 10, min: 15 },
  { place: l("Knez Mihailova i Kalemegdan", "Knez Mihailova St. & Kalemegdan", "Knez-Mihailova-Straße & Kalemegdan", "Улица Князя Михаила и Калемегдан"), km: 12, min: 20 },
  { place: l("Beogradski sajam", "Belgrade Fair", "Belgrader Messe", "Белградская ярмарка"), km: 13, min: 18 },
  { place: l("Ada Ciganlija", "Ada Ciganlija", "Ada Ciganlija", "Ада Циганлия"), km: 14, min: 20 },
];
