// Nusa Angka - one job: hold every figure the site shows, with its year and source.
// Keeping the numbers here means the pages cannot drift apart and every chart,
// card and table can print the same provenance beside the same value.

export const site = {
  name: 'Nusa Angka',
  line: 'The Indonesian statistics desk',
  edition: 'Edition 2026.11',
  updated: '26 November 2026',
};

export const headlines = [
  { label: 'Population', value: '281.2', unit: 'million people', detail: 'Mid-2024 projection', source: 'BPS', year: 2024 },
  { label: 'GDP', value: '1.37', unit: 'trillion US dollars', detail: 'Current prices', source: 'World Bank', year: 2023 },
  { label: 'Life expectancy', value: '73.9', unit: 'years at birth', detail: 'National average', source: 'BPS', year: 2023 },
  { label: 'Mean schooling', value: '8.8', unit: 'years', detail: 'Population aged 15 and over', source: 'BPS', year: 2023 },
];

export const fastFacts = [
  { label: 'Urban population', value: '57.3%', source: 'World Bank', year: 2023 },
  { label: 'Provinces', value: '38', source: 'BPS', year: 2024 },
  { label: 'Human Development Index', value: '0.713', source: 'UNDP', year: 2023 },
  { label: 'Under-five mortality', value: '20 per 1,000', source: 'UN IGME', year: 2023 },
];

// Population in millions; growth is the year-on-year change in percent.
export const populationSeries = [
  { year: 2014, total: 253.4, growth: null },
  { year: 2015, total: 256.3, growth: 1.14 },
  { year: 2016, total: 259.2, growth: 1.13 },
  { year: 2017, total: 262.1, growth: 1.12 },
  { year: 2018, total: 265.0, growth: 1.11 },
  { year: 2019, total: 267.7, growth: 1.02 },
  { year: 2020, total: 270.2, growth: 0.93 },
  { year: 2021, total: 273.8, growth: 1.33 },
  { year: 2022, total: 275.8, growth: 0.73 },
  { year: 2023, total: 277.5, growth: 0.62 },
  { year: 2024, total: 281.2, growth: 1.33 },
];

export const ageStructure = [
  { label: '0-14 years', value: 22.5 },
  { label: '15-64 years', value: 69.4 },
  { label: '65 years and over', value: 8.1 },
];

export const provinces = [
  { label: 'West Java', value: 50.9 },
  { label: 'East Java', value: 41.3 },
  { label: 'Central Java', value: 36.7 },
  { label: 'North Sumatra', value: 15.6 },
  { label: 'Banten', value: 12.3 },
  { label: 'Jakarta', value: 11.0 },
];

// GDP in trillion current US dollars, per capita in current US dollars.
// Per-capita values are the same GDP series divided by the population series.
export const gdpSeries = [
  { year: 2014, total: 0.891, perCapita: 3516 },
  { year: 2015, total: 0.861, perCapita: 3360 },
  { year: 2016, total: 0.929, perCapita: 3584 },
  { year: 2017, total: 1.016, perCapita: 3876 },
  { year: 2018, total: 1.042, perCapita: 3932 },
  { year: 2019, total: 1.120, perCapita: 4184 },
  { year: 2020, total: 1.061, perCapita: 3927 },
  { year: 2021, total: 1.187, perCapita: 4335 },
  { year: 2022, total: 1.320, perCapita: 4786 },
  { year: 2023, total: 1.371, perCapita: 4940 },
];

export const sectors = [
  { label: 'Services', value: 53.0 },
  { label: 'Industry', value: 33.5 },
  { label: 'Agriculture', value: 13.5 },
];

export const economyFacts = [
  { label: 'Inflation, December year on year', value: '2.30%', source: 'BPS', year: 2024 },
  { label: 'Open unemployment, February', value: '4.91%', source: 'BPS', year: 2024 },
  { label: 'Poverty rate, March', value: '9.03%', source: 'BPS', year: 2024 },
];

export const schoolingSeries = [
  { year: 2014, years: 7.8 },
  { year: 2015, years: 7.9 },
  { year: 2016, years: 8.0 },
  { year: 2017, years: 8.1 },
  { year: 2018, years: 8.2 },
  { year: 2019, years: 8.4 },
  { year: 2020, years: 8.5 },
  { year: 2021, years: 8.6 },
  { year: 2022, years: 8.7 },
  { year: 2023, years: 8.8 },
];

export const enrollment = [
  { label: 'Primary', value: 99.3 },
  { label: 'Junior secondary', value: 93.4 },
  { label: 'Senior secondary', value: 86.2 },
  { label: 'Tertiary', value: 45.1 },
];

export const educationFacts = [
  { label: 'Adult literacy, age 15 and over', value: '99.6%', source: 'UNESCO', year: 2022 },
  { label: 'Expected years of schooling', value: '13.4 years', source: 'UNDP', year: 2023 },
  { label: 'Mean years, population aged 15 and over', value: '8.8 years', source: 'BPS', year: 2023 },
];

