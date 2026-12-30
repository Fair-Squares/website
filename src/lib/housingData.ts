// EU housing cost overburden data.
//
// The rate covers people in private households whose total housing costs exceed
// 40% of disposable income, both net of housing allowances (Eurostat definition).
//
// Sources:
// - Overburden rates: Eurostat, EU-SILC 2025, dataset ilc_lvho07a
//   (share of total population, verified 28 December 2026)
// - Population on 1 Jan 2025: Eurostat, dataset tps00001
// - Income, area and house price comparisons: datasets ilc_mded01, ilc_lvho07d
//   and prc_hpi_a (verified 30 December 2026)

export const DATA_YEAR = 2025
export const DATA_CHECKED_ON = '28 December 2026'
export const DATA_QUALITY_NOTE = 'Eurostat marks some 2025 figures: the rates for Denmark, Luxembourg and Slovakia are not directly comparable with earlier years, the rate for Lithuania and the population of France are provisional, and the population of Romania is an estimate.'

export const SOURCES = {
  definition: {
    label: 'Eurostat, housing cost overburden rate',
    url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:Housing_cost_overburden_rate',
  },
  eurostatOverburden: {
    label: 'Eurostat, EU-SILC 2025 (ilc_lvho07a)',
    url: 'https://ec.europa.eu/eurostat/databrowser/product/view/ilc_lvho07a',
  },
  eurostatPopulation: {
    label: 'Eurostat, population on 1 Jan 2025 (tps00001)',
    url: 'https://ec.europa.eu/eurostat/databrowser/product/view/tps00001',
  },
  eurostatCostShare: {
    label: 'Eurostat, housing costs as a share of income (ilc_mded01)',
    url: 'https://ec.europa.eu/eurostat/databrowser/product/view/ilc_mded01',
  },
  eurostatByArea: {
    label: 'Eurostat, overburden rate by type of area (ilc_lvho07d)',
    url: 'https://ec.europa.eu/eurostat/databrowser/product/view/ilc_lvho07d',
  },
  eurostatHousePrices: {
    label: 'Eurostat, house price index (prc_hpi_a)',
    url: 'https://ec.europa.eu/eurostat/databrowser/product/view/prc_hpi_a',
  },
} as const

export interface CountryHousingStat {
  code: string
  name: string
  /** Population on 1 Jan 2025 (Eurostat tps00001) */
  population: number
  /** Housing cost overburden rate, % of total population (EU-SILC 2025) */
  overburdenRate: number
  /** Eurostat flags a break in the time series for this data point */
  seriesBreak?: boolean
  /** Eurostat status codes: b=break, p=provisional, e=estimated. */
  rateStatus?: string
  populationStatus?: string
}

export const EU_HOUSING: CountryHousingStat[] = [
  { code: 'AT', name: 'Austria', population: 9_197_213, overburdenRate: 6.1 },
  { code: 'BE', name: 'Belgium', population: 11_883_495, overburdenRate: 6.7 },
  { code: 'BG', name: 'Bulgaria', population: 6_437_360, overburdenRate: 6.9 },
  { code: 'HR', name: 'Croatia', population: 3_874_350, overburdenRate: 3.2 },
  { code: 'CY', name: 'Cyprus', population: 982_966, overburdenRate: 2.4 },
  { code: 'CZ', name: 'Czechia', population: 10_909_500, overburdenRate: 8.2 },
  { code: 'DK', name: 'Denmark', population: 5_992_734, overburdenRate: 14.7, seriesBreak: true, rateStatus: 'b' },
  { code: 'EE', name: 'Estonia', population: 1_369_995, overburdenRate: 8.8 },
  { code: 'FI', name: 'Finland', population: 5_635_971, overburdenRate: 4.7 },
  { code: 'FR', name: 'France', population: 68_882_600, overburdenRate: 6.4, populationStatus: 'p' },
  { code: 'DE', name: 'Germany', population: 83_577_140, overburdenRate: 11.2 },
  { code: 'EL', name: 'Greece', population: 10_372_335, overburdenRate: 26.4 },
  { code: 'HU', name: 'Hungary', population: 9_539_502, overburdenRate: 5.3 },
  { code: 'IE', name: 'Ireland', population: 5_440_278, overburdenRate: 5.3 },
  { code: 'IT', name: 'Italy', population: 58_943_464, overburdenRate: 5.0 },
  { code: 'LV', name: 'Latvia', population: 1_860_565, overburdenRate: 5.7 },
  { code: 'LT', name: 'Lithuania', population: 2_890_664, overburdenRate: 5.7, rateStatus: 'p' },
  { code: 'LU', name: 'Luxembourg', population: 681_973, overburdenRate: 8.1, seriesBreak: true, rateStatus: 'b' },
  { code: 'MT', name: 'Malta', population: 574_250, overburdenRate: 6.0 },
  { code: 'NL', name: 'Netherlands', population: 18_044_027, overburdenRate: 6.5 },
  { code: 'PL', name: 'Poland', population: 36_497_495, overburdenRate: 4.1 },
  { code: 'PT', name: 'Portugal', population: 11_387_222, overburdenRate: 6.3 },
  { code: 'RO', name: 'Romania', population: 19_043_151, overburdenRate: 5.0, populationStatus: 'e' },
  { code: 'SK', name: 'Slovakia', population: 5_419_451, overburdenRate: 3.5, seriesBreak: true, rateStatus: 'b' },
  { code: 'SI', name: 'Slovenia', population: 2_130_850, overburdenRate: 3.5 },
  { code: 'ES', name: 'Spain', population: 49_128_297, overburdenRate: 7.2 },
  { code: 'SE', name: 'Sweden', population: 10_587_710, overburdenRate: 10.8 },
]

/** EU-27 aggregates as published by Eurostat (not derived) */
export const EU_TOTAL_POPULATION = 451_284_558
export const EU_OVERBURDEN_RATE = 7.6
export const EU_OVERBURDEN_RATE_2023 = 8.8

export function affectedPeople(c: CountryHousingStat): number {
  return Math.round((c.population * c.overburdenRate) / 100)
}

/** Total people affected across the EU-27, derived from country-level data */
export const EU_AFFECTED_TOTAL = EU_HOUSING.reduce((acc, c) => acc + affectedPeople(c), 0)

/** When the EU comparisons below were last checked against Eurostat */
export const COMPARISONS_CHECKED_ON = '30 December 2026'

/**
 * Housing costs as a share of disposable household income, EU-27, 2025 (ilc_mded01).
 * "Low income" is below 60% of the national median income; "everyone else" is at or above it.
 */
export const EU_COST_SHARE = { everyone: 18.9, lowIncome: 36.3, everyoneElse: 15.5 }

/** Overburden rate by type of area, % of people, EU-27, 2025 (ilc_lvho07d) */
export const EU_OVERBURDEN_BY_AREA = { cities: 9.5, townsAndSuburbs: 7.0, ruralAreas: 5.4 }

/** House price index, annual average, 2015 = 100, EU-27, not adjusted for inflation (prc_hpi_a) */
export const EU_HOUSE_PRICE_INDEX = { 2010: 100.26, 2015: 100, 2025: 161.89 }

/** What a home that cost `price` in 2010 cost on average in a later year */
export function priceSince2010(price: number, year: keyof typeof EU_HOUSE_PRICE_INDEX): number {
  return (price * EU_HOUSE_PRICE_INDEX[year]) / EU_HOUSE_PRICE_INDEX[2010]
}
