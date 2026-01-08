let soilData = [];

function login() {
  if (username.value === "admin" && password.value === "admin") {
    startApp();
  } else {
    loginError.innerText = "Invalid credentials!";
  }
}

function demoAccess() {
  startApp();
}

function startApp() {
  loginScreen.classList.add("hidden");
  app.classList.remove("hidden");
  showSection("input");
}

function showSection(id) {
  document.querySelectorAll(".section")
    .forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function submitSoilData() {
  if (!moisture.value || !ph.value || !temp.value) {
    inputError.innerText = "Please fill all required fields!";
    return;
  }

  let data = {
    moisture: moisture.value,
    ph: ph.value,
    temp: temp.value,
    n: nitrogen.value,
    p: phosphorus.value,
    k: potassium.value
  };

  soilData.push(data);
  updateDashboard(data);
  updateReport(data);
  showSection("dashboard");
}

function resetForm() {
  document.querySelectorAll("input").forEach(i => i.value = "");
}

function updateDashboard(d) {
  mVal.innerText = d.moisture;
  phVal.innerText = d.ph;
  tVal.innerText = d.temp;

  new Chart(lineChart, {
    type: "line",
    data: {
      labels: ["Moisture", "Temp"],
      datasets: [{
        label: "Trend",
        data: [d.moisture, d.temp],
        borderColor: "blue"
      }]
    }
  });

  new Chart(barChart, {
    type: "bar",
    data: {
      labels: ["N", "P", "K"],
      datasets: [{
        data: [d.n, d.p, d.k],
        backgroundColor: ["green", "orange", "red"]
      }]
    }
  });

  new Chart(pieChart, {
    type: "pie",
    data: {
      labels: ["Good", "Fair", "Poor"],
      datasets: [{
        data: [50, 30, 20],
        backgroundColor: ["green", "yellow", "red"]
      }]
    }
  });
}

function updateReport(d) {
  reportTable.innerHTML += `
    <tr>
      <td>${d.moisture}</td>
      <td>${d.ph}</td>
      <td>${d.temp}</td>
      <td>${d.n}</td>
      <td>${d.p}</td>
      <td>${d.k}</td>
    </tr>`;
}

function downloadReport() {
  alert("Report downloaded (demo)");
}
