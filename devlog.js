const devlogs = [
  {
    date: "04-12-2026",
    tag: "Rust / Perf",
    title: "Rust vs Flutter on heavy dictionary searchato",
    note: "I've destroyed a bunch of token to test Wasm on massive dict. lookups. Result: success?."
  },
  {
    date: "03-12-2026",
    tag: "CSS",
    title: "Folder-ception feat Gemini pure 100%water wasted and CSS",
    note: "I've scroccato (not funny use) of Gemini to make a folder-ception sorry I'm a disappointment. Also relearned Css Yey :D"
  },
  {
    date: "07-12-2026",
    tag: "CSSx2",
    title: "Trying to Remember...",
    note: `Today I didn't feel too well so I tried to go back in time.<br>
    Because I wanted to try and remember how basic Web Dev Suite worked (Html, Css, Javascript<br>
	Dunno if I failed everytime I pop Gemini back up to check on stuff I feel shame<br>
	Anyway this kinda helped me recall Ereditary Css rules, dunno about Javascript.<br>
	Javascript mostly feels a bit of mixed bag when trying to review stuff: <br>
	.getElementById() is straightforward; <br>
	.element.classList.contains() is very helpful when you need to manipulate classes 
	but I always forget about it somewhat.<br>
	Iterating on a list was weird since I didn't remember how for worked for(Item item of Item_list)<br>
	<br>
	Css Knowledge is still going strong even if I'm mostly avoiding setting custom rules for colors, fonts, etc...
	`	
  }
];

const container = document.getElementById("devlog-list");
const isDevPage = container.classList.contains("dev-page");
const params = new URLSearchParams(window.location.search);
const date = params.get("date");
console.log(params);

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