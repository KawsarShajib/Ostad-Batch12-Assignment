/* =========================================================
   Personal Expense Tracker - main script
   Features: dashboard, add/edit/delete, filter, search,
   monthly summary, localStorage persistence, validation.
   ========================================================= */

const STORAGE_KEY = 'expenseTracker.transactions';

/* ---------- State ---------- */
let transactions = [];
let currentFilter = 'all';
let searchQuery = '';
let editingId = null;
let deleteTargetId = null;

/* ---------- Element references ---------- */
const els = {
    form: document.getElementById('transaction-form'),
    formTitle: document.getElementById('form-title'),
    submitBtn: document.getElementById('submit-btn'),
    cancelEditBtn: document.getElementById('cancel-edit-btn'),
    title: document.getElementById('title'),
    amount: document.getElementById('amount'),
    category: document.getElementById('category'),
    date: document.getElementById('date'),
    tbody: document.getElementById('transaction-tbody'),
    tableWrapper: document.getElementById('table-wrapper'),
    emptyState: document.getElementById('empty-state'),
    totalIncome: document.getElementById('total-income'),
    totalExpenses: document.getElementById('total-expenses'),
    currentBalance: document.getElementById('current-balance'),
    searchInput: document.getElementById('search-input'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    toast: document.getElementById('toast'),
    monthlyList: document.getElementById('monthly-summary-list'),
    modal: document.getElementById('confirm-dialog'),
    confirmMsg: document.getElementById('confirm-message'),
    confirmDelete: document.getElementById('confirm-delete'),
    confirmCancel: document.getElementById('confirm-cancel'),
};

/* ---------- Persistence ---------- */
function loadTransactions() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        transactions = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(transactions)) transactions = [];
    } catch {
        transactions = [];
    }
}

function saveTransactions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

/* ---------- Formatting helpers ---------- */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
}

function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
    });
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/* ---------- Validation ---------- */
function validateForm() {
    let valid = true;
    clearErrors();

    const title = els.title.value.trim();
    const amountVal = parseFloat(els.amount.value);
    const category = els.category.value;
    const date = els.date.value;

    if (!title) {
        showError('title', 'Title is required.');
        valid = false;
    }

    if (els.amount.value.trim() === '' || isNaN(amountVal) || amountVal <= 0) {
        showError('amount', 'Enter a valid amount greater than 0.');
        valid = false;
    }

    if (!category) {
        showError('category', 'Please select a category.');
        valid = false;
    }

    if (!date) {
        showError('date', 'Please select a date.');
        valid = false;
    }

    return valid;
}

function showError(field, message) {
    document.getElementById(field + '-error').textContent = message;
    els[field].classList.add('invalid');
}

function clearErrors() {
    ['title', 'amount', 'category', 'date'].forEach(f => {
        document.getElementById(f + '-error').textContent = '';
        els[f].classList.remove('invalid');
    });
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(message, isError = false) {
    els.toast.textContent = message;
    els.toast.classList.toggle('error-toast', isError);
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2500);
}

/* ---------- CRUD ---------- */
function getSelectedType() {
    return document.querySelector('input[name="type"]:checked').value;
}

function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    const data = {
        title: els.title.value.trim(),
        amount: parseFloat(els.amount.value),
        type: getSelectedType(),
        category: els.category.value,
        date: els.date.value,
    };

    if (editingId) {
        const idx = transactions.findIndex(t => t.id === editingId);
        if (idx !== -1) transactions[idx] = { ...transactions[idx], ...data };
        showToast('Transaction updated successfully! ✅');
        exitEditMode();
    } else {
        data.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        transactions.unshift(data);
        showToast('Transaction added successfully! ✅');
    }

    saveTransactions();
    render();
    els.form.reset();
    els.date.value = new Date().toISOString().slice(0, 10);
}

function startEdit(id) {
    const t = transactions.find(t => t.id === id);
    if (!t) return;
    editingId = id;
    els.title.value = t.title;
    els.amount.value = t.amount;
    els.category.value = t.category;
    els.date.value = t.date;
    document.getElementById(t.type === 'income' ? 'type-income' : 'type-expense').checked = true;
    els.formTitle.textContent = '✏️ Edit Transaction';
    els.submitBtn.textContent = 'Update Transaction';
    els.cancelEditBtn.classList.remove('hidden');
    els.form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function exitEditMode() {
    editingId = null;
    els.formTitle.textContent = '➕ Add Transaction';
    els.submitBtn.textContent = 'Add Transaction';
    els.cancelEditBtn.classList.add('hidden');
    els.form.reset();
    els.date.value = new Date().toISOString().slice(0, 10);
    clearErrors();
}

function openDeleteConfirm(id) {
    deleteTargetId = id;
    const t = transactions.find(t => t.id === id);
    els.confirmMsg.textContent =
        `Delete "${t.title}" (${formatCurrency(t.amount)})? This action cannot be undone.`;
    els.modal.classList.remove('hidden');
}

function closeDeleteConfirm() {
    deleteTargetId = null;
    els.modal.classList.add('hidden');
}

function confirmDelete() {
    transactions = transactions.filter(t => t.id !== deleteTargetId);
    saveTransactions();
    render();
    closeDeleteConfirm();
    showToast('Transaction deleted.');
}

/* ---------- Rendering ---------- */
function getFilteredTransactions() {
    let list = transactions;
    if (currentFilter !== 'all') {
        list = list.filter(t => t.type === currentFilter);
    }
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(t => t.title.toLowerCase().includes(q));
    }
    return list;
}

