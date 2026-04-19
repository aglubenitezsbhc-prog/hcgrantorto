const homeBtn = document.querySelector('nav a:nth-child(1)');
const newsBtn = document.querySelector('nav a:nth-child(2)');
const squadraBtn = document.querySelector('nav a:nth-child(3)');

const hero = document.querySelector('.hero');
const news = document.querySelector('.news');
const squadra = document.getElementById('squadraView');

function showHome() {
  hero.style.display = "block";
  news.style.display = "block";
  squadra.style.display = "none";
  partite.style.display = "none"; 
   contact.style.display = "none";
  
}

function showNews() {
  hero.style.display = "none";
  news.style.display = "block";
  squadra.style.display = "none";
}

function showSquadra() {
  hero.style.display = "none";
  news.style.display = "none";
  squadra.style.display = "block";
}

homeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  showHome();
});

newsBtn.addEventListener("click", (e) => {
  e.preventDefault();
  showNews();
});

squadraBtn.addEventListener("click", (e) => {
  e.preventDefault();
  showSquadra();
});
const partiteBtn = document.querySelector('nav a:nth-child(4)');
const heroBtn = document.querySelector('.btn');

heroBtn.addEventListener("click", (e) => {
  e.preventDefault();

  hero.style.display = "none";
  news.style.display = "none";
  squadra.style.display = "none";
  partite.style.display = "block";
});
const partite = document.getElementById('partiteView');

partiteBtn.addEventListener("click", (e) => {
  e.preventDefault();
  hero.style.display = "none";
  news.style.display = "none";
  squadra.style.display = "none";
  partite.style.display = "block";
});
const contactBtn = document.querySelector('nav a:nth-child(5)');
const contact = document.getElementById('contactoView');

function showContact() {
  hero.style.display = "none";
  news.style.display = "none";
  squadra.style.display = "none";
  partite.style.display = "none";
  contact.style.display = "block";
}

contactBtn.addEventListener("click", (e) => {
  e.preventDefault();
  showContact();
});
document.querySelectorAll(".player-card").forEach(card => {
  const imgDiv = card.querySelector(".player-img");
  const images = card.dataset.images;

  if (!images) return;

  const imgs = images.split(",").map(i => i.trim()).filter(Boolean);

  let index = 0;
  let interval = null;

  // set imagen inicial
  imgDiv.style.backgroundImage = `url(${imgs[0]})`;

  card.addEventListener("mouseenter", () => {
    if (imgs.length <= 1) return;

    interval = setInterval(() => {
      index = (index + 1) % imgs.length;
      imgDiv.style.backgroundImage = `url(${imgs[index]})`;
    }, 800);
  });

  card.addEventListener("mouseleave", () => {
    clearInterval(interval);
    index = 0;
    imgDiv.style.backgroundImage = `url(${imgs[0]})`;
  });
});
