// Set the studio's WhatsApp number here: country code + number, digits only.
const WHATSAPP = "910000000000";
const $ = (s) => document.querySelectorAll(s);
const waUrl = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
$("[data-wa]").forEach(a => { a.href = waUrl("Hi Lights & Lens, I would like to know about a shoot."); a.target = "_blank"; a.rel = "noopener"; });

const header = document.querySelector("header"), menu = document.querySelector(".menu"), nav = document.querySelector("#nav");
const onScroll = () => header.classList.toggle("on", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const setMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); header.classList.toggle("on", open || scrollY > 30); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -40px" });
  $(".rv").forEach(el => io.observe(el));
}

$(".filters button").forEach(b => b.onclick = () => {
  $(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
  $(".shot").forEach(s => s.hidden = b.dataset.f !== "All" && s.dataset.c !== b.dataset.f);
});
$(".shot").forEach(s => s.onclick = () => {
  const d = document.createElement("dialog");
  d.innerHTML = s.innerHTML + '<button class="btn">Close</button>';
  document.body.append(d); d.showModal();
  d.querySelector("button").onclick = () => d.close();
  d.onclose = () => d.remove();
});

const wanted = new URLSearchParams(location.search).get("service");
$("form.book").forEach(f => {
  if (wanted) f.elements.Service.value = wanted;
  f.onsubmit = (e) => {
    e.preventDefault();
    const lines = [...new FormData(f)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    location.href = waUrl("Booking enquiry\n" + lines.join("\n"));
  };
});
