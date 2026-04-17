// Chart configuration and instances
const chartDefaults = {
  responsive: true,
  maintainAspectRatio: false,
  resizeDelay: 150,
  animation: { duration: 500 },
  plugins: {
    legend: {
      labels: {
        color: "#8890b0",
        font: { family: "DM Mono", size: 11 },
      },
    },
  },
  scales: {
    x: {
      ticks: { color: "#8890b0", font: { family: "DM Mono", size: 10 } },
      grid: { color: "rgba(201,168,76,0.07)" },
    },
    y: {
      ticks: { color: "#8890b0", font: { family: "DM Mono", size: 10 } },
      grid: { color: "rgba(201,168,76,0.07)" },
    },
  },
};

let dashChartInst,
  revenueChartInst,
  quarterChartInst,
  opexChartInst,
  marketChartInst,
  tamChartInst;

// Set active navigation link based on current page
document.addEventListener("DOMContentLoaded", function () {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // Initialize charts if on relevant pages
  if (currentPage === "dashboard.html") {
    setTimeout(initDashChart, 100);
  }
  if (currentPage === "report.html") {
    setTimeout(initReportCharts, 100);
  }

  setupCompanyLookup();
  setupChatWidget();
});

const companyLookupData = {
  "Naspers Ltd": {
    sector: "Media & Technology · JSE",
    valuation: "R560B market cap",
    signal: "Strong Buy · 86/100",
  },
  "MTN Group": {
    sector: "Telecommunications · JSE",
    valuation: "R190B market cap",
    signal: "Watch · 74/100",
  },
  "Shoprite Holdings": {
    sector: "Retail · JSE",
    valuation: "R170B market cap",
    signal: "Hold · 69/100",
  },
  "Sasol Ltd": {
    sector: "Energy & Chemicals · JSE",
    valuation: "R120B market cap",
    signal: "Caution · 52/100",
  },
};

let companyLookupTimers = [];

function clearLookupTimers() {
  companyLookupTimers.forEach((timerId) => clearTimeout(timerId));
  companyLookupTimers = [];
}

function setupCompanyLookup() {
  const modal = document.getElementById("company-modal");
  if (!modal) return;

  const rows = document.querySelectorAll(".company-row[data-company]");
  rows.forEach((row) => {
    row.addEventListener("click", () => {
      const company = row.getAttribute("data-company");
      if (company) openCompanyLookup(company);
    });
  });
}

function closeCompanyLookup() {
  clearLookupTimers();
  const modal = document.getElementById("company-modal");
  if (modal) modal.classList.remove("open");
}

function openCompanyLookup(companyName) {
  const modal = document.getElementById("company-modal");
  if (!modal) return;

  clearLookupTimers();

  const title = document.getElementById("lookup-company-name");
  const steps = document.querySelectorAll(".company-search-step");
  const summary = document.getElementById("lookup-summary");
  const sector = document.getElementById("lookup-sector");
  const valuation = document.getElementById("lookup-valuation");
  const signal = document.getElementById("lookup-signal");

  if (title) title.textContent = companyName;
  steps.forEach((step) => step.classList.remove("done"));
  if (summary) summary.style.display = "none";

  modal.classList.add("open");

  const info = companyLookupData[companyName] || {
    sector: "Cross-industry target",
    valuation: "Pending live estimate",
    signal: "Preliminary signal ready",
  };

  const stepDelays = [450, 1100, 1700, 2300];
  stepDelays.forEach((delay, idx) => {
    const timerId = setTimeout(() => {
      if (steps[idx]) steps[idx].classList.add("done");
      if (idx === stepDelays.length - 1) {
        if (sector) sector.textContent = info.sector;
        if (valuation) valuation.textContent = info.valuation;
        if (signal) signal.textContent = info.signal;
        if (summary) summary.style.display = "grid";
      }
    }, delay);
    companyLookupTimers.push(timerId);
  });
}

