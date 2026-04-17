// Chart configuration and instances
const chartDefaults = {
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
});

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
const botReplies = {
  default:
    "Great question. Based on D²'s analysis of Nexus Dynamics, I can confirm that the data supports a strong investment thesis. Would you like me to drill into a specific metric or risk area?",
  valuation:
    "Nexus is currently valued at approximately $2.4B in the latest secondary market transaction. D² estimates fair value in the $2.1B–$2.8B range based on 6.2x–8.2x ARR at current growth trajectory.",
  churn:
    "Enterprise churn is a healthy 1.1%, well below the 2.5% sector benchmark. SMB churn at 8.2% is the notable concern — D² recommends a migration strategy or segment wind-down as part of integration planning.",
  revenue:
    "Nexus has grown revenue at 67% CAGR over 3 years, reaching $340M ARR. Q4 2024 was particularly strong, with $98M booked — a record quarter driven by 3 new Fortune 500 logos.",
  risk: "The top risks are customer concentration (31% ARR from top 3 clients) and hyperscaler competition from AWS. Both are manageable through deal structuring and continued product differentiation investment.",
  competitor:
    "Primary competitors are Pulumi (private, ~$180M ARR), HashiCorp/IBM (enterprise-focused, declining growth), and Terraform Cloud. Nexus leads on AI-assisted cost optimisation, which competitors lack at feature parity.",
};

function sendChat() {
  const input = document.getElementById("chat-input");
  if (!input) return;

  const msg = input.value.trim();
  if (!msg) return;

  const msgs = document.getElementById("chat-messages");
  msgs.innerHTML += `<div class="chat-msg user"><div class="chat-sender">You</div><div class="chat-bubble">${msg}</div></div>`;

  let reply = botReplies.default;
  const lower = msg.toLowerCase();
  if (
    lower.includes("valuat") ||
    lower.includes("price") ||
    lower.includes("worth")
  )
    reply = botReplies.valuation;
  else if (lower.includes("churn") || lower.includes("retention"))
    reply = botReplies.churn;
  else if (
    lower.includes("revenue") ||
    lower.includes("arr") ||
    lower.includes("growth")
  )
    reply = botReplies.revenue;
  else if (lower.includes("risk")) reply = botReplies.risk;
  else if (lower.includes("compet") || lower.includes("rival"))
    reply = botReplies.competitor;

  setTimeout(() => {
    msgs.innerHTML += `<div class="chat-msg ai"><div class="chat-sender">D² Analyst</div><div class="chat-bubble">${reply}</div></div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 600);

  input.value = "";
  msgs.scrollTop = msgs.scrollHeight;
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
    options: { ...chartDefaults, responsive: true, maintainAspectRatio: false },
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
        responsive: true,
        maintainAspectRatio: false,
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
        responsive: true,
        maintainAspectRatio: false,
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
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
      },
    });
  }
}
