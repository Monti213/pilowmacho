// Fake urgency countdown timer (14:59 loop)
(function initCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;
  let seconds = 14 * 60 + 59;
  setInterval(() => {
    seconds = seconds > 0 ? seconds - 1 : 14 * 60 + 59;
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
  }, 1000);
})();

// Order Modal
const modal = document.getElementById('order-modal');
const closeBtn = document.getElementById('modal-close');
const form = document.getElementById('order-form');
const successBox = document.getElementById('order-success');
const successText = document.getElementById('success-text');
const successClose = document.getElementById('success-close');
const modelSelect = document.getElementById('order-model');
const sizeSelect = document.getElementById('order-size');
const scentCheckbox = document.getElementById('addon-scent');
const totalEl = document.getElementById('order-total-price');

function updateTotal() {
  const selectedOption = modelSelect.options[modelSelect.selectedIndex];
  const basePrice = Number(selectedOption.dataset.price || 2199);
  const sizeExtra = Number(sizeSelect.value || 0);
  const scentExtra = scentCheckbox.checked ? Number(scentCheckbox.value) : 0;
  const total = basePrice + sizeExtra + scentExtra;
  totalEl.textContent = `${total.toLocaleString('uk-UA')} грн`;
}

function openModal(modelName) {
  form.hidden = false;
  successBox.hidden = true;
  if (modelName) {
    for (const opt of modelSelect.options) {
      if (opt.value === modelName) {
        modelSelect.value = opt.value;
        break;
      }
    }
  }
  updateTotal();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openModal(btn.dataset.openModal);
  });
});

closeBtn.addEventListener('click', closeModal);
successClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

modelSelect.addEventListener('change', updateTotal);
sizeSelect.addEventListener('change', updateTotal);
scentCheckbox.addEventListener('change', updateTotal);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const model = data.get('model');
  const total = totalEl.textContent;

  successText.textContent = `${name}, ми вже зарезервували для тебе ${model} (${total}). Наш менеджер НЕ подзвонить у незручний момент, а напише в месенджер.`;
  form.hidden = true;
  successBox.hidden = false;

  const stockEl = document.getElementById('stock-count');
  if (stockEl) {
    const current = Number(stockEl.textContent);
    if (current > 1) stockEl.textContent = String(current - 1);
  }
});
