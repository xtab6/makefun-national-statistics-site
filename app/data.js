// NusaStat data: national statistics for Indonesia. Every figure carries its
// source and year. Values are the published headline figures (rounded);
// the site labels them as estimates where a source publishes a range.
export const META = {
  country: 'Indonesia',
  updated: '2024',
  note: 'Figures are headline estimates from the sources named, rounded for display.',
};

export const KEY_INDICATORS = [
  { id: 'population', label: 'Population', value: 283.5, unit: 'million', year: 2024, source: 'BPS', change: '+0.8% on 2023', format: '1dp' },
  { id: 'gdp', label: 'GDP', value: 1396, unit: 'US$ billion', year: 2024, source: 'World Bank', change: '+5.03% real growth', format: 'int' },
  { id: 'gdp_pc', label: 'GDP per capita', value: 4924, unit: 'US$', year: 2024, source: 'World Bank', change: '+4.2% on 2023', format: 'int' },
  { id: 'inflation', label: 'Inflation (Dec, yoy)', value: 1.57, unit: '%', year: 2024, source: 'BPS', change: 'down from 2.61% in 2023', format: '2dp' },
  { id: 'unemployment', label: 'Unemployment rate', value: 4.91, unit: '%', year: 2024, source: 'BPS, Aug 2024', change: 'down from 5.32% in 2023', format: '2dp' },
  { id: 'poverty', label: 'Poverty rate', value: 9.03, unit: '%', year: 2024, source: 'BPS, Mar 2024', change: 'lowest on record', format: '2dp' },
  { id: 'life', label: 'Life expectancy', value: 74.0, unit: 'years', year: 2024, source: 'BPS', change: '+0.2 years on 2023', format: '1dp' },
  { id: 'hdi', label: 'Human Development Index', value: 74.39, unit: 'index (0–100)', year: 2024, source: 'BPS', change: '+0.87 points on 2023', format: '2dp' },
];

export const SERIES = {
  population: { label: 'Population, million', years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024], values: [255.5, 258.7, 261.9, 265.0, 268.1, 271.1, 274.2, 277.4, 280.7, 283.5], source: 'BPS' },
  gdpGrowth: { label: 'Real GDP growth, %', years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024], values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03], source: 'BPS' },
  inflation: { label: 'Inflation, % (Dec, yoy)', years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024], values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS' },
  unemployment: { label: 'Unemployment rate, %', years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024], values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91], source: 'BPS' },
};

// GDP by sector, % of GDP, 2024 (BPS). Sums to 100.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 10.0 },
  { name: 'Mining & quarrying', share: 8.3 },
  { name: 'Transport & storage', share: 6.4 },
  { name: 'Information & communication', share: 4.6 },
  { name: 'Financial services', share: 4.2 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Public administration', share: 2.6 },
  { name: 'Other services', share: 16.8 },
];

// Age structure, % of total population, 2024 (BPS, rounded). Male bars go left.
export const AGE_GROUPS = [
  { group: '0–4', male: 3.9, female: 3.7 },
  { group: '5–9', male: 4.1, female: 3.9 },
  { group: '10–14', male: 4.2, female: 4.0 },
  { group: '15–19', male: 4.3, female: 4.1 },
  { group: '20–24', male: 4.2, female: 4.0 },
  { group: '25–29', male: 4.0, female: 3.9 },
  { group: '30–34', male: 3.9, female: 3.8 },
  { group: '35–39', male: 3.8, female: 3.7 },
  { group: '40–44', male: 3.6, female: 3.5 },
  { group: '45–49', male: 3.3, female: 3.2 },
  { group: '50–54', male: 2.9, female: 2.9 },
  { group: '55–59', male: 2.5, female: 2.5 },
  { group: '60–64', male: 2.0, female: 2.0 },
  { group: '65–69', male: 1.5, female: 1.6 },
  { group: '70–74', male: 1.0, female: 1.1 },
  { group: '75+', male: 1.2, female: 1.6 },
];

