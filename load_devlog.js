const container = document.getElementById("devlog-list");
const isDevPage = container.classList.contains("dev-page");
const params = new URLSearchParams(window.location.search);
const date = params.get("date");

let html = "";
for (const entry of devlogs) {
  html += `
    <article class="log-entry">
      ${isDevPage && date===(entry.date)? 	  
	  `<small>[${entry.date}] #${entry.tag}</small>
	   <h4>${entry.title}</h4>
	   <p>${entry.note}</p>` : 
	  `<a href="devlog.html?date=${entry.date}">[${entry.date}]</a>`
	  }
    </article>
  `;
}

// Un solo aggiornamento al DOM alla fine!
container.innerHTML = html;