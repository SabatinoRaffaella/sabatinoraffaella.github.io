const devlogs = [
  {
    date: "2026-12-04",
    tag: "Rust / Perf",
    title: "Rust vs Flutter on heavy dictionary searchato",
    note: "I've destroyed a bunch of token to test Wasm on massive dict. lookups. Result: success?."
  },
  {
    date: "2026-12-03",
    tag: "CSS",
    title: "Folder-ception feat Gemini pure 100%water wasted and CSS",
    note: "I've scroccato (not funny use) of Gemini to make a folder-ception sorry I'm a disappointment. Also relearned Css Yey :D"
  }
];

const container = document.getElementById("devlog-list");
devlogs.forEach(entry => {
  container.innerHTML += `
    <article class="log-entry">
      <small>[${entry.date}] #${entry.tag}</small>
      <h4>${entry.title}</h4>
      <p>${entry.note}</p>
    </article>
  `;
});
