function updateTime() {
  const now = new Date();
  document.getElementById("time").textContent =
    now.toLocaleDateString() + " • " + now.toLocaleTimeString();
}
setInterval(updateTime, 1000);
updateTime();

function toggleDevice(toggle, device) {
  toggle.classList.toggle("on");
  const isOn = toggle.classList.contains("on");

  const status = {
    lights: document.getElementById("lights-status"),
    alarm: document.getElementById("alarm-status"),
    fan: document.getElementById("fan-status")
  };

  status[device].textContent =
    device === "alarm"
      ? isOn ? "Armed" : "Disarmed"
      : isOn ? "On" : "Off";
}

// Simulated temperature sensor
setInterval(() => {
  const temp = 20 + Math.floor(Math.random() * 5);
  document.getElementById("temp").textContent = temp + "°C";
}, 4000);
