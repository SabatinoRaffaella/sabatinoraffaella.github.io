const container = document.getElementById("devlog-list");
const isDevPage = container.classList.contains("dev-page");
const params = new URLSearchParams(window.location.search);
let devlogs_copy = devlogs;

const date = document.getElementById('date');
let selectedDate;
if(date){
	selectedDate = mricaDateToEU(date.value);
	date.addEventListener('change', () => {
	devlogs_copy = devlogs;
	selectedDate = mricaDateToEU(date.value);
	renderDevlogs();
	}	
	);
}
else selectedDate= params;

function mricaDateToEU(Mricadate){
	return Mricadate.split('-').reverse().join('/');
	
}

function renderDevlogs() {	
	const list = selectedDate
    ? devlogs_copy.filter(entry => entry.date.startsWith(selectedDate))
    : devlogs_copy;
	
	const html = list.map(entry => {
	  const isExpanded = isDevPage;
	  return isExpanded
		? `<article class="devlog-entry expanded">
			 <small>[${entry.date}] #${entry.tag}</small>
			 <h4>${entry.title}</h4>
			 <p>${entry.note}</p>
		   </article>`
		: `<article class="devlog-entry">
			 <a href="devlog.html?date=${entry.date}">[${entry.date}]</a>
		   </article>`;
	}).join('');

	container.innerHTML = html;
}

renderDevlogs();

function toggle_logs(){
	container.classList.toggle('hidden');
}