function renderDashboard() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expense;

    els.totalIncome.textContent = formatCurrency(income);
    els.totalExpenses.textContent = formatCurrency(expense);
    els.currentBalance.textContent = formatCurrency(balance);
    els.currentBalance.style.color = balance < 0 ? 'var(--expense-color)' : '';
}

function renderHistory() {
    const list = getFilteredTransactions();

    if (transactions.length === 0) {
        els.emptyState.classList.remove('hidden');
        els.tableWrapper.style.display = 'none';
        els.tbody.innerHTML = '';
        return;
    }

    els.emptyState.classList.add('hidden');
    els.tableWrapper.style.display = '';

    if (list.length === 0) {
        els.tbody.innerHTML =
            `<tr><td colspan="6" class="no-results">No transactions match your filter/search.</td></tr>`;
        return;
    }

    els.tbody.innerHTML = list.map(t => `
        <tr>
            <td><strong>${escapeHTML(t.title)}</strong></td>
            <td>${escapeHTML(t.category)}</td>
            <td>${formatDate(t.date)}</td>
            <td><span class="type-badge ${t.type}">${t.type === 'income' ? 'Income' : 'Expense'}</span></td>
            <td class="amount-col ${t.type === 'income' ? 'amount-income' : 'amount-expense'}">
                ${t.type === 'income' ? '+' : '−'}${formatCurrency(t.amount)}
            </td>
            <td class="actions-col">
                <button class="icon-btn" title="Edit" onclick="startEdit('${t.id}')">✏️</button>
                <button class="icon-btn" title="Delete" onclick="openDeleteConfirm('${t.id}')">🗑️</button>
            </td>
        </tr>
    `).join('');
}

function renderMonthlySummary() {
    // Group by YYYY-MM, newest month first
    const groups = {};
    transactions.forEach(t => {
        const key = t.date.slice(0, 7); // YYYY-MM
        if (!groups[key]) groups[key] = { income: 0, expense: 0 };
        groups[key][t.type] += t.amount;
    });

    const months = Object.keys(groups).sort().reverse().slice(0, 6);
    if (months.length === 0) {
        els.monthlyList.innerHTML = '<p class="no-results">No data yet.</p>';
        return;
    }

    els.monthlyList.innerHTML = months.map(key => {
        const [y, m] = key.split('-').map(Number);
        const label = new Date(y, m - 1, 1)
            .toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        const g = groups[key];
        return `
            <div class="monthly-item">
                <span>${label}</span>
                <span>
                    <span class="m-income">+${formatCurrency(g.income)}</span>
                    &nbsp;/&nbsp;
                    <span class="m-expense">−${formatCurrency(g.expense)}</span>
                </span>
            </div>`;
    }).join('');
}

function render() {
    renderDashboard();
    renderHistory();
    renderMonthlySummary();
}

/* ---------- Event listeners ---------- */
els.form.addEventListener('submit', handleSubmit);
els.cancelEditBtn.addEventListener('click', exitEditMode);

els.searchInput.addEventListener('input', e => {
    searchQuery = e.target.value.trim();
    renderHistory();
});

els.filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        els.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderHistory();
    });
});

els.confirmDelete.addEventListener('click', confirmDelete);
els.confirmCancel.addEventListener('click', closeDeleteConfirm);
els.modal.addEventListener('click', e => {
    if (e.target === els.modal) closeDeleteConfirm();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDeleteConfirm();
});

// Live error clearing while typing
['title', 'amount', 'category', 'date'].forEach(f => {
    els[f].addEventListener('input', () => {
        els[f].classList.remove('invalid');
        document.getElementById(f + '-error').textContent = '';
    });
});

/* ---------- Init ---------- */
loadTransactions();
els.date.value = new Date().toISOString().slice(0, 10);
render();

// Expose for inline onclick handlers
window.startEdit = startEdit;
window.openDeleteConfirm = openDeleteConfirm;
