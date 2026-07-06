/* ==========================================================
   HELLFEST — DASHBOARD DATA (données simulées / pédagogique)
   ========================================================== */

const DATA = {
  2026: {
    priority: [
      { key:"satisfaction", label:"Satisfaction globale", value:8.6, unit:"/10", prev:8.2, target:8.0, status:"ok" },
      { key:"attente", label:"Temps d'attente moyen", value:14, unit:" min", prev:19, target:15, status:"ok", inverse:true },
      { key:"depense", label:"Dépense moyenne / festivalier", value:87, unit:" €", prev:79, target:85, status:"ok" },
      { key:"retour", label:"Taux de retour / intention", value:74, unit:" %", prev:71, target:75, status:"warn" },
    ],
    kpis: [
      { name:"NPS", value:62, unit:"", status:"ok" },
      { name:"Fréquentation pic (Mainstage)", value:58200, unit:"", status:"ok" },
      { name:"Taux d'occupation zones", value:83, unit:"%", status:"warn" },
      { name:"Interventions sécurité", value:41, unit:"", status:"ok" },
      { name:"CA restauration", value:1240000, unit:"€", status:"ok" },
      { name:"CA merchandising", value:980000, unit:"€", status:"ok" },
      { name:"Achats cashless / festivalier", value:6.4, unit:"", status:"ok" },
      { name:"Taux de réachat Early Bird", value:38, unit:"%", status:"crit" },
      { name:"Téléchargements app", value:112500, unit:"", status:"ok" },
      { name:"Utilisateurs actifs app", value:76300, unit:"", status:"ok" },
      { name:"Engagement réseaux sociaux", value:5.8, unit:"%", status:"ok" },
    ],
    scenes: { labels:["Mainstage 1","Mainstage 2","Altar","Valley","Warzone","Temple"], data:[58200,49500,31200,27800,24100,19600] },
    revenue: { labels:["Restauration","Merchandising","Boissons","Camping/Parking"], data:[1240000,980000,1510000,410000] },
    funnel: {
      labels:["Visiteurs site", "Vue billetterie", "Ajout panier", "Paiement lancé", "Achat confirmé"],
      data:[850000, 320000, 96000, 61000, 54000]
    },
    satisfactionByDay: {
      labels:["J1 - Jeu","J2 - Ven","J3 - Sam","J4 - Dim"],
      satisfaction:[8.1,8.5,8.9,8.7],
      nps:[54,60,68,62]
    },
    alerts: [
      { level:"crit", title:"Taux de réachat Early Bird faible (38%)", desc:"Sous l'objectif de 45% — relancer la communication avant fermeture de la billetterie.", time:"il y a 12 min" },
      { level:"warn", title:"Taux d'occupation zone Warzone à 91%", desc:"Proche de la capacité max, prévoir régulation des flux.", time:"il y a 27 min" },
      { level:"warn", title:"Intention de revenir en légère baisse sur J4", desc:"74% vs objectif 75% — vérifier retours de fin de festival.", time:"il y a 1 h" },
      { level:"ok", title:"Temps d'attente moyen amélioré", desc:"14 min contre 19 min l'an dernier — bon résultat des nouvelles files RFID.", time:"il y a 2 h" },
    ],
    table: [
      { id:"HF-20261",age:26,ville:"Nantes",jours:4,depense:112,scene:"Mainstage 1",satisfaction:9,nps:70},
      { id:"HF-20262",age:31,ville:"Bordeaux",jours:3,depense:94,scene:"Altar",satisfaction:8,nps:60},
      { id:"HF-20263",age:22,ville:"Lyon",jours:4,depense:76,scene:"Warzone",satisfaction:7,nps:40},
      { id:"HF-20264",age:29,ville:"Paris",jours:2,depense:58,scene:"Valley",satisfaction:9,nps:80},
      { id:"HF-20265",age:35,ville:"Rennes",jours:4,depense:130,scene:"Mainstage 2",satisfaction:8,nps:65},
      { id:"HF-20266",age:24,ville:"Toulouse",jours:1,depense:41,scene:"Temple",satisfaction:6,nps:20},
      { id:"HF-20267",age:27,ville:"Nantes",jours:4,depense:99,scene:"Mainstage 1",satisfaction:9,nps:75},
      { id:"HF-20268",age:33,ville:"Lille",jours:3,depense:88,scene:"Altar",satisfaction:8,nps:55},
    ]
  },

  2025: {
    priority: [
      { key:"satisfaction", label:"Satisfaction globale", value:8.2, unit:"/10", prev:7.9, target:8.0, status:"ok" },
      { key:"attente", label:"Temps d'attente moyen", value:19, unit:" min", prev:22, target:15, status:"warn", inverse:true },
      { key:"depense", label:"Dépense moyenne / festivalier", value:79, unit:" €", prev:73, target:80, status:"warn" },
      { key:"retour", label:"Taux de retour / intention", value:71, unit:" %", prev:69, target:75, status:"warn" },
    ],
    kpis: [
      { name:"NPS", value:55, unit:"", status:"warn" },
      { name:"Fréquentation pic (Mainstage)", value:53100, unit:"", status:"ok" },
      { name:"Taux d'occupation zones", value:88, unit:"%", status:"crit" },
      { name:"Interventions sécurité", value:56, unit:"", status:"warn" },
      { name:"CA restauration", value:1080000, unit:"€", status:"ok" },
      { name:"CA merchandising", value:860000, unit:"€", status:"ok" },
      { name:"Achats cashless / festivalier", value:5.6, unit:"", status:"warn" },
      { name:"Taux de réachat Early Bird", value:33, unit:"%", status:"crit" },
      { name:"Téléchargements app", value:94200, unit:"", status:"ok" },
      { name:"Utilisateurs actifs app", value:61500, unit:"", status:"warn" },
      { name:"Engagement réseaux sociaux", value:4.9, unit:"%", status:"ok" },
    ],
    scenes: { labels:["Mainstage 1","Mainstage 2","Altar","Valley","Warzone","Temple"], data:[53100,44700,28900,25100,26800,17300] },
    revenue: { labels:["Restauration","Merchandising","Boissons","Camping/Parking"], data:[1080000,860000,1360000,380000] },
    funnel: {
      labels:["Visiteurs site", "Vue billetterie", "Ajout panier", "Paiement lancé", "Achat confirmé"],
      data:[710000, 265000, 74000, 46000, 39000]
    },
    satisfactionByDay: {
      labels:["J1 - Jeu","J2 - Ven","J3 - Sam","J4 - Dim"],
      satisfaction:[7.6,8.0,8.4,8.3],
      nps:[46,52,60,58]
    },
    alerts: [
      { level:"crit", title:"Sur-fréquentation zone Warzone (88% capacité)", desc:"Plusieurs pics critiques observés en soirée.", time:"archivé" },
      { level:"crit", title:"Taux de réachat Early Bird faible (33%)", desc:"Communication tardive après le festival.", time:"archivé" },
      { level:"warn", title:"56 interventions sécurité", desc:"Au-dessus de la moyenne des éditions précédentes.", time:"archivé" },
    ],
    table: [
      { id:"HF-20251",age:25,ville:"Nantes",jours:4,depense:98,scene:"Mainstage 1",satisfaction:8,nps:60},
      { id:"HF-20252",age:30,ville:"Bordeaux",jours:3,depense:84,scene:"Altar",satisfaction:7,nps:45},
      { id:"HF-20253",age:21,ville:"Lyon",jours:4,depense:69,scene:"Warzone",satisfaction:6,nps:20},
      { id:"HF-20254",age:28,ville:"Paris",jours:2,depense:52,scene:"Valley",satisfaction:8,nps:65},
    ]
  }
};

