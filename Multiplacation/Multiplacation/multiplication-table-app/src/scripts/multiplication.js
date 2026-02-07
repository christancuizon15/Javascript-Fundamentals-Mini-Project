console.log("=== Multiplication Table (1-10) ===\n");

const tableContainer = document.getElementById("multiplication-table");
const tbody = document.querySelector('#multiplication-table tbody');

for (let i = 1; i <= 10; i++) {
  const row = document.createElement('tr');
  
  // First cell is the row number
  const rowHeader = document.createElement('td');
  rowHeader.textContent = i;
  rowHeader.className = 'row-header';
  row.appendChild(rowHeader);
  
  // Generate cells for columns 1-10
  for (let j = 1; j <= 10; j++) {
    const cell = document.createElement('td');
    cell.textContent = i * j;
    row.appendChild(cell);
  }
  
  tbody.appendChild(row);
}

console.log("\n=== End of Table ===");