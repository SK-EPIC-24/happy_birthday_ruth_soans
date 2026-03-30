const mediaItems = [
  { file: "20201124_193009.jpg", type: "image" },
  { file: "20201124_193114.jpg", type: "image" },
  { file: "20210326-095233-720x1560.mp4", type: "video" },
  { file: "Screenshot_20210611-012750_Instagram.jpg", type: "image" },
  { file: "20220305_184240.jpg", type: "image" },
  { file: "20220326_214932.mp4", type: "video" },
  { file: "20220404_155231.jpg", type: "image" },
  { file: "20220411_190933.jpg", type: "image" },
  { file: "Screenshot_20220421-232559_Instagram.jpg", type: "image" },
  { file: "20220507_234514.jpg", type: "image" },
  { file: "IMG-20220515-WA0028.jpg", type: "image" },
  { file: "IMG-20220515-WA0029.jpg", type: "image" },
  { file: "IMG-20220515-WA0030.jpg", type: "image" },
  { file: "IMG-20220515-WA0031.jpg", type: "image" },
  { file: "IMG-20220515-WA0032.jpg", type: "image" },
  { file: "IMG-20220515-WA0033.jpg", type: "image" },
  { file: "IMG-20220515-WA0034.jpg", type: "image" },
  { file: "IMG-20220515-WA0035.jpg", type: "image" },
  { file: "IMG-20220515-WA0037.jpg", type: "image" },
  { file: "IMG-20220515-WA0105.jpg", type: "image" },
  { file: "20220517_185922.jpg", type: "image" },
  { file: "20220517_185951.jpg", type: "image" },
  { file: "20220517_190013.jpg", type: "image" },
  { file: "Screenshot_20220521-090620_Instagram.jpg", type: "image" },
  { file: "IMG-20220523-WA0013.jpg", type: "image" },
  { file: "IMG-20220523-WA0014.jpg", type: "image" },
  { file: "IMG-20220523-WA0015.jpg", type: "image" },
  { file: "IMG-20220523-WA0016.jpg", type: "image" },
  { file: "IMG-20220523-WA0019.jpg", type: "image" },
  { file: "IMG-20220523-WA0020.jpg", type: "image" },
  { file: "IMG-20220523-WA0021.jpg", type: "image" },
  { file: "IMG-20220523-WA0022.jpg", type: "image" },
  { file: "IMG-20220523-WA0023.jpg", type: "image" },
  { file: "20220529_202857.jpg", type: "image" },
  { file: "IMG-20220627-WA0016.jpg", type: "image" },
  { file: "Screenshot_20220701-002926_Instagram.jpg", type: "image" },
  { file: "Screenshot_20220807-225545_WhatsApp.jpg", type: "image" },
  { file: "Screenshot_20220911-113540_Instagram.jpg", type: "image" },
  { file: "20230828_214136.jpg", type: "image" }
];

const featuredFiles = [
  "20201124_193114.jpg",
  "20220411_190933.jpg",
  "IMG-20220515-WA0033.jpg",
  "20220517_185951.jpg",
  "IMG-20220523-WA0020.jpg",
  "20220529_202857.jpg",
  "Screenshot_20220911-113540_Instagram.jpg",
  "20230828_214136.jpg"
];

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

const MEDIA_BASE = "RUTH Birthday";

function extractDateToken(fileName) {
  const match = fileName.match(/(20\d{2})(\d{2})(\d{2})/);
  if (!match) {
    return { key: "99999999", label: "Memory" };
  }

  const [, y, m, d] = match;
  const month = monthNames[Math.max(0, Number(m) - 1)] || "";
  return {
    key: `${y}${m}${d}`,
    label: `${d} ${month} ${y}`
  };
}

