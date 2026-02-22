async function fetchUsers() {
  const status = document.getElementById("status");
  const usersTable = document.getElementById("usersTable");
  const usersBody = document.getElementById("usersBody");

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed request");
    }
    
    const users = await response.json();

    users.forEach((user) => {
      const row = document.createElement("tr");
      const fullAddress = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;

      row.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${fullAddress}</td>
      `;

      usersBody.appendChild(row);
    });

    status.style.display = "none";
    usersTable.style.display = "table";
  } catch (error) {
    status.textContent = "Failed to load data";
  }
}

fetchUsers();