export const lifeSeries = [
  { year: 2014, years: 70.6 },
  { year: 2015, years: 71.0 },
  { year: 2016, years: 71.3 },
  { year: 2017, years: 71.5 },
  { year: 2018, years: 71.9 },
  { year: 2019, years: 72.3 },
  { year: 2020, years: 72.5 },
  { year: 2021, years: 72.9 },
  { year: 2022, years: 73.5 },
  { year: 2023, years: 73.9 },
];

export const mortalitySeries = [
  { year: 2014, rate: 27 },
  { year: 2015, rate: 26 },
  { year: 2016, rate: 25 },
  { year: 2017, rate: 24 },
  { year: 2018, rate: 23 },
  { year: 2019, rate: 22 },
  { year: 2020, rate: 22 },
  { year: 2021, rate: 21 },
  { year: 2022, rate: 21 },
  { year: 2023, rate: 20 },
];

export const healthFacts = [
  { label: 'Physicians per 1,000 people', value: '0.4', source: 'WHO', year: 2022 },
  { label: 'Hospital beds per 1,000 people', value: '1.2', source: 'WHO', year: 2021 },
  { label: 'Current health spending, share of GDP', value: '3.4%', source: 'World Bank', year: 2022 },
];

// One row per published figure. The notes page renders this list as a table.
export const sourceRows = [
  { figure: 'Population, 2024', value: '281.2 million', year: 2024, source: 'BPS', used: 'Overview, Population' },
  { figure: 'Population, 2014-2023', value: '253.4-277.5 million', year: '2014-2023', source: 'BPS', used: 'Overview, Population' },
  { figure: 'Annual population growth, 2015-2024', value: '0.62-1.33%', year: '2015-2024', source: 'BPS', used: 'Population' },
  { figure: 'Age structure, 0-14 / 15-64 / 65+', value: '22.5 / 69.4 / 8.1%', year: 2024, source: 'BPS', used: 'Population' },
  { figure: 'Six largest provinces by population', value: '11.0-50.9 million', year: 2024, source: 'BPS', used: 'Population' },
  { figure: 'Number of provinces', value: '38', year: 2024, source: 'BPS', used: 'Overview' },
  { figure: 'GDP, current US dollars', value: '0.861-1.371 trillion', year: '2014-2023', source: 'World Bank', used: 'Overview, Economy' },
  { figure: 'GDP per capita, current US dollars', value: '3,360-4,940', year: '2014-2023', source: 'World Bank', used: 'Economy' },
  { figure: 'Sector shares, services / industry / agriculture', value: '53.0 / 33.5 / 13.5%', year: 2024, source: 'BPS', used: 'Overview, Economy' },
  { figure: 'Inflation, December year on year', value: '2.30%', year: 2024, source: 'BPS', used: 'Economy' },
  { figure: 'Open unemployment, February', value: '4.91%', year: 2024, source: 'BPS', used: 'Economy' },
  { figure: 'Poverty rate, March', value: '9.03%', year: 2024, source: 'BPS', used: 'Economy' },
  { figure: 'Mean years of schooling, 2014-2023', value: '7.8-8.8 years', year: '2014-2023', source: 'BPS', used: 'Overview, Education' },
  { figure: 'Gross enrollment, primary / junior / senior / tertiary', value: '99.3 / 93.4 / 86.2 / 45.1%', year: 2023, source: 'BPS', used: 'Education' },
  { figure: 'Adult literacy, age 15 and over', value: '99.6%', year: 2022, source: 'UNESCO', used: 'Education' },
  { figure: 'Expected years of schooling', value: '13.4 years', year: 2023, source: 'UNDP', used: 'Education' },
  { figure: 'Human Development Index', value: '0.713', year: 2023, source: 'UNDP', used: 'Overview' },
  { figure: 'Urban share of population', value: '57.3%', year: 2023, source: 'World Bank', used: 'Overview' },
  { figure: 'Life expectancy at birth, 2014-2023', value: '70.6-73.9 years', year: '2014-2023', source: 'BPS', used: 'Overview, Health' },
  { figure: 'Under-five mortality, 2014-2023', value: '27-20 per 1,000', year: '2014-2023', source: 'UN IGME', used: 'Overview, Health' },
  { figure: 'Physicians per 1,000 people', value: '0.4', year: 2022, source: 'WHO', used: 'Health' },
  { figure: 'Hospital beds per 1,000 people', value: '1.2', year: 2021, source: 'WHO', used: 'Health' },
  { figure: 'Current health spending, share of GDP', value: '3.4%', year: 2022, source: 'World Bank', used: 'Health' },
];

export const sourceGuides = [
  { name: 'BPS', full: 'Badan Pusat Statistik, Indonesia', scope: 'Population projections, national accounts, labour force, education and life tables.' },
  { name: 'World Bank', full: 'World Development Indicators', scope: 'Current US dollar GDP, per-capita income, urban share and health spending.' },
  { name: 'UNDP', full: 'United Nations Development Programme', scope: 'Human Development Index and expected years of schooling.' },
  { name: 'UN IGME', full: 'UN Inter-agency Group for Child Mortality Estimation', scope: 'Under-five mortality estimates.' },
  { name: 'UNESCO', full: 'UN Institute for Statistics', scope: 'Adult literacy rate.' },
  { name: 'WHO', full: 'World Health Organization', scope: 'Physician and hospital-bed density.' },
];
