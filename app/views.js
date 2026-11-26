// views.js — one renderer per page. Each view returns HTML and, where the
// page has working controls, a mount() that wires them up after insertion.
import { KEY_INDICATORS, SERIES, SECTORS, AGE_GROUPS, PROVINCES, INDICATORS, RELEASES, TRADE, META } from './data.js';
import { lineChart, barChart, donutChart, pyramidChart, sparkline } from './charts.js';

function fmt(v, format) {
  if (format === '2dp') return v.toFixed(2);
  if (format === '1dp') return v.toFixed(1);
  return Math.round(v).toLocaleString('en-US');
}

function indicatorCard(k) {
  return `<article class="kcard">
    <h3>${k.label}</h3>
    <p class="kval">${fmt(k.value, k.format)} <span class="kunit">${k.unit}</span></p>
    <p class="ksub">${k.year} · ${k.source}</p>
    <p class="kchg">${k.change}</p>
  </article>`;
}

function sourceLine(source, year) {
  return `<p class="src">Source: ${source}, ${year}. ${META.note}</p>`;
}

export const homeView = {
  render() {
    const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
    return `<section class="hero">
      <p class="eyebrow">Indonesia · National statistics · 2024</p>
      <h1>Indonesia in numbers</h1>
      <p class="lede">Population, economy, provinces and everyday life — the figures a country runs on, in one place, with every number sourced and dated.</p>
      <p class="hero-links"><a class="btn" href="#/indicators">Browse all indicators</a> <a class="btn ghost" href="#/population">Population</a> <a class="btn ghost" href="#/economy">Economy</a></p>
    </section>
    <section><h2>At a glance</h2><div class="grid kgrid">${KEY_INDICATORS.map(indicatorCard).join('')}</div></section>
    <section class="duo">
      <div><h2>Population, 2015–2024</h2>${lineChart(SERIES.population, { label: 'Population of Indonesia, 2015 to 2024', unit: 'm' })}${sourceLine('BPS', 2024)}</div>
      <div><h2>Real GDP growth, 2015–2024</h2>${lineChart(SERIES.gdpGrowth, { label: 'Real GDP growth of Indonesia, 2015 to 2024', unit: '%' })}${sourceLine('BPS', 2024)}</div>
    </section>
    <section class="duo">
      <div><h2>Latest releases</h2><ul class="releases">${RELEASES.map((r) => `<li><span class="rdate">${r.date}</span><a href="${r.link}"><strong>${r.title}</strong></a><p>${r.text}</p></li>`).join('')}</ul></div>
      <div><h2>Largest provinces</h2><ol class="toplist">${top.map((p) => `<li><a href="#/provinces">${p.name}</a><span>${p.pop.toFixed(2)} million</span></li>`).join('')}</ol>
      <p><a href="#/provinces">All 38 provinces →</a></p>
      <h2>Economy at a glance</h2><p>GDP by sector, 2024 — manufacturing is the largest single sector at 18.9% of GDP, followed by trade at 12.9% and agriculture at 12.5%.</p><p><a href="#/economy">Explore the economy →</a></p></div>
    </section>`;
  },
};

export const indicatorsView = {
  render() {
    return `<section><h1>All indicators</h1>
    <p class="lede">Every headline indicator in one table. Search by name, filter by theme, or sort a column. Each row names its source and year.</p>
    <div class="controls"><label>Search <input id="ind-search" type="search" placeholder="e.g. inflation, poverty…" aria-label="Search indicators"></label>
    <div class="chips" role="group" aria-label="Filter by theme">
      <button data-cat="All" class="chip on">All</button><button data-cat="People" class="chip">People</button><button data-cat="Economy" class="chip">Economy</button><button data-cat="Society" class="chip">Society</button>
    </div></div>
    <p id="ind-count" class="count" aria-live="polite"></p>
    <div class="table-wrap"><table id="ind-table"><thead><tr><th><button data-sort="name">Indicator</button></th><th><button data-sort="value">Value</button></th><th><button data-sort="year">Year</button></th><th>Source</th><th>Trend, 2015–2024</th></tr></thead><tbody></tbody></table></div>
    ${sourceLine('BPS, World Bank, Bank Indonesia, APJII', 2024)}</section>`;
  },
  mount(root) {
    const tbody = root.querySelector('#ind-table tbody');
    const count = root.querySelector('#ind-count');
    let cat = 'All', q = '', sortKey = 'name', sortDir = 1;
    function draw() {
      let rows = INDICATORS.filter((d) => (cat === 'All' || d.category === cat) && d.name.toLowerCase().includes(q));
      rows = [...rows].sort((a, b) => {
        if (sortKey === 'year') return (a.year - b.year) * sortDir;
        return String(a[sortKey]).localeCompare(String(b[sortKey])) * sortDir;
      });
      count.textContent = `${rows.length} of ${INDICATORS.length} indicators`;
      tbody.innerHTML = rows.map((d) => `<tr><td>${d.name}</td><td><strong>${d.value}</strong></td><td>${d.year}</td><td>${d.source}</td><td>${sparkline(d.spark)}</td></tr>`).join('') ||
        '<tr><td colspan="5">No indicator matches that search.</td></tr>';
    }
    root.querySelector('#ind-search').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
    root.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
      root.querySelectorAll('.chip').forEach((x) => x.classList.remove('on'));
      b.classList.add('on'); cat = b.dataset.cat; draw();
    }));
    root.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
      if (sortKey === b.dataset.sort) sortDir *= -1; else { sortKey = b.dataset.sort; sortDir = 1; }
      draw();
    }));
    draw();
  },
};