function viewLookupReport() {
  location.href = "../report/report.html";
}

function startCompanyLookupFromSearch() {
  const input = document.getElementById("company-search");
  if (!input) return;
  const companyName = input.value.trim() || "Custom Target Company";
  openCompanyLookup(companyName);
}

// Login tabs
function switchLoginTab(el, formId) {
  document
    .querySelectorAll(".login-tab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  document.getElementById("signin-form").style.display = "none";
  document.getElementById("signup-form").style.display = "none";
  document.getElementById(formId).style.display = "block";
}

function switchLoginTabByName(formId) {
  const tabs = document.querySelectorAll(".login-tab");
  tabs.forEach((t) => t.classList.remove("active"));
  tabs[0].classList.add("active");
  document.getElementById("signin-form").style.display = "block";
  document.getElementById("signup-form").style.display = "none";
}

// Report navigation scroll
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  document
    .querySelectorAll(".report-nav-item")
    .forEach((i) => i.classList.remove("active"));
  event.target.classList.add("active");
}

// Investment calculator
function calcInvestment() {
  const amts = {
    $500M: 500,
    $1B: 1000,
    $2B: 2000,
    "$2.5B (full acquisition)": 2500,
  };
  const holds = { "3 years": 3, "5 years": 5, "7 years": 7, "10 years": 10 };
  const cagrs = {
    "Bear (20% CAGR)": 0.2,
    "Base (35% CAGR)": 0.35,
    "Bull (50% CAGR)": 0.5,
  };
  const multiples = { "5x ARR": 5, "7x ARR": 7, "10x ARR": 10 };

  const amt = amts[document.getElementById("inv-amount").value] || 1000;
  const hold = holds[document.getElementById("inv-hold").value] || 5;
  const cagr = cagrs[document.getElementById("inv-scenario").value] || 0.35;
  const mult = multiples[document.getElementById("inv-exit").value] || 7;

  const baseARR = 340;
  const exitARR = baseARR * Math.pow(1 + cagr, hold);
  const exitVal = exitARR * mult;
  const moic = (exitVal / amt).toFixed(1);

  document.getElementById("out-entry").textContent =
    amt >= 1000 ? `$${(amt / 1000).toFixed(1)}B` : `$${amt}M`;
  document.getElementById("out-exit").textContent =
    exitVal >= 1000
      ? `$${(exitVal / 1000).toFixed(1)}B`
      : `$${exitVal.toFixed(0)}M`;
  document.getElementById("out-moic").textContent = `${moic}x`;
}

// Chatbot
const companyInsights = {
  naspers: {
    reply:
      "Naspers screens as a strong core holding for South African portfolios, with diversified digital earnings and healthy look-through cash generation.",
  },
  mtn: {
    reply:
      "MTN Group offers strong regional telecom exposure, with upside from fintech monetisation and moderate regulatory risk across markets.",
  },
  shoprite: {
    reply:
      "Shoprite remains a defensive retail compounder with durable cash flow, but margin pressure from logistics and consumer stress should be monitored.",
  },
  sasol: {
    reply:
      "Sasol has valuation upside, but earnings sensitivity to commodity cycles and energy transition risk keeps the profile in cautious territory.",
  },
  discovery: {
    reply:
      "Discovery has resilient insurance economics and high-quality data assets, with growth tied to health platform expansion and retention execution.",
  },
};

const botReplies = {
  default:
    "Happy to help. Share a company name and I’ll return a quick AI-style diligence snapshot with growth, valuation signal, and key risks.",
  valuation:
    "For valuation, I compare ARR/revenue multiples, growth quality, margin profile, and peer dispersion before giving a confidence range.",
  churn:
    "I can break churn into logo churn vs revenue churn and flag whether expansion revenue is masking retention weakness.",
  revenue:
    "I’ll map growth trend, seasonality, and concentration risk to see whether current momentum is repeatable.",
  risk: "Top risk scan includes concentration, regulatory exposure, litigation signals, and competitive pressure from category leaders.",
  competitor:
    "I can benchmark against direct and adjacent competitors by growth, margin, product moat, and pricing power.",
};

