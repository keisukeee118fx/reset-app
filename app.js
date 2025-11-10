const checks = document.querySelectorAll('.check');
const status = document.getElementById('status');

function updateStatus() {
  const allChecked = Array.from(checks).every(c => c.checked);
  if (allChecked) {
    status.textContent = '✅ すべて完了！取引可能です';
    status.style.color = 'green';
  } else {
    status.textContent = '❌ 取引禁止！条件未達成！冷静に！';
    status.style.color = 'red';
  }
}

checks.forEach(c => c.addEventListener('change', updateStatus));