export const populationView = {
  render() {
    const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10).map((p) => ({ name: p.name, value: p.pop }));
    return `<section><h1>Population</h1>
    <p class="lede">283.5 million people in 2024, growing 0.8% a year. Java holds 55.9% of them on 6.6% of the land; the median age is 30.5.</p>
    <div class="duo"><div><h2>Population, 2015–2024</h2>${lineChart(SERIES.population, { label: 'Population of Indonesia, 2015 to 2024', unit: 'm' })}${sourceLine('BPS', 2024)}</div>
    <div><h2>Age structure, 2024</h2>${pyramidChart(AGE_GROUPS)}<p class="src">Share of total population, %. Source: BPS, 2024 (rounded).</p></div></div>
    <section><h2>Largest provinces by population</h2>${barChart(top, { valueSuffix: 'm' })}${sourceLine('BPS', 2024)}</section>
    <section><h2>Age groups at a glance</h2><p>Children under 15 are 23.9% of the population, people 15–64 are 69.1%, and people 65 and over are 7.0%. The working-age share is still rising, which is why the economy can grow faster than the population.</p>
    <p><a href="#/provinces">See every province →</a></p></section></section>`;
  },
};

export const economyView = {
  render() {
    const legend = SECTORS.map((s, i) => `<li><span class="sw" style="background:${['#0b6b5e', '#c98a1b', '#3d7ea6', '#7a5a9e', '#b4552d', '#4d8a3d', '#8a6d3b', '#54677a', '#a03d5c', '#2f7d6d', '#96865a'][i % 11]}"></span>${s.name}<span>${s.share.toFixed(1)}%</span></li>`).join('');
    return `<section><h1>Economy</h1>
    <p class="lede">GDP of US$ 1,396 billion in 2024, growing 5.03% in real terms. Inflation ended the year at 1.57% and the trade surplus was US$ 31.0 billion.</p>
    <div class="duo"><div><h2>GDP by sector, 2024</h2>${donutChart(SECTORS)}<ul class="legend">${legend}</ul>${sourceLine('BPS', 2024)}</div>
    <div><h2>Real GDP growth, 2015–2024</h2>${lineChart(SERIES.gdpGrowth, { label: 'Real GDP growth, 2015 to 2024', unit: '%' })}${sourceLine('BPS', 2024)}
    <h2>Inflation, 2015–2024</h2>${lineChart(SERIES.inflation, { color: '#b4552d', label: 'Inflation, 2015 to 2024', unit: '%' })}${sourceLine('BPS', 2024)}</div></div>
    <section><h2>Trade with top partners, 2024 (US$ billion)</h2>
    <div class="table-wrap"><table><thead><tr><th>Partner</th><th>Exports to</th><th>Imports from</th><th>Balance</th></tr></thead>
    <tbody>${TRADE.map((t) => `<tr><td>${t.partner}</td><td>${t.exports.toFixed(1)}</td><td>${t.imports.toFixed(1)}</td><td>${(t.exports - t.imports).toFixed(1)}</td></tr>`).join('')}</tbody></table></div>
    ${sourceLine('BPS', 2024)}</section>
    <section><h2>Unemployment, 2015–2024</h2>${lineChart(SERIES.unemployment, { color: '#3d7ea6', label: 'Unemployment rate, 2015 to 2024', unit: '%' })}${sourceLine('BPS, Aug 2024', 2024)}</section></section>`;
  },
};

