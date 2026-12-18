const publications = document.querySelector("#publications");
const conferences = document.querySelector("#conference-list");
const query = document.querySelector("#pub-query");
const entries = [...publications.querySelectorAll("p")];
document.querySelector(".pub-filter").hidden = false;
function revealPoster() {
  if (location.hash === "#datacenter-presentation") conferences.open = true;
}
revealPoster();
window.addEventListener("hashchange", revealPoster);
query.addEventListener("input", () => {
  const term = query.value.trim().toLowerCase();
  for (const entry of entries) entry.hidden = !entry.textContent.toLowerCase().includes(term);
  for (const heading of publications.querySelectorAll("h3")) {
    let next = heading.nextElementSibling;
    while (next?.matches("p[hidden]")) next = next.nextElementSibling;
    heading.hidden = !next?.matches("p");
  }
  conferences.hidden = !conferences.querySelector("p:not([hidden])");
  conferences.open = Boolean(term) && !conferences.hidden;
  const matches = entries.filter(entry => !entry.hidden).length;
  document.querySelector("#pub-count").textContent = term ? matches + " matching entries" : "";
});