function getChatElements() {
  const widgetInput = document.getElementById("widget-chat-input");
  const widgetMessages = document.getElementById("widget-chat-messages");
  if (widgetInput && widgetMessages) {
    return { input: widgetInput, messages: widgetMessages };
  }
  const inlineInput = document.getElementById("chat-input");
  const inlineMessages = document.getElementById("chat-messages");
  return { input: inlineInput, messages: inlineMessages };
}

function appendChatMessage(messagesEl, sender, text, role) {
  if (!messagesEl) return;
  messagesEl.innerHTML += `<div class="chat-msg ${role}"><div class="chat-sender">${sender}</div><div class="chat-bubble">${text}</div></div>`;
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function resolveReply(message) {
  const lower = message.toLowerCase();

  const companyKey = Object.keys(companyInsights).find((key) =>
    lower.includes(key)
  );
  if (companyKey) return companyInsights[companyKey].reply;

  if (
    lower.includes("valuat") ||
    lower.includes("price") ||
    lower.includes("worth")
  )
    return botReplies.valuation;
  if (lower.includes("churn") || lower.includes("retention"))
    return botReplies.churn;
  if (lower.includes("revenue") || lower.includes("arr") || lower.includes("growth"))
    return botReplies.revenue;
  if (lower.includes("risk")) return botReplies.risk;
  if (lower.includes("compet") || lower.includes("rival"))
    return botReplies.competitor;

  return botReplies.default;
}

function setupChatWidget() {
  const panel = document.getElementById("chat-widget-panel");
  const messages = document.getElementById("widget-chat-messages");
  if (!panel || !messages) return;
  if (messages.dataset.ready === "1") return;
  messages.dataset.ready = "1";
  appendChatMessage(
    messages,
    "MIQ Analyst",
    "Hi — I’m your AI diligence assistant. Ask me about a company and I’ll give you a fast snapshot.",
    "ai"
  );
}

function toggleChatWidget(forceOpen) {
  const panel = document.getElementById("chat-widget-panel");
  if (!panel) return;
  const open = typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("open");
  panel.classList.toggle("open", open);
}

function sendChat() {
  const { input, messages } = getChatElements();
  if (!input || !messages) return;

  const msg = input.value.trim();
  if (!msg) return;

  appendChatMessage(messages, "You", msg, "user");
  const reply = resolveReply(msg);

  setTimeout(() => {
    appendChatMessage(messages, "MIQ Analyst", reply, "ai");
  }, 420);

  input.value = "";
}

function handleChatKey(e) {
  if (e.key === "Enter") sendChat();
}

// Charts
function initDashChart() {
  const ctx = document.getElementById("dashChart");
  if (!ctx) return;
  if (dashChartInst) dashChartInst.destroy();
  dashChartInst = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
      datasets: [
        {
          label: "Avg Deal Score",
          data: [62, 65, 68, 70, 72, 71.4],
          borderColor: "#c9a84c",
          backgroundColor: "rgba(201,168,76,0.08)",
          tension: 0.4,
          fill: true,
          pointBackgroundColor: "#c9a84c",
        },
      ],
    },
    options: {
      ...chartDefaults,
      scales: {
        x: chartDefaults.scales.x,
        y: chartDefaults.scales.y,
      },
    },
  });
}

