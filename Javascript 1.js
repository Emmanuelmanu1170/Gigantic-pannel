function markComplete(btn) {
  const row = btn.parentElement.parentElement;
  const statusCell = row.querySelector("td:nth-child(7) span");

  statusCell.textContent = "Completed";
  statusCell.className = "status-completed";

  btn.disabled = true;
  btn.textContent = "Completed";
}