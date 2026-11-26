(function () {
  'use strict';

  var STORAGE_KEY = 'expense-tracker-items';

  var form = document.getElementById('expenseForm');
  var nameInput = document.getElementById('expName');
  var amountInput = document.getElementById('expAmount');
  var errorEl = document.getElementById('formError');
  var listEl = document.getElementById('expList');
  var emptyStateEl = document.getElementById('emptyState');
  var totalEl = document.getElementById('totalAmount');

  var items = [];

  function loadItems() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) { return []; }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) { return []; }
      return parsed.filter(function (it) {
        return it && typeof it.name === 'string' && typeof it.amount === 'number' && isFinite(it.amount);
      });
    } catch (e) {
      return [];
    }
  }

  function saveItems() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      /* storage unavailable (private mode, file://) - keep in-memory only */
    }
  }

  function formatINR(amount) {
    return '\u20B9' + amount.toFixed(2);
  }

  function totalAmount() {
    return items.reduce(function (sum, it) { return sum + it.amount; }, 0);
  }

  function render() {
    listEl.innerHTML = '';
    items.forEach(function (item, index) {
      var li = document.createElement('li');
      li.className = 'exp-item';

      var nameSpan = document.createElement('span');
      nameSpan.className = 'exp-name';
      nameSpan.textContent = item.name;

      var amountSpan = document.createElement('span');
      amountSpan.className = 'exp-amount';
      amountSpan.textContent = formatINR(item.amount);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-delete';
      delBtn.textContent = 'Delete';
      delBtn.setAttribute('data-index', String(index));

      li.appendChild(nameSpan);
      li.appendChild(amountSpan);
      li.appendChild(delBtn);
      listEl.appendChild(li);
    });

    emptyStateEl.style.display = items.length === 0 ? 'block' : 'none';
    totalEl.textContent = formatINR(totalAmount());
  }

  function showError(message) {
    errorEl.textContent = message;
  }

  function addItem(name, amount) {
    items.push({ name: name, amount: amount });
    saveItems();
    render();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = nameInput.value.trim();
    var amount = parseFloat(amountInput.value);

    if (name.length === 0) {
      showError('Please enter what the expense was for.');
      return;
    }
    if (name.length > 60) {
      showError('Keep the expense name under 60 characters.');
      return;
    }
    if (amountInput.value.trim() === '' || isNaN(amount) || !isFinite(amount)) {
      showError('Please enter a valid amount.');
      return;
    }
    if (amount <= 0) {
      showError('Amount must be more than zero.');
      return;
    }
    if (amount > 10000000) {
      showError('Amount looks too large. Double-check it.');
      return;
    }

    showError('');
    addItem(name, Math.round(amount * 100) / 100);
    nameInput.value = '';
    amountInput.value = '';
    nameInput.focus();
  });

  listEl.addEventListener('click', function (event) {
    var btn = event.target.closest('.btn-delete');
    if (!btn) { return; }
    var index = parseInt(btn.getAttribute('data-index'), 10);
    if (isNaN(index) || index < 0 || index >= items.length) { return; }
    items.splice(index, 1);
    saveItems();
    render();
  });

  items = loadItems();
  render();
})();