let currentYear = 2026;
let charts = {};

const fmt = (n, unit="") => {
  if (unit === "€") return n.toLocaleString("fr-FR") + " €";
  if (Number.isInteger(n)) return n.toLocaleString("fr-FR") + unit;
  return n.toLocaleString("fr-FR", {maximumFractionDigits:1}) + unit;
};

function statusPill(status){
  const map = { ok:["Sain","ok"], warn:["À surveiller","warn"], crit:["Critique","crit"] };
  const [label, cls] = map[status];
  return `<span class="tag-pill ${cls}">${label}</span>`;
}

function renderPriority(d){
  const el = document.getElementById("priorityGrid");
  el.innerHTML = d.priority.map(k => {
    const diff = k.inverse ? (k.prev - k.value) : (k.value - k.prev);
    const pct = ((diff / k.prev) * 100).toFixed(1);
    const up = diff >= 0;
    return `
      <div class="pcard ${k.status}">
        <div class="label">${k.label}</div>
        <div class="value">${fmt(k.value, k.unit)}</div>
        <div class="delta ${up ? 'up':'down'}">${up?'▲':'▼'} ${Math.abs(pct)}% vs N-1</div>
        <div class="target">Objectif : ${fmt(k.target, k.unit)}</div>
      </div>`;
  }).join("");

  const worst = d.priority.some(k=>k.status==="crit") ? "crit" : d.priority.some(k=>k.status==="warn") ? "warn" : "ok";
  document.getElementById("globalStatus").outerHTML = `<span id="globalStatus" class="tag-pill ${worst}">${worst==='ok'?'Sain':worst==='warn'?'Vigilance':'Critique'}</span>`;
}

