// Shared display format, for example Sat28Nov26. Used by the clock and article date.
function formatDateTime(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  // A publication date has no time zone: keep its calendar day unchanged.
  // Actual timestamps are shown in Seattle time, including daylight-saving changes.
  const isDateOnly =
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value);

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: isDateOnly ? "UTC" : "America/Los_Angeles",
    year: "2-digit",
    month: "short",
    day: "2-digit",
    weekday: "short"
  }).formatToParts(date);

  const local = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${local.weekday}${local.day}${local.month}${local.year}`;
}

function initializeTime() {
  const time = document.querySelector("#Time");
  const clockFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  });

  function updateTime() {
    const now = new Date();
    time.textContent = `${formatDateTime(now)}@${clockFormatter.format(now)}`;
    time.dateTime = now.toISOString();
  }

  updateTime();
  window.setInterval(updateTime, 1000);
}

initializeTime();
