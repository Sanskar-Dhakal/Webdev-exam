const logoutBtn = document.getElementById("logoutBtn");
const statusText = document.getElementById("status");

function logoutPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("You have been logged out.");
    }, 2000);
  });
}

logoutBtn.addEventListener("click", () => {
  statusText.textContent = "Logging out...";
  logoutBtn.disabled = true;

  logoutPromise()
    .then((message) => {
      statusText.textContent = message;
      logoutBtn.textContent = "Logged Out";
    })
    .catch(() => {
      statusText.textContent = "Logout failed.";
      logoutBtn.disabled = false;
    });
});