function renderKpiGrid(d){
  const el = document.getElementById("kpiGrid");
  el.innerHTML = d.kpis.map(k => `
    <div class="kcard">
      <div class="khead">
        <span class="kname">${k.name}</span>
        <span class="kdot ${k.status}"></span>
      </div>
      <div class="kval">${fmt(k.value, k.unit)}</div>
    </div>`).join("");
}

function renderAlerts(d){
  const el = document.getElementById("alertsList");
  const icon = { ok:"✅", warn:"⚠️", crit:"🚨" };
  el.innerHTML = d.alerts.map(a => `
    <div class="alert-row ${a.level}">
      <div class="alert-icon">${icon[a.level]}</div>
      <div class="alert-body">
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
      </div>
      <div class="alert-time">${a.time}</div>
    </div>`).join("");
}

const FUNNEL_RAMP = ["#f3d3d7","#e2a3ac","#cf7683","#b84a56","#9c2435"];

function renderFunnelTable(d){
  const el = document.getElementById("funnelTableBody");
  const top = d.funnel.data[0];
  el.innerHTML = d.funnel.labels.map((label, i) => {
    const val = d.funnel.data[i];
    const pctOfTop = ((val / top) * 100).toFixed(1);
    const prev = i === 0 ? null : d.funnel.data[i-1];
    const drop = i === 0 ? "—" : `-${(100 - (val/prev*100)).toFixed(1)}%`;
    const dropClass = i === 0 ? "" : "drop-neg";
    return `<tr>
      <td>${label}</td>
      <td>${fmt(val)}</td>
      <td>${pctOfTop}%</td>
      <td class="${dropClass}">${drop}</td>
    </tr>`;
  }).join("");

  const globalConv = ((d.funnel.data[d.funnel.data.length-1] / top) * 100).toFixed(1);
  document.getElementById("funnelConv").textContent = `Taux de conversion global : ${globalConv}%`;
}

function renderFunnelChart(d){
  charts.funnel = new Chart(document.getElementById("chartFunnel"), {
    type:"bar",
    data:{
      labels:d.funnel.labels,
      datasets:[{ data:d.funnel.data, backgroundColor:FUNNEL_RAMP, borderRadius:0 }]
    },
    options:{
      indexAxis:"y",
      plugins:{
        legend:{display:false},
        tooltip:{ callbacks:{ label:(ctx)=> fmt(ctx.parsed.x) } }
      },
      scales:{
        x:{ticks:{color:AXIS_COLOR}, grid:{color:GRID_COLOR}},
        y:{ticks:{color:AXIS_COLOR}, grid:{display:false}}
      }
    }
  });
}

function renderTable(d){
  const el = document.getElementById("dataTableBody");
  el.innerHTML = d.table.map(r => `
    <tr>
      <td>${r.id}</td><td>${r.age}</td><td>${r.ville}</td><td>${r.jours}</td>
      <td>${r.depense} €</td><td>${r.scene}</td><td>${r.satisfaction}/10</td><td>${r.nps}</td>
    </tr>`).join("");
}

