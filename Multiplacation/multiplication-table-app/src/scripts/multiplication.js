console.log("=== Multiplication Table (1-10) ===\n");

const tableContainer = document.getElementById("multiplication-table");

for (let i = 1; i <= 10; i++) {
  let row = document.createElement("tr");
  
  for (let j = 1; j <= 10; j++) {
    const product = i * j;
    let cell = document.createElement("td");
    cell.textContent = product;
    row.appendChild(cell);
  }
  
  tableContainer.appendChild(row);
}

console.log("\n=== End of Table ===");