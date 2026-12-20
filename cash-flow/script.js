(() => {
  "use strict";

  // Keep all app state in one place. The UI is rendered from this state.
  const STORAGE_KEYS = { salary: "cashFlow.salary.v1", expenses: "cashFlow.expenses.v1" };
  const state = { salary: 0, expenses: [], chart: null, lowBalanceActive: false };
  const $ = (selector) => document.querySelector(selector);
  const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });

  const elements = {
    salaryForm: $("#salary-form"), salaryInput: $("#salary-input"), salaryError: $("#salary-error"),
    expenseForm: $("#expense-form"), expenseName: $("#expense-name"), expenseAmount: $("#expense-amount"),
    nameError: $("#expense-name-error"), amountError: $("#expense-amount-error"),
    salaryTotal: $("#total-salary"), expensesTotal: $("#total-expenses"), balance: $("#remaining-balance"),
    balanceFoot: $("#balance-foot"), expenseList: $("#expense-list"), expenseCount: $("#expense-count"),
    warning: $("#low-balance-banner"), warningMessage: $("#warning-message"),
    chartCanvas: $("#expense-chart"), chartMessage: $("#chart-message"),
    pdfButton: $("#export-pdf"), currencyForm: $("#currency-form"),
    conversionAmount: $("#conversion-amount"), fromCurrency: $("#from-currency"),
    toCurrency: $("#to-currency"), conversionStatus: $("#conversion-status"),
    conversionResult: $("#conversion-result")
  };

  function loadData() {
    try {
      const storedSalary = localStorage.getItem(STORAGE_KEYS.salary);
      const storedExpenses = localStorage.getItem(STORAGE_KEYS.expenses);
      const parsedSalary = storedSalary === null ? 0 : Number(storedSalary);
      const parsedExpenses = storedExpenses === null ? [] : JSON.parse(storedExpenses);
      state.salary = Number.isFinite(parsedSalary) && parsedSalary >= 0 ? parsedSalary : 0;
      state.expenses = Array.isArray(parsedExpenses)
        ? parsedExpenses.filter(item => item && typeof item.name === "string" && Number.isFinite(Number(item.amount)) && Number(item.amount) > 0)
            .map(item => ({ id: String(item.id || createId()), name: item.name.slice(0, 70), amount: Number(item.amount), createdAt: item.createdAt || new Date().toISOString() }))
        : [];
    } catch (error) {
      console.warn("Cash-Flow could not read saved data:", error);
      state.salary = 0;
      state.expenses = [];
    }
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEYS.salary, String(state.salary));
      localStorage.setItem(STORAGE_KEYS.expenses, JSON.stringify(state.expenses));
    } catch (error) {
      console.error("Cash-Flow could not save data:", error);
      alert("Your browser could not save this update. Check whether local storage is available.");
    }
  }

  function createId() {
    return window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : String(Date.now()) + "-" + Math.random().toString(16).slice(2);
  }

  function calculateTotalExpenses() {
    return state.expenses.reduce((total, expense) => total + expense.amount, 0);
  }

  function calculateRemainingBalance() {
    return state.salary - calculateTotalExpenses();
  }

  function setSalary(event) {
    event.preventDefault();
    const rawValue = elements.salaryInput.value.trim();
    const salary = Number(rawValue);
    if (rawValue === "" || !Number.isFinite(salary) || salary < 0) {
      elements.salaryError.textContent = "Enter a valid salary of zero or more.";
      elements.salaryInput.setAttribute("aria-invalid", "true");
      return;
    }
    elements.salaryError.textContent = "";
    elements.salaryInput.removeAttribute("aria-invalid");
    state.salary = salary;
    saveData();
    updateDashboard();
  }

  function addExpense(event) {
    event.preventDefault();
    const name = elements.expenseName.value.trim();
    const rawAmount = elements.expenseAmount.value.trim();
    const amount = Number(rawAmount);
    let valid = true;

    elements.nameError.textContent = "";
    elements.amountError.textContent = "";
    elements.expenseName.removeAttribute("aria-invalid");
    elements.expenseAmount.removeAttribute("aria-invalid");

    if (!name) {
      elements.nameError.textContent = "Enter an expense name.";
      elements.expenseName.setAttribute("aria-invalid", "true");
      valid = false;
    }
    if (rawAmount === "" || !Number.isFinite(amount) || amount <= 0) {
      elements.amountError.textContent = "Enter an amount greater than zero.";
      elements.expenseAmount.setAttribute("aria-invalid", "true");
      valid = false;
    }
    if (!valid) return;

    state.expenses.unshift({ id: createId(), name, amount, createdAt: new Date().toISOString() });
    saveData();
    elements.expenseForm.reset();
    updateDashboard();
    elements.expenseName.focus();
  }

  function deleteExpense(id) {
    state.expenses = state.expenses.filter(expense => expense.id !== id);
    saveData();
    updateDashboard();
  }

  function renderExpenses() {
    elements.expenseList.replaceChildren();
    elements.expenseCount.textContent = state.expenses.length + (state.expenses.length === 1 ? " item" : " items");

    if (state.expenses.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "▤";
      const title = document.createElement("p");
      title.textContent = "No expenses yet";
      const note = document.createElement("small");
      note.textContent = "Your added expenses will appear here.";
      empty.append(icon, title, note);
      elements.expenseList.append(empty);
      return;
    }

    state.expenses.forEach(expense => {
      const row = document.createElement("article");
      row.className = "expense-item";
      const avatar = document.createElement("span");
      avatar.className = "expense-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = expense.name.charAt(0).toUpperCase();
      const detail = document.createElement("div");
      detail.className = "expense-detail";
      const name = document.createElement("strong");
      name.textContent = expense.name;
      const date = document.createElement("small");
      date.textContent = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(new Date(expense.createdAt));
      detail.append(name, date);
      const amount = document.createElement("span");
      amount.className = "expense-amount";
      amount.textContent = "− " + money.format(expense.amount);
      const remove = document.createElement("button");
      remove.className = "delete-button";
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Delete " + expense.name);
      remove.addEventListener("click", () => deleteExpense(expense.id));
      row.append(avatar, detail, amount, remove);
      elements.expenseList.append(row);
    });
  }

  function updateDashboard() {
    const expenses = calculateTotalExpenses();
    const remaining = calculateRemainingBalance();
    elements.salaryInput.value = state.salary ? String(state.salary) : "";
    elements.salaryTotal.textContent = money.format(state.salary);
    elements.expensesTotal.textContent = money.format(expenses);
    elements.balance.textContent = money.format(remaining);
    elements.balance.style.color = remaining < 0 ? "#c04440" : "";
    elements.balanceFoot.textContent = remaining < 0 ? "You are over your monthly salary" : "Available to use";
    renderExpenses();
    updateChart();
    checkLowBalance();
  }

  function updateChart() {
    if (!window.Chart) {
      elements.chartMessage.textContent = "Chart.js could not load. Check your internet connection.";
      return;
    }
    const expenses = calculateTotalExpenses();
    const remaining = calculateRemainingBalance();
    const canvasContext = elements.chartCanvas.getContext("2d");
    const safeRemaining = Math.max(remaining, 0);
    const safeExpenses = Math.max(expenses, 0);
    const hasData = state.salary > 0 || expenses > 0;

    if (state.chart) {
      state.chart.destroy();
      state.chart = null;
    }

    if (!hasData) {
      elements.chartMessage.textContent = "Add your salary and expenses to see your breakdown.";
      return;
    }
    if (state.salary === 0 && expenses > 0) {
      elements.chartMessage.textContent = "Set a salary to compare your spending.";
      state.chart = new Chart(canvasContext, {
        type: "pie",
        data: { labels: ["Expenses"], datasets: [{ data: [expenses], backgroundColor: ["#f0a078"], borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
      return;
    }
    if (remaining < 0) elements.chartMessage.textContent = "Expenses exceed salary. Actual negative balance is shown above.";
    else elements.chartMessage.textContent = "";
    state.chart = new Chart(canvasContext, {
      type: "pie",
      data: {
        labels: ["Remaining balance", "Total expenses"],
        datasets: [{ data: [safeRemaining, safeExpenses], backgroundColor: ["#2a9363", "#f0a078"], borderWidth: 0, hoverOffset: 5 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: context => context.label + ": " + money.format(context.raw) } } }
      }
    });
  }

  function checkLowBalance() {
    const remaining = calculateRemainingBalance();
    const isLow = state.salary > 0 && remaining / state.salary < 0.10;
    elements.warning.hidden = !isLow;
    if (isLow) {
      elements.warningMessage.textContent = remaining < 0
        ? "Your expenses are higher than your monthly salary. Review your spending."
        : "Only " + money.format(remaining) + " remains — less than 10% of your salary.";
    }
    // Alert only on the transition into the low-balance state, not on every render.
    if (isLow && !state.lowBalanceActive) {
      window.setTimeout(() => alert("Cash-Flow warning: your remaining balance is below 10% of your salary."), 0);
    }
    state.lowBalanceActive = isLow;
  }

  function exportPDF() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      alert("The PDF library could not load. Check your internet connection and try again.");
      return;
    }
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();
    const expenses = calculateTotalExpenses();
    const remaining = calculateRemainingBalance();
    let y = 22;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(20);
    pdf.setTextColor(27, 65, 45);
    pdf.text("CASH-FLOW", 16, y);
    y += 9;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.setTextColor(105, 120, 110);
    pdf.text("Monthly salary and expense report", 16, y);
    pdf.text("Generated: " + new Date().toLocaleString("en-IN"), 16, y + 6);
    y += 20;
    pdf.setDrawColor(220, 232, 223);
    pdf.line(16, y, 194, y);
    y += 12;
    pdf.setFontSize(11);
    pdf.setTextColor(40, 55, 45);
    pdf.text("Total salary: INR " + state.salary.toLocaleString("en-IN", { maximumFractionDigits: 2 }), 16, y); y += 8;
    pdf.text("Total expenses: INR " + expenses.toLocaleString("en-IN", { maximumFractionDigits: 2 }), 16, y); y += 8;
    pdf.setFont("helvetica", "bold");
    pdf.text("Remaining balance: INR " + remaining.toLocaleString("en-IN", { maximumFractionDigits: 2 }), 16, y); y += 14;
    pdf.setFontSize(13);
    pdf.text("Expense details", 16, y); y += 9;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text("Expense", 16, y);
    pdf.text("Amount (INR)", 194, y, { align: "right" });
    y += 4;
    pdf.line(16, y, 194, y); y += 7;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    if (state.expenses.length === 0) {
      pdf.text("No expenses recorded.", 16, y);
    } else {
      state.expenses.forEach((expense, index) => {
        if (y > 275) { pdf.addPage(); y = 20; }
        const safeName = pdf.splitTextToSize((index + 1) + ". " + expense.name, 125);
        pdf.text(safeName, 16, y);
        pdf.text(expense.amount.toLocaleString("en-IN", { maximumFractionDigits: 2 }), 194, y, { align: "right" });
        y += Math.max(7, safeName.length * 5);
      });
    }
    pdf.save("cash-flow-monthly-report.pdf");
  }

  async function convertCurrency(event) {
    event.preventDefault();
    const amount = Number(elements.conversionAmount.value);
    const from = elements.fromCurrency.value;
    const to = elements.toCurrency.value;
    elements.conversionResult.textContent = "";
    if (!Number.isFinite(amount) || amount < 0) {
      elements.conversionStatus.textContent = "Enter a valid amount of zero or more.";
      return;
    }
    if (from === to) {
      elements.conversionResult.textContent = amount.toLocaleString("en-IN") + " " + from + " = " + amount.toLocaleString("en-IN") + " " + to;
      elements.conversionStatus.textContent = "Both currencies are the same.";
      return;
    }
    elements.conversionStatus.textContent = "Fetching the latest available rate…";
    const submitButton = elements.currencyForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    try {
      const url = "https://api.frankfurter.app/latest?amount=" + encodeURIComponent(amount) + "&from=" + encodeURIComponent(from) + "&to=" + encodeURIComponent(to);
      const response = await fetch(url);
      if (!response.ok) throw new Error(response.status === 404 ? "One of these currencies is not supported by Frankfurter." : "The conversion service is temporarily unavailable.");
      const data = await response.json();
      const converted = data.rates && data.rates[to];
      if (!Number.isFinite(converted)) throw new Error("No conversion rate was returned for this currency pair.");
      elements.conversionResult.textContent = amount.toLocaleString("en-IN") + " " + from + " = " + converted.toLocaleString("en-IN", { maximumFractionDigits: 4 }) + " " + to;
      elements.conversionStatus.textContent = "Rate date: " + data.date + " · Source: Frankfurter";
    } catch (error) {
      elements.conversionStatus.textContent = error.message || "Could not convert currency. Check your connection and try again.";
    } finally {
      submitButton.disabled = false;
    }
  }

  function initializeApp() {
    $("#current-month").textContent = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(new Date());
    $("#year").textContent = String(new Date().getFullYear());
    loadData();
    updateDashboard();
    elements.salaryForm.addEventListener("submit", setSalary);
    elements.expenseForm.addEventListener("submit", addExpense);
    elements.currencyForm.addEventListener("submit", convertCurrency);
    elements.pdfButton.addEventListener("click", exportPDF);
    elements.salaryInput.addEventListener("input", () => { elements.salaryError.textContent = ""; elements.salaryInput.removeAttribute("aria-invalid"); });
    elements.expenseName.addEventListener("input", () => { elements.nameError.textContent = ""; elements.expenseName.removeAttribute("aria-invalid"); });
    elements.expenseAmount.addEventListener("input", () => { elements.amountError.textContent = ""; elements.expenseAmount.removeAttribute("aria-invalid"); });
  }

  initializeApp();
})();