function initReportCharts() {
  // Revenue chart
  const rc = document.getElementById("revenueChart");
  if (rc) {
    if (revenueChartInst) revenueChartInst.destroy();
    revenueChartInst = new Chart(rc, {
      type: "bar",
      data: {
        labels: ["FY 2021", "FY 2022", "FY 2023", "FY 2024E"],
        datasets: [
          {
            label: "Revenue ($M)",
            data: [72.4, 138.6, 241.3, 340.2],
            backgroundColor: "rgba(201,168,76,0.7)",
            borderColor: "#c9a84c",
            borderWidth: 1,
          },
          {
            label: "Gross Profit ($M)",
            data: [52.8, 103.4, 186.2, 265.4],
            backgroundColor: "rgba(45,122,79,0.6)",
            borderColor: "#4aad74",
            borderWidth: 1,
          },
        ],
      },
      options: {
        ...chartDefaults,
        scales: {
          x: chartDefaults.scales.x,
          y: chartDefaults.scales.y,
        },
      },
    });
  }

  // Quarterly
  const qc = document.getElementById("quarterChart");
  if (qc) {
    if (quarterChartInst) quarterChartInst.destroy();
    quarterChartInst = new Chart(qc, {
      type: "line",
      data: {
        labels: ["Q1", "Q2", "Q3", "Q4"],
        datasets: [
          {
            label: "Revenue ($M)",
            data: [72, 80, 90, 98],
            borderColor: "#c9a84c",
            backgroundColor: "rgba(201,168,76,0.1)",
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#c9a84c",
          },
        ],
      },
      options: {
        ...chartDefaults,
        scales: {
          x: chartDefaults.scales.x,
          y: chartDefaults.scales.y,
        },
        plugins: { legend: { display: false } },
      },
    });
  }

  // Opex Donut
  const oc = document.getElementById("opexChart");
  if (oc) {
    if (opexChartInst) opexChartInst.destroy();
    opexChartInst = new Chart(oc, {
      type: "doughnut",
      data: {
        labels: ["R&D", "Sales & Mktg", "G&A", "COGS"],
        datasets: [
          {
            data: [38, 32, 14, 16],
            backgroundColor: [
              "rgba(201,168,76,0.8)",
              "rgba(45,122,79,0.7)",
              "rgba(74,78,106,0.8)",
              "rgba(184,74,47,0.7)",
            ],
            borderColor: "#2a2d3e",
            borderWidth: 2,
          },
        ],
      },
      options: {
        ...chartDefaults,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: "#8890b0", font: { family: "DM Mono", size: 10 } },
          },
        },
      },
    });
  }

  // Market share
  const ms = document.getElementById("marketShareChart");
  if (ms) {
    if (marketChartInst) marketChartInst.destroy();
    marketChartInst = new Chart(ms, {
      type: "doughnut",
      data: {
        labels: ["HashiCorp/IBM", "Pulumi", "Nexus Dynamics", "Others"],
        datasets: [
          {
            data: [34, 18, 19, 29],
            backgroundColor: [
              "rgba(74,78,106,0.8)",
              "rgba(45,122,79,0.7)",
              "rgba(201,168,76,0.85)",
              "rgba(42,45,62,0.6)",
            ],
            borderColor: "#2a2d3e",
            borderWidth: 2,
          },
        ],
      },
      options: {
        ...chartDefaults,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: "#8890b0", font: { family: "DM Mono", size: 10 } },
          },
        },
      },
    });
  }

  // TAM
  const tc = document.getElementById("tamChart");
  if (tc) {
    if (tamChartInst) tamChartInst.destroy();
    tamChartInst = new Chart(tc, {
      type: "line",
      data: {
        labels: ["2022", "2023", "2024", "2025E", "2026E", "2027E", "2028E"],
        datasets: [
          {
            label: "TAM ($B)",
            data: [52, 68, 84, 101, 116, 128, 138],
            borderColor: "#4aad74",
            backgroundColor: "rgba(45,122,79,0.1)",
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#4aad74",
          },
        ],
      },
      options: {
        ...chartDefaults,
        scales: {
          x: chartDefaults.scales.x,
          y: chartDefaults.scales.y,
        },
        plugins: { legend: { display: false } },
      },
    });
  }
}
