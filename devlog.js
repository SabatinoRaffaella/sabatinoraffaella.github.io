const container = document.getElementById("devlog-list");
const isDevPage = container.classList.contains("dev-page");
const params = new URLSearchParams(window.location.search);
const date = params.get("date");

const response = fetch("./devlog.json");
const devlogs =  response.json();
console.log(devlogs);

function render(selectedDate) {
  let html = "";

  for (const entry of devlogs) {
    if (isDevPage && selectedDate === entry.date) {
      const formattedNote = typeof marked !== "undefined"
        ? marked.parse(entry.note)
        : entry.note.replace(/\n/g, "<br>");

      html += `
        <article class="log-entry">
          <small>[${entry.date}] #${entry.tag}</small>
          <h4>${entry.title}</h4>
          <div class="log-note">${formattedNote}</div>
        </article>
      `;
    } else {
      html += `
        <article class="log-entry">
          <a href="devlog.html?date=${entry.date}" data-date="${entry.date}">[${entry.date}]</a>
        </article>
      `;
    }
  }

  container.innerHTML = html;
}

// Intercept clicks on devlog.html for instant switching (no reload)
if (isDevPage) {
  container.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-date]");
    if (!link) return;

    e.preventDefault(); // Stop the browser from reloading the page
    const newDate = link.dataset.date;
    history.pushState(null, "", `?date=${newDate}`); // Keep the URL shareable
    render(newDate); // Instant DOM swap
  });

  // Handle browser Back/Forward buttons
  window.addEventListener("popstate", () => {
    const currentDate = new URLSearchParams(window.location.search).get("date");
    render(currentDate);
  });
}

// Initial render on page load
const initialDate = new URLSearchParams(window.location.search).get("date");
render(initialDate);


// Un solo aggiornamento al DOM alla fine!
container.innerHTML = html;