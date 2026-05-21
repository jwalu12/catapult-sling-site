const wallet = "0x9eb9f7f5c6e02471d5d0f23adb47f5dc03486b1a";
const assetBase = "https://catapult-sling.lovable.app/assets";

const imageMap = {
  "Cheetah Catch.": `${assetBase}/nft-cheetah-DpT-J6Bo.jpg`,
  "Ghost Art": `${assetBase}/nft-ghost-fru57xUT.jpg`,
  "Hydra Dracula - 4": `${assetBase}/nft-hydra-GbLzy5hY.jpg`,
  "Hydra Dracula - 3": `${assetBase}/nft-hydra-GbLzy5hY.jpg`,
  "Hydra Dracula - 2": `${assetBase}/nft-hydra-GbLzy5hY.jpg`,
  "Hydra Dracula - 1": `${assetBase}/nft-hydra-GbLzy5hY.jpg`,
  "Beast - 2": `${assetBase}/nft-hydra-GbLzy5hY.jpg`,
  "Beast - 1": `${assetBase}/nft-hydra-GbLzy5hY.jpg`,
  "Alpha Bike - 2": `${assetBase}/nft-bike-B1iTNTej.jpg`,
  "Alpha Bike - 1": `${assetBase}/nft-bike-B1iTNTej.jpg`,
  "Bunny G - 7": `${assetBase}/nft-bunny-BBPiEM8S.jpg`,
  "Bunny G - 5": `${assetBase}/nft-bunny-BBPiEM8S.jpg`,
  "Bunny G - 4": `${assetBase}/nft-bunny-BBPiEM8S.jpg`,
  "Bunny G - 3": `${assetBase}/nft-bunny-BBPiEM8S.jpg`,
  "Bunny G - 2": `${assetBase}/nft-bunny-BBPiEM8S.jpg`
};

const items = [
  ["Cheetah Catch.", "Catapult_sling", "7"],
  ["Ghost Art", "Catapult_sling", "5"],
  ["Mirrors - A 3", "Catapult-sling Collection", ""],
  ["Futuristic dive.", "Catapult_sling", ""],
  ["Alpha Bike - 2", "Catapult_sling", ""],
  ["Hydra Dracula - 4", "Catapult-sling Collection", ""],
  ["Moonlight - 3", "Catapult-sling Collection", ""],
  ["Bunny G - 7", "Catapult-sling Collection", ""],
  ["Alien A - 3", "Catapult_sling", "3"],
  ["Pet Art - 3", "Catapult_sling", "77"],
  ["Arta Giant - 2", "Catapult_sling", "17"],
  ["Arta Giant - 3", "Catapult_sling", "17"],
  ["Lion Lork", "Catapult-sling Collection", ""],
  ["Giraffe - Rq", "Catapult-sling Collection", ""],
  ["Alpha Bike - 1", "Catapult_sling", ""],
  ["Bunny G - 3", "Catapult-sling Collection", ""],
  ["Meta - 4", "Catapult-sling Collection", "77"],
  ["Giraffe G - 1", "Catapult-sling Collection", ""],
  ["Monstrous Animalia", "Catapult-sling Collection", ""],
  ["Meta - 1", "Catapult-sling Collection", ""],
  ["Beast - 2", "Catapult_sling", "77"],
  ["Bunny G - 5", "Catapult-sling Collection", ""],
  ["Arta Giant - 4", "Catapult_sling", "3"],
  ["Hydra Dracula - 3", "Catapult-sling Collection", ""],
  ["Alien A - 4", "Catapult_sling", ""],
  ["Dragon G - 3", "Catapult_sling", "17"],
  ["Alien A - 2", "Catapult_sling", ""],
  ["Moonlight - 2", "Catapult-sling Collection", ""],
  ["Monster Felwin - 3", "Catapult_sling", "97"],
  ["Mirrors - A 1", "Catapult-sling Collection", ""],
  ["Mirrors - A 4", "Catapult-sling Collection", ""],
  ["Hydra Dracula - 1", "Catapult-sling Collection", ""],
  ["Bunny G - 2", "Catapult-sling Collection", ""],
  ["Beast - 1", "Catapult_sling", "77"],
  ["Giant Elf - 1", "Catapult_sling", ""],
  ["Frozen Catapult_sling", "Catapult-sling Collection", ""],
  ["Phat z Goblin.", "Catapult-sling Collection", ""],
  ["Meta - 3", "Catapult_sling", "77"],
  ["Alien A - 1", "Catapult-sling Collection", ""],
  ["Monster Felwin - 1", "Catapult_sling", "37"],
  ["Bunny G - 4", "Catapult-sling Collection", ""],
  ["Animalia Snake - D 1", "Catapult_sling", ""],
  ["Meta - 2", "Catapult_sling", ""],
  ["Giraffe -Rw", "Catapult-sling Collection", ""],
  ["Dragon G -1", "Catapult_sling", ""],
  ["Moonlight - 1", "Catapult-sling Collection", ""],
  ["Digital Music Art", "Catapult-sling Collection", ""],
  ["Giant Elf - 4", "Catapult_sling", ""],
  ["Giraffe G - 3", "Catapult-sling Collection", "2"],
  ["Hydra Dracula - 2", "Catapult-sling Collection", ""]
].map(([name, collection, marker], index) => ({
  id: index + 1,
  name,
  collection,
  marker,
  image: imageMap[name],
  status: "Not listed"
}));

