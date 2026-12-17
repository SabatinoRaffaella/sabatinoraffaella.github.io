const container = document.getElementById("devlog-list");
const isDevPage = container.classList.contains("dev-page");
const params = new URLSearchParams(window.location.search);
let devlogs_copy = devlogs;

function ready_filter_date(filter_date){
	return filter_date.split('-').reverse().join('/');
}

const dateInput = document.getElementById('date');
let clean_date = "";

if (dateInput) {
  if (dateInput.value) {
    clean_date = ready_filter_date(dateInput.value);
  }
  dateInput.addEventListener('change', () => {
    clean_date = dateInput.value ? ready_filter_date(dateInput.value) : "";
    renderDevlogs();
  });
}


let selectedDate = params.get('date');
function renderDevlogs(){
	let html = "";
	for (const entry of devlogs) {
	const showLink = clean_date === "" || clean_date === entry.date;
	  html += `
      <article class="log-entry">
        ${isDevPage && selectedDate === entry.date
          ? `<small>[${entry.date}] #${entry.tag}</small>
             <h4>${entry.title}</h4>
             <p>${entry.note}</p>`
          : showLink
            ? `<a href="devlog.html?date=${entry.date}">[${entry.date}]</a>`
            : ``}
      </article>
    `;
	}
	container.innerHTML = html;
}

renderDevlogs();

function toggle_logs(){
	container.classList.toggle('hidden');
}
