// LocalStorage'dan ma'lumotlarni o'qish
let transactions = JSON.parse(localStorage.getItem('my_transactions')) || [];

// Elementlarni olish
const totalBalance = document.getElementById('totalBalance');
const totalIncome = document.getElementById('totalIncome');
const totalExpense = document.getElementById('totalExpense');
const transactionList = document.getElementById('transactionList');
const form = document.getElementById('transactionForm');

// Sonlarni formatlash (masalan: 1000000 -> 1 000 000)
function formatMoney(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Boshqaruv panelini yangilash
function updateSummary() {
  const amounts = transactions.map(t => t.type === 'income' ? t.amount : -t.amount);

  const total = amounts.reduce((acc, item) => (acc += item), 0);
  
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => (acc += t.amount), 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => (acc += t.amount), 0);

  totalBalance.textContent = formatMoney(total);
  totalIncome.textContent = `+${formatMoney(income)}`;
  totalExpense.textContent = `-${formatMoney(expense)}`;
}

// Ro'yxatni ekranga chiqarish
function renderList() {
  transactionList.innerHTML = '';

  if (transactions.length === 0) {
    transactionList.innerHTML = '<p style="text-align: center; color: #64748b;">Hozircha hech qanday amaliyot kiritilmadi.</p>';
    return;
  }

  transactions.forEach((t, index) => {
    const li = document.createElement('li');
    li.className = `transaction-item ${t.type}`;

    const sign = t.type === 'income' ? '+' : '-';

    li.innerHTML = `
      <div class="item-info">
        <div class="title">${t.desc}</div>
        <div class="sub-text">${t.category} • ${t.date}</div>
      </div>
      <div class="item-amount">
        <span>${sign}${formatMoney(t.amount)}</span>
        <button class="btn-delete" onclick="removeTransaction(${index})">✕</button>
      </div>
    `;

    transactionList.appendChild(li);
  });
}

// Yangi amaliyot qo'shish
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const desc = document.getElementById('descInput').value;
  const amount = parseFloat(document.getElementById('amountInput').value);
  const type = document.getElementById('typeInput').value;
  const category = document.getElementById('categoryInput').value;

  const newTransaction = {
    desc,
    amount,
    type,
    category,
    date: new Date().toLocaleDateString('uz-UZ')
  };

  transactions.unshift(newTransaction);
  saveData();
  
  form.reset();
});

// O'chirish funksiyasi
function removeTransaction(index) {
  transactions.splice(index, 1);
  saveData();
}

// Tarixni tozalash
function clearAllData() {
  if (confirm("Rostdan ham barcha ma'lumotlarni o'chirmoqchimisiz?")) {
    transactions = [];
    saveData();
  }
}

// Ma'lumotlarni saqlash va ekranni yangilash
function saveData() {
  localStorage.setItem('my_transactions', JSON.stringify(transactions));
  updateSummary();
  renderList();
}

// Dastlabki yuklanish
updateSummary();
renderList();