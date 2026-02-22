function printRightAlignedTriangle(n) {
  let output = "";

  for (let i = 1; i <= n; i++) {
    for (let space = 1; space <= n - i; space++) {
      output += " ";
    }
    for (let num = 1; num <= i; num++) {
      output += num;
    }
    output += "\n";
  }
  document.getElementById("output").textContent = output;
}

printRightAlignedTriangle(5);
