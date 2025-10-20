function updateTime() {
  const el = document.getElementById("currentTime");
  const now = new Date();
  const formatted = now.toLocaleString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  el.textContent = formatted;
}

updateTime();
setInterval(updateTime, 1000);
