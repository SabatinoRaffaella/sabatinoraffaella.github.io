const container = document.getElementById("devlog-list");
const isDevPage = container.classList.contains("dev-page");
const params = new URLSearchParams(window.location.search);
const date = params.get("date");


async function openNote(event, linkEl, date) {
  event.preventDefault(); // Stops the browser from navigating to devlog.html

  const entry = devlogs.find(n => n.date === date);
  const article = linkEl.closest("article");

  // Swap the link for the title and a loading placeholder
  article.innerHTML = `
    <h4>${entry.title}</h4>
    <div class="note-body">Loading...</div>
  `;

  // Fetch and inject the .md content
  const response = await fetch(entry.note);
  const mdText = await response.text();
  
  const bodyEl = article.querySelector(".note-body");
  bodyEl.style.whiteSpace = "pre-wrap";
  bodyEl.textContent = mdText; // Or use parseBasicMarkdown(mdText) with .innerHTML
}


let html = "";
for (const entry of devlogs) {
  html += `
    <article class="log-entry">
      ${isDevPage && date===(entry.date)? 	  
	  `<small>[${entry.date}] #${entry.tag}</small>
	   <h4>${entry.title}</h4>
	   <p>${entry.note}</p>` : 
	  `<a href="devlog.html?date=${entry.date}"onclick="openNote(event, this, '${entry.date}')">[${entry.date}]</a>`
	  }
    </article>
  `;
}

// Un solo aggiornamento al DOM alla fine!
container.innerHTML = html;

