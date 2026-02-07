console.log("=== Multiplication Table (1-10) ===\n");

for (let i = 1; i <= 10; i++) {
  let row = "";
  
  for (let j = 1; j <= 10; j++) {
    const product = i * j;
      row += product.toString().padStart(4, " ") + " ";
  }
  
  console.log(row);
}

console.log("\n=== End of Table ===");
