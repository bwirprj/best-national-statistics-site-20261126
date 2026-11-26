// Nusa Angka - one job: turn the stored figures into the pages a reader visits.
// Every template returns HTML for the <main> element; main.js chooses the page.

import {
  site, headlines, fastFacts, populationSeries, ageStructure, provinces,
  gdpSeries, sectors, economyFacts, schoolingSeries, enrollment, educationFacts,
  lifeSeries, mortalitySeries, healthFacts, sourceRows, sourceGuides,
} from './data.js';
import { lineChart, barChart, stackedBar } from './charts.js';

function stamp(source, year) {
  return `<span class="stamp">${source} ${year}</span>`;
}

function pageHead(kicker, title, intro) {
  return `<div class="page-head"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p></div>`;
}

function factList(items) {
  return `<ul class="fact-list">${items.map((item) => `
    <li><span class="fact-label">${item.label}</span><strong>${item.value}</strong>${stamp(item.source, item.year)}</li>
  `).join('')}</ul>`;
}

function switchButton(action, mode, label, active) {
  return `<button type="button" class="tab${active ? ' is-active' : ''}" data-action="${action}" data-mode="${mode}" aria-pressed="${active}">${label}</button>`;
}

function tableToggle(targetId, open) {
  return `<button type="button" class="link-button" data-action="toggle-table" data-target="${targetId}" aria-expanded="${open}">${open ? 'Hide data table' : 'Show data table'}</button>`;
}