const gallery = document.querySelector("#gallery");
const count = document.querySelector("#visible-count");
const search = document.querySelector("#item-search");
let activeFilter = "all";

function fallbackStyle(index) {
  const styles = [
    ["rgba(143,92,255,0.86)", "rgba(2,217,255,0.72)"],
    ["rgba(255,120,187,0.82)", "rgba(255,196,143,0.78)"],
    ["rgba(2,217,255,0.78)", "rgba(143,92,255,0.7)"],
    ["rgba(255,196,143,0.8)", "rgba(255,120,187,0.64)"]
  ];
  const pair = styles[index % styles.length];
  return `style="--a:${pair[0]};--b:${pair[1]};"`;
}

function createMedia(item, index) {
  if (item.image) {
    return `<img src="${item.image}" alt="${item.name}">`;
  }

  return `<div class="generated-media" ${fallbackStyle(index)} aria-hidden="true"></div>`;
}

function createCard(item, index) {
  const article = document.createElement("article");
  article.className = "item-card";
  article.dataset.collection = item.collection;
  article.dataset.status = "not-listed";
  article.dataset.search = `${item.name} ${item.collection}`.toLowerCase();

  article.innerHTML = `
    <div class="item-media">
      ${createMedia(item, index)}
      <span class="media-label">Media</span>
    </div>
    <div class="item-body">
      <span class="series">${item.collection}</span>
      <div class="item-title-row">
        <h3>${item.name}</h3>
        ${item.marker ? `<span class="badge">#${item.marker}</span>` : ""}
      </div>
      <p>${wallet}<br>${item.status} - Make offer</p>
    </div>
  `;

  return article;
}

function renderItems() {
  gallery.replaceChildren(...items.map(createCard));
  applyFilters();
}

function applyFilters() {
  const term = search.value.trim().toLowerCase();
  let visible = 0;

  document.querySelectorAll(".item-card").forEach((card) => {
    const matchesFilter =
      activeFilter === "all" ||
      card.dataset.collection === activeFilter ||
      card.dataset.status === activeFilter;
    const matchesSearch = !term || card.dataset.search.includes(term);
    const show = matchesFilter && matchesSearch;
    card.hidden = !show;
    if (show) visible += 1;
  });

  count.textContent = visible;
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });
    applyFilters();
  });
});

search.addEventListener("input", applyFilters);

renderItems();