function titleFromFile(fileName) {
  const clean = fileName
    .replace(/\.(jpg|jpeg|png|mp4)$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return clean.length > 42 ? `${clean.slice(0, 39)}...` : clean;
}

const enriched = mediaItems
  .map((item) => {
    const dateInfo = extractDateToken(item.file);
    return {
      ...item,
      src: `${MEDIA_BASE}/${item.file}`,
      title: titleFromFile(item.file),
      dateKey: dateInfo.key,
      dateLabel: dateInfo.label
    };
  })
  .sort((a, b) => a.dateKey.localeCompare(b.dateKey));

const images = enriched.filter((item) => item.type === "image");
const videos = enriched.filter((item) => item.type === "video");
const featured = featuredFiles
  .map((file) => images.find((img) => img.file === file))
  .filter(Boolean);

const featuredGrid = document.getElementById("featuredGrid");
const timelineList = document.getElementById("timelineList");
const galleryGrid = document.getElementById("galleryGrid");
const videoGrid = document.getElementById("videoGrid");

function renderFeatured() {
  featured.forEach((item) => {
    const card = document.createElement("article");
    card.className = "featured-card";
    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}" loading="lazy">
      <p>${item.dateLabel}</p>
    `;
    featuredGrid.appendChild(card);
  });
}

function renderTimeline() {
  enriched.forEach((item, index) => {
    const row = document.createElement("article");
    row.className = "timeline-item reveal";
    row.style.transitionDelay = `${Math.min(index, 8) * 45}ms`;

    let visual = "";
    if (item.type === "image") {
      visual = `<img class="timeline-thumb" src="${item.src}" alt="${item.title}" loading="lazy">`;
    } else {
      visual = `<video class="timeline-thumb" src="${item.src}" muted playsinline preload="metadata"></video>`;
    }

    row.innerHTML = `
      ${visual}
      <div class="timeline-meta">
        <h3>${item.dateLabel}</h3>
        <p>${item.type === "video" ? "Video moment" : "Photo memory"}</p>
      </div>
    `;
    timelineList.appendChild(row);
  });
}

function renderGallery() {
  images.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.className = "gallery-item";
    btn.type = "button";
    btn.dataset.index = String(index);
    btn.setAttribute("aria-label", `Open memory from ${item.dateLabel}`);
    btn.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy">`;
    galleryGrid.appendChild(btn);
  });
}

function renderVideos() {
  videos.forEach((item) => {
    const card = document.createElement("article");
    card.className = "video-card";
    card.innerHTML = `
      <video controls preload="metadata" src="${item.src}"></video>
      <p>${item.dateLabel}</p>
    `;
    videoGrid.appendChild(card);
  });
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");
let currentImageIndex = 0;

function openLightbox(index) {
  currentImageIndex = index;
  const item = images[currentImageIndex];
  lightboxImage.src = item.src;
  lightboxCaption.textContent = `${item.dateLabel} - ${item.title}`;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeBox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

function showRelative(direction) {
  const total = images.length;
  currentImageIndex = (currentImageIndex + direction + total) % total;
  openLightbox(currentImageIndex);
}

galleryGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest(".gallery-item");
  if (!trigger) {
    return;
  }

  const idx = Number(trigger.dataset.index);
  openLightbox(idx);
});

closeLightbox.addEventListener("click", closeBox);
prevImage.addEventListener("click", () => showRelative(-1));
nextImage.addEventListener("click", () => showRelative(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeBox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "Escape") {
    closeBox();
  }

  if (event.key === "ArrowLeft") {
    showRelative(-1);
  }

  if (event.key === "ArrowRight") {
    showRelative(1);
  }
});

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function launchConfetti() {
  const colors = ["#ff5a36", "#008f7a", "#ffc300", "#0f3d72", "#ffffff"];
  const count = 90;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2.4 + Math.random() * 2.2}s`;
    piece.style.opacity = String(0.75 + Math.random() * 0.25);
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 5000);
  }
}

renderFeatured();
renderTimeline();
renderGallery();
renderVideos();
setupReveal();
setTimeout(launchConfetti, 350);
