const calendar = document.querySelector("#contribution-calendar");
const loading = document.querySelector(".contribution-loading");

async function loadContributions() {
  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/abdulrahmaniam?y=last"
    );
    if (!response.ok) throw new Error("Could not load contributions");

    const data = await response.json();
    const contributions = data.contributions;
    const contributionByDate = new Map(
      contributions.map((item) => [item.date, item])
    );

    const firstDate = new Date(`${contributions[0].date}T00:00:00`);
    const start = new Date(firstDate);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));

    for (let index = 0; index < 371; index += 1) {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      const key = date.toISOString().slice(0, 10);
      const item = contributionByDate.get(key);
      const count = item?.count ?? 0;
      const level = item?.level ?? 0;
      const cell = document.createElement("span");

      cell.className = "contribution-day";
      cell.dataset.level = String(level);
      cell.title = `${count} contributions on ${key}`;
      calendar.append(cell);
    }

    loading.remove();
  } catch {
    loading.textContent = "Contribution calendar unavailable.";
  }
}

loadContributions();