function tableWrap(id, headers, rows, open) {
  return `<div class="table-wrap" id="${id}"${open ? '' : ' hidden'}>
    <table><thead><tr>${headers.map((heading) => `<th scope="col">${heading}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>
  </div>`;
}

function chartFigure(title, subtitle, chart, note, controls, table) {
  return `<figure class="panel chart-panel">
    <div class="chart-head"><div><h2>${title}</h2><p class="chart-sub">${subtitle}</p></div>${controls}</div>
    ${chart}
    <figcaption><span>${note}</span>${table.button}</figcaption>
    ${table.markup}
  </figure>`;
}

export function overview() {
  const populationPoints = populationSeries.map((row) => ({ year: row.year, value: row.total }));
  const chart = lineChart(populationPoints, {
    key: 'value', yLabel: 'Population (millions)', xLabel: 'Year',
    format: (value) => value.toFixed(0), aria: 'Indonesia population from 2014 to 2024',
  });
  const mix = sectors.map((sector) => `<div class="mix-row"><span>${sector.label}</span><div class="mix-track"><i style="width:${sector.value}%"></i></div><b>${sector.value}%</b></div>`).join('');

  return `
    ${pageHead('Country desk / Indonesia', 'Indonesia, in numbers', 'A clear read on the country behind the headlines: people, output, schools and health, each figure carrying its source and year.')}
    <section class="kpi-grid" aria-label="Key indicators">
      ${headlines.map((card) => `<article class="kpi">
        <p class="kpi-label">${card.label}</p>
        <p class="kpi-value">${card.value}<span>${card.unit}</span></p>
        <p class="kpi-detail">${card.detail}</p>${stamp(card.source, card.year)}
      </article>`).join('')}
    </section>
    <div class="two-col">
      ${chartFigure('Population keeps rising', 'Eleven annual observations, 2014 to 2024', chart,
        'Source: BPS 2024 population projections.',
        `<a class="panel-link" href="#/population">Explore population</a>`, { markup: '', button: '' })}
      <aside class="panel facts-panel">
        <h2>At a glance</h2>
        ${factList(fastFacts)}
        <h3>Where output comes from</h3>
        <div class="mix">${mix}</div>
        <p class="fine">${stamp('BPS', 2024)} share of gross domestic product by sector.</p>
      </aside>
    </div>
    <section class="explore" aria-label="Sections">
      <a href="#/population"><span>01</span><strong>Population</strong><small>Size, growth, age and provinces</small></a>
      <a href="#/economy"><span>02</span><strong>Economy</strong><small>GDP, incomes and sector shares</small></a>
      <a href="#/education"><span>03</span><strong>Education</strong><small>Schooling and enrollment</small></a>
      <a href="#/health"><span>04</span><strong>Health</strong><small>Longevity and child survival</small></a>
    </section>`;
}

export function population(state) {
  const totalMode = state.populationMode === 'total';
  const points = populationSeries.map((row) => ({
    year: row.year, value: totalMode ? row.total : row.growth,
  }));
  const chart = lineChart(points, {
    key: 'value',
    yLabel: totalMode ? 'Population (millions)' : 'Growth per year (%)',
    xLabel: 'Year',
    format: (value) => (totalMode ? value.toFixed(0) : `${value.toFixed(1)}%`),
    area: totalMode,
    color: totalMode ? '#0b7a75' : '#dd6847',
    fill: '#c9e3df',
    aria: totalMode ? 'Total population, 2014 to 2024' : 'Annual population growth, 2015 to 2024',
  });
  const controls = `<div class="tabs" role="group" aria-label="Population chart measure">
    ${switchButton('population-mode', 'total', 'Total population', totalMode)}
    ${switchButton('population-mode', 'growth', 'Annual growth', !totalMode)}
  </div>`;
  const table = tableWrap('population-table', ['Year', 'Population (millions)', 'Growth (%)'],
    populationSeries.map((row) => [row.year, row.total.toFixed(1), row.growth === null ? '-' : row.growth.toFixed(2)]), state.populationTable);
  const note = totalMode
    ? 'Source: BPS 2024 population projections. Values in millions of people.'
    : 'Source: BPS 2024 population projections. Growth is the change from the previous year.';

  return `
    ${pageHead('Section 01 / People', 'Population', 'Indonesia passed 280 million people in 2024. The pattern matters as much as the total: growth has slowed, the working-age share is large, and the population is concentrated on a few islands.')}
    ${chartFigure('One hundred years of change in eleven points', 'Annual series, 2014 to 2024', chart, note, controls, { markup: table, button: tableToggle('population-table', state.populationTable) })}
    <div class="two-col">
      <figure class="panel chart-panel">
        <div class="chart-head"><div><h2>Age structure</h2><p class="chart-sub">Share of the national population, 2024</p></div></div>
        ${stackedBar(ageStructure, { aria: 'Age structure of Indonesia in 2024' })}
        <figcaption><span>${stamp('BPS', 2024)} percentages may not sum to 100 because of rounding.</span></figcaption>
      </figure>
      <figure class="panel chart-panel">
        <div class="chart-head"><div><h2>Six largest provinces</h2><p class="chart-sub">Resident population, millions, 2024</p></div></div>
        ${barChart(provinces, { xLabel: 'Millions of people', format: (value) => value.toFixed(0), aria: 'Population of six provinces in 2024' })}
        <figcaption><span>${stamp('BPS', 2024)} Java holds more than half of the national total.</span></figcaption>
      </figure>
    </div>
    <section class="readout panel">
      <h2>What the figures say</h2>
      <p>At 281.2 million people in 2024, Indonesia is the fourth most populous country. Annual growth has settled near one percent, down from above two percent in the 1960s. Around 69 percent of residents are of working age, while just over eight percent are 65 or older.</p>
      <p>West Java alone is home to 50.9 million people, roughly one in six Indonesians. Jakarta, the capital, is sixth on this list by resident population even though its daily commuter population is much larger.</p>
      <p class="fine">${stamp('BPS', 2024)} all figures on this section.</p>
    </section>`;
}

export function economy(state) {
  const gdpMode = state.economyMode === 'gdp';
  const points = gdpSeries.map((row) => ({ year: row.year, value: gdpMode ? row.total : row.perCapita }));
  const chart = lineChart(points, {
    key: 'value',
    yLabel: gdpMode ? 'GDP (trillion current US dollars)' : 'GDP per person (current US dollars)',
    xLabel: 'Year',
    format: (value) => (gdpMode ? value.toFixed(1) : Math.round(value).toLocaleString('en-US')),
    color: gdpMode ? '#0b7a75' : '#dd6847',
    fill: '#dbe6e2',
    aria: gdpMode ? 'GDP in current US dollars, 2014 to 2023' : 'GDP per person, 2014 to 2023',
  });
  const controls = `<div class="tabs" role="group" aria-label="Economy chart measure">
    ${switchButton('economy-mode', 'gdp', 'Total GDP', gdpMode)}
    ${switchButton('economy-mode', 'perCapita', 'GDP per person', !gdpMode)}
  </div>`;
  const table = tableWrap('economy-table', ['Year', 'GDP (trillion US$)', 'GDP per person (US$)'],
    gdpSeries.map((row) => [row.year, row.total.toFixed(3), row.perCapita.toLocaleString('en-US')]), state.economyTable);
  const note = gdpMode
    ? 'Source: World Bank 2023, current US dollars. Totals are shown in trillions.'
    : 'Source: World Bank 2023, current US dollars. Per-person values use the same GDP and population series.';

  return `
    ${pageHead('Section 02 / Output', 'Economy', 'The world\'s largest archipelagic economy combines a large domestic market with commodity exports. These series show the size of output, how it is split between sectors, and the prices people pay.')}
    ${chartFigure('Output recovered, then kept growing', 'Annual series, 2014 to 2023', chart, note, controls, { markup: table, button: tableToggle('economy-table', state.economyTable) })}
    <div class="two-col">
      <figure class="panel chart-panel">
        <div class="chart-head"><div><h2>Sector shares of GDP</h2><p class="chart-sub">Percent of value added, 2024</p></div></div>
        ${barChart(sectors, { xLabel: 'Percent of GDP', format: (value) => `${value.toFixed(1)}%`, domain: [0, 60], aria: 'Sector shares of GDP in 2024' })}
        <figcaption><span>${stamp('BPS', 2024)} services include trade, transport, finance and government.</span></figcaption>
      </figure>
      <div class="panel facts-panel">
        <h2>Living costs and work</h2>
        ${factList(economyFacts)}
        <p class="fine">Month or period is named in each label. Rates are national, not city-level.</p>
      </div>
    </div>
    <section class="readout panel">
      <h2>Reading the series</h2>
      <p>GDP reached 1.37 trillion dollars in 2023, about half again as much as a decade earlier. The 2020 dip was short lived. Measured per person, output passed 4,900 dollars in 2023, still below the levels of many middle-income peers.</p>
      <p>Services now produce just over half of value added. Industry adds a third and agriculture, still employing a large share of workers, contributes about one eighth of output.</p>
      <p class="fine">${stamp('World Bank', 2023)} GDP and income. ${stamp('BPS', 2024)} sectors, prices and labour.</p>
    </section>`;
}

export function education(state) {
  const schoolingPoints = schoolingSeries.map((row) => ({ year: row.year, value: row.years }));
  const chart = lineChart(schoolingPoints, {
    key: 'value', yLabel: 'Years of schooling', xLabel: 'Year',
    format: (value) => value.toFixed(1), aria: 'Mean years of schooling, 2014 to 2023',
  });
  const table = tableWrap('schooling-table', ['Year', 'Mean years of schooling'],
    schoolingSeries.map((row) => [row.year, row.years.toFixed(1)]), state.educationTable);

  return `
    ${pageHead('Section 03 / Learning', 'Education', 'School attendance is close to universal at the primary level. The harder questions are how long students stay in education, and how many reach tertiary study.')}
    ${chartFigure('More years in the classroom', 'Mean years of schooling for people aged 15 and over, 2014 to 2023', chart,
      'Source: BPS 2023 education and social indicators.',
      `<a class="panel-link" href="#/sources">Data notes</a>`, { markup: table, button: tableToggle('schooling-table', state.educationTable) })}
    <div class="two-col">
      <figure class="panel chart-panel">
        <div class="chart-head"><div><h2>Enrollment by level</h2><p class="chart-sub">Gross enrollment ratio, percent, 2023</p></div></div>
        ${barChart(enrollment, { xLabel: 'Percent of age group', format: (value) => `${value.toFixed(1)}%`, domain: [0, 110], labelWidth: 170, aria: 'Enrollment ratios by education level in 2023' })}
        <figcaption><span>${stamp('BPS', 2023)} gross ratios can exceed 100 when students are outside the official age band.</span></figcaption>
      </figure>
      <div class="panel facts-panel">
        <h2>Adult skills</h2>
        ${factList(educationFacts)}
        <p class="fine">Mean years of schooling counts the education of adults, not the years a child is expected to complete.</p>
      </div>
    </div>
    <section class="readout panel">
      <h2>Where the gaps sit</h2>
      <p>Primary enrollment is near complete. By senior secondary school the ratio falls to 86 percent, and by tertiary education to 45 percent. Those two steps are where policy attention usually lands.</p>
      <p>Literacy among adults is close to universal, so the useful measure is no longer whether people can read but how many years of formal study they completed.</p>
      <p class="fine">${stamp('BPS', 2023)} enrollment and schooling. ${stamp('UNESCO', 2022)} literacy. ${stamp('UNDP', 2023)} expected years.</p>
    </section>`;
}

export function health(state) {
  const lifePoints = lifeSeries.map((row) => ({ year: row.year, value: row.years }));
  const mortalityPoints = mortalitySeries.map((row) => ({ year: row.year, value: row.rate }));
  const chart = lineChart(lifePoints, {
    key: 'value', yLabel: 'Years at birth', xLabel: 'Year',
    format: (value) => value.toFixed(1), aria: 'Life expectancy at birth, 2014 to 2023',
  });
  const mortalityChart = lineChart(mortalityPoints, {
    key: 'value', yLabel: 'Deaths per 1,000 live births', xLabel: 'Year',
    format: (value) => value.toFixed(0), color: '#dd6847', fill: '#f3ded5',
    aria: 'Under-five mortality, 2014 to 2023',
  });
  const table = tableWrap('life-table', ['Year', 'Life expectancy (years)', 'Under-five deaths per 1,000'],
    lifeSeries.map((row, index) => [row.year, row.years.toFixed(1), mortalitySeries[index].rate]), state.healthTable);

  return `
    ${pageHead('Section 04 / Wellbeing', 'Health', 'Two long-running measures tell most of the story: people are living longer, and far fewer children die before their fifth birthday. Both moves are visible year by year.')}
    ${chartFigure('Life expectancy gained three years', 'Years expected at birth, 2014 to 2023', chart,
      'Source: BPS 2023 life tables.',
      `<a class="panel-link" href="#/sources">Data notes</a>`, { markup: table, button: tableToggle('life-table', state.healthTable) })}
    <div class="two-col">
      <figure class="panel chart-panel">
        <div class="chart-head"><div><h2>Child survival</h2><p class="chart-sub">Under-five deaths per 1,000 live births, 2014 to 2023</p></div></div>
        ${mortalityChart}
        <figcaption><span>${stamp('UN IGME', 2023)} estimates are revised as new surveys arrive.</span></figcaption>
      </figure>
      <div class="panel facts-panel">
        <h2>Capacity and spending</h2>
        ${factList(healthFacts)}
        <p class="fine">Density figures describe supply, not access. District-level variation is wide.</p>
      </div>
    </div>
    <section class="readout panel">
      <h2>What improved</h2>
      <p>Life expectancy rose from 70.6 years in 2014 to 73.9 years in 2023. Under-five mortality fell from 27 to 20 deaths per 1,000 live births over the same span. The two trends reinforce each other and are the clearest summary of a decade of health progress.</p>
      <p>Inputs remain thin by regional standards: around 0.4 physicians and 1.2 hospital beds per 1,000 people, with current health spending near 3.4 percent of GDP.</p>
      <p class="fine">${stamp('BPS', 2023)} life expectancy. ${stamp('UN IGME', 2023)} child mortality. ${stamp('WHO', 2022)} staffing. ${stamp('World Bank', 2022)} spending.</p>
    </section>`;
}

export function sources() {
  return `
    ${pageHead('Data notes / Every figure', 'Sources and method', 'Each number on this site is tied to a publisher and a year. This page is the full register, so a figure can be checked without hunting through the charts.')}
    <section class="panel table-panel">
      <div class="chart-head"><div><h2>Figure register</h2><p class="chart-sub">Sorted by subject, with the page that uses each figure</p></div></div>
      <div class="table-wrap always-open"><table>
        <thead><tr><th scope="col">Figure</th><th scope="col">Value shown</th><th scope="col">Year</th><th scope="col">Source</th><th scope="col">Used on</th></tr></thead>
        <tbody>${sourceRows.map((row) => `<tr><td>${row.figure}</td><td>${row.value}</td><td>${row.year}</td><td>${row.source}</td><td>${row.used}</td></tr>`).join('')}</tbody>
      </table></div>
    </section>
    <section class="guide-grid" aria-label="Publishers">
      ${sourceGuides.map((guide) => `<article class="panel guide"><h2>${guide.name}</h2><p class="guide-full">${guide.full}</p><p>${guide.scope}</p></article>`).join('')}
    </section>
    <section class="readout panel">
      <h2>How to read these numbers</h2>
      <p>Figures are shown at the precision their publisher uses. National totals may differ from the sum of provinces because of revisions and rounding. Percentages are rounded for display, so a set of shares may add to 99.9 or 100.1.</p>
      <p>Population counts from 2024 are projections based on the 2020 census. GDP and income are current US dollars, not adjusted for inflation or purchasing power. School enrollment ratios are gross measures and can exceed 100 percent.</p>
      <p class="fine">Site edition ${site.edition}, compiled ${site.updated}. No figure on this site is fetched from another origin at run time.</p>
    </section>`;
}

export function missing() {
  return `${pageHead('Not found', 'That page is not here', 'The link may have changed. The section list on this page will take you back to the data.')}
    <section class="explore"><a href="#/"><span>00</span><strong>Overview</strong><small>Key indicators at a glance</small></a>
    <a href="#/population"><span>01</span><strong>Population</strong><small>Size, growth, age and provinces</small></a>
    <a href="#/economy"><span>02</span><strong>Economy</strong><small>GDP, incomes and sector shares</small></a></section>`;
}