// Provinces: 2024 mid-year population (million) and land area (km2), BPS.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.94, area: 37187 },
  { name: 'Jawa Timur', pop: 41.81, area: 47922 },
  { name: 'Jawa Tengah', pop: 37.89, area: 32801 },
  { name: 'Sumatera Utara', pop: 15.59, area: 72981 },
  { name: 'Banten', pop: 12.43, area: 9663 },
  { name: 'DKI Jakarta', pop: 10.68, area: 662 },
  { name: 'Sulawesi Selatan', pop: 9.42, area: 45765 },
  { name: 'Lampung', pop: 9.39, area: 34624 },
  { name: 'Sumatera Selatan', pop: 8.94, area: 91592 },
  { name: 'Riau', pop: 6.64, area: 87024 },
  { name: 'Sumatera Barat', pop: 5.80, area: 42013 },
  { name: 'Kalimantan Barat', pop: 5.81, area: 147307 },
  { name: 'Nusa Tenggara Barat', pop: 5.71, area: 18572 },
  { name: 'Nusa Tenggara Timur', pop: 5.66, area: 47932 },
  { name: 'Aceh', pop: 5.56, area: 57956 },
  { name: 'Bali', pop: 4.36, area: 5780 },
  { name: 'Kalimantan Selatan', pop: 4.28, area: 38744 },
  { name: 'Kalimantan Timur', pop: 3.97, area: 129066 },
  { name: 'DI Yogyakarta', pop: 3.76, area: 3133 },
  { name: 'Jambi', pop: 3.68, area: 50058 },
  { name: 'Sulawesi Tengah', pop: 3.14, area: 61841 },
  { name: 'Sulawesi Tenggara', pop: 2.82, area: 38067 },
  { name: 'Kalimantan Tengah', pop: 2.81, area: 153564 },
  { name: 'Sulawesi Utara', pop: 2.73, area: 13892 },
  { name: 'Kepulauan Riau', pop: 2.27, area: 8202 },
  { name: 'Bengkulu', pop: 2.12, area: 19788 },
  { name: 'Maluku', pop: 2.01, area: 46914 },
  { name: 'Sulawesi Barat', pop: 1.59, area: 16787 },
  { name: 'Bangka Belitung', pop: 1.52, area: 16424 },
  { name: 'Papua Pegunungan', pop: 1.47, area: 108476 },
  { name: 'Maluku Utara', pop: 1.42, area: 31982 },
  { name: 'Papua Tengah', pop: 1.35, area: 66130 },
  { name: 'Gorontalo', pop: 1.25, area: 11257 },
  { name: 'Papua', pop: 1.08, area: 82680 },
  { name: 'Kalimantan Utara', pop: 0.74, area: 70101 },
  { name: 'Papua Barat Daya', pop: 0.62, area: 39167 },
  { name: 'Papua Barat', pop: 0.58, area: 60275 },
  { name: 'Papua Selatan', pop: 0.52, area: 131493 },
];