const PALETTE = ["#a3182b","#b3672b","#7a9b5e","#8c8378","#d1445a","#5c5450"];
const AXIS_COLOR = "#9b9188";
const GRID_COLOR = "#3a3336";
const MONO_FONT = "'IBM Plex Mono', monospace";

function destroyCharts(){
  Object.values(charts).forEach(c => c && c.destroy());
  charts = {};
}

function renderCharts(d){
  destroyCharts();

  Chart.defaults.font.family = MONO_FONT;

  charts.scenes = new Chart(document.getElementById("chartScenes"), {
    type:"bar",
    data:{
      labels:d.scenes.labels,
      datasets:[{ label:"Pic de fréquentation", data:d.scenes.data, backgroundColor:"#a3182b", borderRadius:0 }]
    },
    options:{
      plugins:{legend:{display:false}},
      scales:{
        x:{ticks:{color:AXIS_COLOR}, grid:{display:false}},
        y:{ticks:{color:AXIS_COLOR}, grid:{color:GRID_COLOR}}
      }
    }
  });

  charts.revenue = new Chart(document.getElementById("chartRevenue"), {
    type:"doughnut",
    data:{
      labels:d.revenue.labels,
      datasets:[{ data:d.revenue.data, backgroundColor:PALETTE, borderColor:"#1b181b", borderWidth:3 }]
    },
    options:{ plugins:{legend:{position:"bottom", labels:{color:AXIS_COLOR, boxWidth:10, font:{size:11}}}} }
  });

  charts.satisfaction = new Chart(document.getElementById("chartSatisfaction"), {
    type:"line",
    data:{
      labels:d.satisfactionByDay.labels,
      datasets:[
        { label:"Satisfaction /10", data:d.satisfactionByDay.satisfaction, borderColor:"#b3672b", backgroundColor:"rgba(179,103,43,.15)", fill:true, tension:.35, yAxisID:"y" },
        { label:"NPS", data:d.satisfactionByDay.nps, borderColor:"#7a9b5e", backgroundColor:"rgba(122,155,94,.12)", fill:true, tension:.35, yAxisID:"y1" }
      ]
    },
    options:{
      plugins:{legend:{labels:{color:AXIS_COLOR}}},
      scales:{
        x:{ticks:{color:AXIS_COLOR}, grid:{display:false}},
        y:{position:"left", min:0, max:10, ticks:{color:AXIS_COLOR}, grid:{color:GRID_COLOR}},
        y1:{position:"right", min:0, max:100, ticks:{color:AXIS_COLOR}, grid:{display:false}}
      }
    }
  });

  renderFunnelChart(d);

  const cur = DATA[2026], prev = DATA[2025];
  charts.compare = new Chart(document.getElementById("chartCompare"), {
    type:"bar",
    data:{
      labels:["Satisfaction (x10)","Attente (min)","Dépense (€)","Retour (%)"],
      datasets:[
        { label:"2025", data:[prev.priority[0].value*10, prev.priority[1].value, prev.priority[2].value, prev.priority[3].value], backgroundColor:"#5c5450" },
        { label:"2026", data:[cur.priority[0].value*10, cur.priority[1].value, cur.priority[2].value, cur.priority[3].value], backgroundColor:"#a3182b" }
      ]
    },
    options:{
      plugins:{legend:{labels:{color:AXIS_COLOR}}},
      scales:{
        x:{ticks:{color:AXIS_COLOR}, grid:{display:false}},
        y:{ticks:{color:AXIS_COLOR}, grid:{color:GRID_COLOR}}
      }
    }
  });
}

function render(year){
  currentYear = year;
  const d = DATA[year];
  document.getElementById("editionYear").textContent = year;
  renderPriority(d);
  renderKpiGrid(d);
  renderFunnelTable(d);
  renderAlerts(d);
  renderTable(d);
  renderCharts(d);
}

document.querySelectorAll(".ed-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".ed-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render(parseInt(btn.dataset.year, 10));
  });
});

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    document.getElementById(item.dataset.section).scrollIntoView({behavior:"smooth", block:"start"});
  });
});

render(2026);
