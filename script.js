document.addEventListener("DOMContentLoaded", () => {

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.getElementById("close");

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};

fetch("./kokteli.json")
  .then(res => res.json())
  .then(data => {
    const box = document.getElementById("kokteli-container");

    data.kokteli.forEach(k => {
      const div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <img src="${k.slika}">
        <div class="container">
          <h3>${k.ime}</h3>
          <p>${k.opis}</p>
        </div>
      `;

      div.onclick = () => {
        modal.style.display = "flex";

        modalBody.innerHTML = `
          <img src="${k.slika}" alt="${k.ime}" class="modal-img">
          <h2>${k.ime}</h2>
          <p>${k.opis}</p>
          <hr>
          <p><b>Sastojci:</b><br>${k.sastojci}</p>
          <p><b>Priprema:</b><br>${k.priprema}</p>
        `;
      };

      box.appendChild(div);
    });
  });

fetch("./klapa.xml")
  .then(res => res.text())
  .then(str => {
    const xml = new DOMParser().parseFromString(str, "text/xml");
    const pjesme = xml.getElementsByTagName("pjesma");
    const box = document.getElementById("klapa-container");

    for (let i = 0; i < pjesme.length; i++) {
      const naziv = pjesme[i].getElementsByTagName("naziv")[0].textContent;
      const tekst = pjesme[i].getElementsByTagName("tekst")[0].textContent;
      const ytId = pjesme[i].getElementsByTagName("youtube")[0].textContent.trim();

      const ytThumbnail = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
      const ytLink = `https://www.youtube.com/watch?v=${ytId}`;

      const div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <img src="${ytThumbnail}">
        <h3>${naziv}</h3>
      `;

      div.addEventListener("click", () => {
        modal.style.display = "flex";
        modalBody.innerHTML = `
          <h2>${naziv}</h2>
          <p style="white-space: pre-line;">${tekst}</p>
          <a href="${ytLink}" target="_blank">
            <img src="${ytThumbnail}" class="yt-thumb">
          </a>
        `;
      });

      box.appendChild(div);
    }
  });

});