export const provincesView = {
  render() {
    return `<section><h1>Provinces</h1>
    <p class="lede">All 38 provinces. Sort any column, search by name, or select a province to see its figures. Density is people per km², computed from the population and area shown.</p>
    <div class="controls"><label>Search <input id="prov-search" type="search" placeholder="e.g. Jawa, Papua…" aria-label="Search provinces"></label></div>
    <div id="prov-detail" class="detail" aria-live="polite"><p>Select a province below to see its figures.</p></div>
    <div class="table-wrap"><table id="prov-table"><thead><tr><th><button data-sort="name">Province</button></th><th><button data-sort="pop">Population (m)</button></th><th><button data-sort="area">Area (km²)</button></th><th><button data-sort="density">Density (/km²)</button></th></tr></thead><tbody></tbody></table></div>
    ${sourceLine('BPS', 2024)}</section>`;
  },
  mount(root) {
    const tbody = root.querySelector('#prov-table tbody');
    const detail = root.querySelector('#prov-detail');
    let q = '', sortKey = 'pop', sortDir = -1;
    const rows = () => PROVINCES.map((p) => ({ ...p, density: (p.pop * 1e6) / p.area }));
    function draw() {
      let list = rows().filter((p) => p.name.toLowerCase().includes(q));
      list = [...list].sort((a, b) => (sortKey === 'name' ? String(a.name).localeCompare(String(b.name)) : a[sortKey] - b[sortKey]) * sortDir);
      tbody.innerHTML = list.map((p, i) => `<tr data-name="${p.name}"><td><strong>${p.name}</strong></td><td>${p.pop.toFixed(2)}</td><td>${Math.round(p.area).toLocaleString('en-US')}</td><td>${Math.round(p.density).toLocaleString('en-US')}</td></tr>`).join('') ||
        '<tr><td colspan="4">No province matches that search.</td></tr>';
      tbody.querySelectorAll('tr[data-name]').forEach((tr) => tr.addEventListener('click', () => {
        const p = rows().find((x) => x.name === tr.dataset.name);
        const share = ((p.pop / 283.5) * 100).toFixed(1);
        detail.innerHTML = `<h2>${p.name}</h2><p><strong>${p.pop.toFixed(2)} million</strong> people on <strong>${Math.round(p.area).toLocaleString('en-US')} km²</strong> — <strong>${Math.round(p.density).toLocaleString('en-US')} people per km²</strong>, ${share}% of Indonesia’s population (BPS, 2024).</p>`;
        detail.scrollIntoView({ block: 'nearest' });
      }));
    }
    root.querySelector('#prov-search').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
    root.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
      if (sortKey === b.dataset.sort) sortDir *= -1; else { sortKey = b.dataset.sort; sortDir = sortKey === 'name' ? 1 : -1; }
      draw();
    }));
    draw();
  },
};

export const dataView = {
  render() {
    return `<section><h1>Data &amp; sources</h1>
    <p class="lede">Every figure on this site names its source and year. NusaStat republishes headline figures; it collects nothing and sends nothing anywhere — the site makes no network request at all.</p>
    <h2>Sources</h2>
    <ul class="sources">
      <li><strong>BPS — Statistics Indonesia.</strong> Population, GDP growth, inflation, unemployment, poverty, age structure, provinces, trade. 2024 releases.</li>
      <li><strong>World Bank.</strong> GDP in US dollars and GDP per capita, 2024.</li>
      <li><strong>Bank Indonesia.</strong> Foreign exchange reserves, policy rate and exchange rate, December 2024.</li>
      <li><strong>APJII.</strong> Internet users, 2024. <strong>GSMA (estimate).</strong> Mobile subscriptions, 2024.</li>
      <li><strong>Ministry of Energy and Mineral Resources.</strong> Household access to electricity, 2024.</li>
    </ul>
    <h2>How the figures are shown</h2>
    <p>Values are rounded for display; totals may differ by 0.1 from the sum of rounded parts. Province density is computed from the population and area shown. Age shares are rounded percentages. Where a source publishes a range, the site uses the headline figure and says so on the page.</p>
    <h2>Download the data</h2>
    <p>All indicators and provinces as one CSV file, built in your browser from the same data this site shows — no server involved.</p>
    <p><button id="csv-btn" class="btn" type="button">Download data as CSV</button> <span id="csv-msg" aria-live="polite"></span></p>
    <h2>About NusaStat</h2>
    <p>NusaStat is an independent statistics site built for readers: students, journalists, businesses and anyone who needs Indonesia’s numbers without wading through PDFs. It is not affiliated with BPS or any government body.</p></section>`;
  },
  mount(root) {
    root.querySelector('#csv-btn').addEventListener('click', () => {
      const lines = ['indicator,value,year,source', ...INDICATORS.map((d) => `"${d.name}","${d.value}",${d.year},"${d.source}"`),
        '', 'province,population_million,area_km2', ...PROVINCES.map((p) => `"${p.name}",${p.pop},${p.area}`)];
      const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'nusastat-indonesia-2024.csv';
      a.click();
      URL.revokeObjectURL(a.href);
      root.querySelector('#csv-msg').textContent = `Downloaded ${INDICATORS.length + PROVINCES.length} rows as nusastat-indonesia-2024.csv.`;
    });
  },
};