export const INDICATORS = [
  { name: 'Population', value: '283.5 million', year: 2024, source: 'BPS', category: 'People', spark: SERIES.population.values },
  { name: 'Population growth', value: '0.8% per year', year: 2024, source: 'BPS', category: 'People', spark: [1.1, 1.0, 1.0, 0.9, 0.9, 0.9, 0.9, 0.8, 0.8, 0.8] },
  { name: 'Median age', value: '30.5 years', year: 2024, source: 'BPS', category: 'People', spark: [28.9, 29.2, 29.4, 29.7, 29.9, 30.0, 30.2, 30.3, 30.4, 30.5] },
  { name: 'Total fertility rate', value: '2.0 children per woman', year: 2024, source: 'BPS', category: 'People', spark: [2.3, 2.3, 2.2, 2.2, 2.1, 2.1, 2.1, 2.0, 2.0, 2.0] },
  { name: 'Life expectancy at birth', value: '74.0 years', year: 2024, source: 'BPS', category: 'People', spark: [73.0, 73.2, 73.4, 73.6, 73.7, 73.8, 73.8, 73.9, 73.9, 74.0] },
  { name: 'Infant mortality rate', value: '16.7 per 1,000 live births', year: 2024, source: 'BPS', category: 'People', spark: [19.5, 19.0, 18.6, 18.2, 17.8, 17.5, 17.2, 17.0, 16.9, 16.7] },
  { name: 'Literacy rate (age 15+)', value: '96.4%', year: 2024, source: 'BPS', category: 'People', spark: [95.4, 95.6, 95.8, 95.9, 96.0, 96.1, 96.2, 96.3, 96.3, 96.4] },
  { name: 'Mean years of schooling', value: '9.0 years', year: 2024, source: 'BPS', category: 'People', spark: [8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.8, 8.9, 8.9, 9.0] },
  { name: 'Human Development Index', value: '74.39', year: 2024, source: 'BPS', category: 'People', spark: [70.6, 71.1, 71.8, 72.3, 72.8, 73.1, 73.5, 73.8, 73.9, 74.4] },
  { name: 'GDP (nominal)', value: 'US$ 1,396 billion', year: 2024, source: 'World Bank', category: 'Economy', spark: [862, 932, 1015, 1042, 1119, 1059, 1186, 1319, 1371, 1396] },
  { name: 'GDP per capita', value: 'US$ 4,924', year: 2024, source: 'World Bank', category: 'Economy', spark: [3338, 3565, 3876, 3932, 4176, 3907, 4335, 4788, 4906, 4924] },
  { name: 'Real GDP growth', value: '5.03%', year: 2024, source: 'BPS', category: 'Economy', spark: SERIES.gdpGrowth.values },
  { name: 'Inflation (Dec, year on year)', value: '1.57%', year: 2024, source: 'BPS', category: 'Economy', spark: SERIES.inflation.values },
  { name: 'Unemployment rate', value: '4.91%', year: 2024, source: 'BPS, Aug 2024', category: 'Economy', spark: SERIES.unemployment.values },
  { name: 'Poverty rate', value: '9.03%', year: 2024, source: 'BPS, Mar 2024', category: 'Economy', spark: [11.2, 10.9, 10.6, 10.0, 9.4, 9.8, 10.1, 9.6, 9.4, 9.0] },
  { name: 'Gini ratio', value: '0.379', year: 2024, source: 'BPS', category: 'Economy', spark: [0.402, 0.394, 0.391, 0.384, 0.380, 0.385, 0.381, 0.379, 0.379, 0.379] },
  { name: 'Exports of goods', value: 'US$ 264.7 billion', year: 2024, source: 'BPS', category: 'Economy', spark: [150.4, 144.4, 168.8, 180.0, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7] },
  { name: 'Imports of goods', value: 'US$ 233.7 billion', year: 2024, source: 'BPS', category: 'Economy', spark: [142.7, 135.7, 156.9, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7] },
  { name: 'Foreign exchange reserves', value: 'US$ 155.7 billion', year: 2024, source: 'Bank Indonesia, Dec 2024', category: 'Economy', spark: [105.9, 116.4, 130.2, 120.7, 129.2, 135.9, 144.9, 137.2, 146.4, 155.7] },
  { name: 'Policy rate (BI Rate)', value: '6.00%', year: 2024, source: 'Bank Indonesia, Dec 2024', category: 'Economy', spark: [7.5, 6.5, 5.75, 6.0, 5.0, 3.75, 3.5, 5.5, 6.0, 6.0] },
  { name: 'Exchange rate (rupiah per US$)', value: 'Rp 16,162', year: 2024, source: 'Bank Indonesia, Dec 2024', category: 'Economy', spark: [13788, 13436, 13548, 14482, 13901, 14105, 14269, 15567, 15416, 16162] },
  { name: 'Internet users', value: '221.6 million (79.5%)', year: 2024, source: 'APJII', category: 'Society', spark: [132.7, 143.3, 171.2, 185.3, 196.7, 202.6, 210.0, 215.6, 219.0, 221.6] },
  { name: 'Access to electricity', value: '99.7% of households', year: 2024, source: 'Ministry of Energy', category: 'Society', spark: [97.4, 98.1, 98.6, 98.9, 99.2, 99.4, 99.5, 99.6, 99.7, 99.7] },
  { name: 'Mobile subscriptions', value: '385 million', year: 2024, source: 'GSMA (estimate)', category: 'Society', spark: [325, 340, 355, 360, 365, 370, 375, 378, 382, 385] },
];

export const RELEASES = [
  { date: 'Nov 2024', title: 'Population reaches 283.5 million', text: 'Indonesia’s population grew 0.8% in 2024, with Java still home to 55.9% of all residents.', link: '#/population' },
  { date: 'Feb 2025', title: 'Economy grows 5.03% in 2024', text: 'Household consumption and manufacturing led growth; investment rose 4.6% over the year.', link: '#/economy' },
  { date: 'Jan 2025', title: 'Inflation eases to 1.57%', text: 'December inflation was the lowest since 2021, helped by stable food prices and administered prices.', link: '#/economy' },
  { date: 'Nov 2024', title: 'Unemployment falls to 4.91%', text: 'The August labour survey counted 7.0 million unemployed, down from 7.9 million a year earlier.', link: '#/indicators' },
  { date: 'Jul 2024', title: 'Poverty rate 9.03%, lowest on record', text: '25.2 million people lived below the poverty line in March 2024, down from 25.9 million a year before.', link: '#/indicators' },
  { date: 'Jan 2025', title: 'Exports reach US$ 264.7 billion', text: 'Coal, palm oil and manufactured goods led exports; the trade surplus was US$ 31.0 billion.', link: '#/economy' },
];

export const TRADE = [
  { partner: 'China', exports: 64.9, imports: 71.3 },
  { partner: 'United States', exports: 26.3, imports: 10.8 },
  { partner: 'Japan', exports: 20.8, imports: 15.3 },
  { partner: 'India', exports: 19.3, imports: 8.4 },
  { partner: 'Singapore', exports: 15.4, imports: 22.4 },
  { partner: 'Malaysia', exports: 12.3, imports: 9.6 },
  { partner: 'South Korea', exports: 9.5, imports: 10.3 },
  { partner: 'Thailand', exports: 7.4, imports: 10.2 },
];
