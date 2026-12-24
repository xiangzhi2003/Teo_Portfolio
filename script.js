const clips = [
  {
    title: "Entertainment News Desk",
    category: "ZH",
    outlet: "YesBoss",
    description: "Live event coverage and on-site Mandarin interviews.",
    url: ""
  },
  {
    title: "Trending News Rewrite",
    category: "ZH",
    outlet: "YesBoss",
    description: "Trending topics adapted into clear online stories.",
    url: ""
  },
  {
    title: "Breaking News Adaptation",
    category: "ZH",
    outlet: "Sin Chew Daily",
    description: "Fast-moving news prepared for publication.",
    url: ""
  },
  {
    title: "Politics & Press Coverage",
    category: "EN",
    outlet: "Sin Chew Daily",
    description: "English-source reporting adapted for a Mandarin desk.",
    url: ""
  },
  {
    title: "Metro / Community Feature",
    category: "BM",
    outlet: "Sin Chew Daily",
    description: "Malay-source material adapted into Mandarin features.",
    url: ""
  },
  {
    title: "Short-Form Social Video",
    category: "ZH",
    outlet: "YesBoss",
    description: "Vertical event storytelling edited with CapCut.",
    url: ""
  }
];

const workGrid = document.querySelector("#work-grid");

function renderClips(filter) {
  const visible = filter === "All"
    ? clips
    : clips.filter((clip) => clip.category === filter);

  workGrid.innerHTML = visible.map((clip) => `
    <article class="work-card">
      <p class="meta">${clip.category} · ${clip.outlet}</p>
      <h3>${clip.title}</h3>
      <p>${clip.description}</p>
      ${clip.url
        ? `<a href="${clip.url}" target="_blank" rel="noreferrer">Open story ↗</a>`
        : `<span class="pending">Pending link</span>`}
    </article>
  `).join("");
}

renderClips("All");

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderClips(button.dataset.filter);
  });
});

document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    const status = document.querySelector(".status");

    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }

    status.textContent = `${value} copied`;
    button.textContent = "Copied";
    setTimeout(() => {
      button.textContent = "Copy";
    }, 1600);
  });
});

document.querySelector(".inquiry").addEventListener("click", () => {
  const subject = encodeURIComponent("Portfolio inquiry");
  const body = encodeURIComponent("Hi Teo Hui Xin,\n\nI would like to discuss ");
  window.location.href = `mailto:xhuit08@gmail.com?subject=${subject}&body=${body}`;
});
