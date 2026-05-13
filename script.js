/* =========================
   DARK MODE
========================= */
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

function loadDarkMode() {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
  }
}

/* =========================
   SAVE CARD
========================= */
function saveCard() {
  const name = document.getElementById("name")?.value.trim();
  const age = document.getElementById("age")?.value.trim();
  const gender = document.getElementById("gender")?.value;
  const occupation = document.getElementById("occupation")?.value.trim();
  const bio = document.getElementById("bio")?.value.trim();
  const tagsInput = document.getElementById("tags")?.value;

  const tags = tagsInput ? tagsInput.split(",") : [];

  if (!name || !age || !gender) {
    alert("Please fill Name, Age, and Gender");
    return;
  }

  let cards = JSON.parse(localStorage.getItem("cards")) || [];

  if (cards.length >= 5) {
    alert("Maximum 5 cards allowed");
    return;
  }

  const newCard = { name, age, gender, occupation, bio, tags };

  cards.push(newCard);
  localStorage.setItem("cards", JSON.stringify(cards));

  window.location.href = "vault.html";
}

/* =========================
   DISCARD FORM
========================= */
function discardCard() {
  document.querySelectorAll("input, textarea, select").forEach(el => el.value = "");
}

/* =========================
   DELETE SINGLE CARD
========================= */
function deleteCard(index) {
  let cards = JSON.parse(localStorage.getItem("cards")) || [];

  if (!confirm("Delete this card?")) return;

  cards.splice(index, 1);
  localStorage.setItem("cards", JSON.stringify(cards));

  loadCards();
}

/* =========================
   DELETE SELECTED
========================= */
function deleteSelected() {
  let cards = JSON.parse(localStorage.getItem("cards")) || [];

  const checked = document.querySelectorAll(".select-card:checked");

  if (checked.length === 0) {
    alert("No cards selected");
    return;
  }

  let indexes = Array.from(checked).map(cb => Number(cb.dataset.index));

  indexes.sort((a, b) => b - a); // prevent shifting issue

  indexes.forEach(i => cards.splice(i, 1));

  localStorage.setItem("cards", JSON.stringify(cards));
  loadCards();
}

/* =========================
   DELETE ALL
========================= */
function deleteAll() {
  if (!confirm("Delete ALL cards?")) return;

  localStorage.removeItem("cards");
  loadCards();
}

/* =========================
   EDIT CARD
========================= */
function editCard(index) {
  let cards = JSON.parse(localStorage.getItem("cards")) || [];
  const card = cards[index];

  // store temp edit
  localStorage.setItem("editCard", JSON.stringify(card));
  localStorage.setItem("editIndex", index);

  window.location.href = "form.html";
}

/* =========================
   LOAD FORM DATA (FOR EDIT)
========================= */
function loadFormData() {
  const editData = JSON.parse(localStorage.getItem("editCard"));

  if (!editData) return;

  document.getElementById("name").value = editData.name || "";
  document.getElementById("age").value = editData.age || "";
  document.getElementById("gender").value = editData.gender || "";
  document.getElementById("occupation").value = editData.occupation || "";
  document.getElementById("bio").value = editData.bio || "";
  document.getElementById("tags").value = editData.tags.join(",");

  // remove old card (so edited version replaces it)
  let cards = JSON.parse(localStorage.getItem("cards")) || [];
  const index = localStorage.getItem("editIndex");

  if (index !== null) {
    cards.splice(index, 1);
    localStorage.setItem("cards", JSON.stringify(cards));
  }

  localStorage.removeItem("editCard");
  localStorage.removeItem("editIndex");
}

/* =========================
   LOAD CARDS INTO VAULT
========================= */
function loadCards() {
  const vault = document.getElementById("vault");
  if (!vault) return;

  let cards = JSON.parse(localStorage.getItem("cards")) || [];

  vault.innerHTML = "";

  cards.forEach((card, index) => {
    const div = document.createElement("div");
    div.className = "card";

    let tagsHTML = "";
    if (card.tags) {
      card.tags.forEach(tag => {
        if (tag.trim() !== "") {
          tagsHTML += `<span class="tag">${tag.trim()}</span>`;
        }
      });
    }

    div.innerHTML = `
      <input type="checkbox" class="select-card" data-index="${index}">

      <div class="card-header">
        <h3>${card.name}</h3>
      </div>

      <div class="card-body">
        <p><strong>Age:</strong> ${card.age}</p>
        <p><strong>Gender:</strong> ${card.gender}</p>
        <p><strong>Occupation:</strong> ${card.occupation || "N/A"}</p>
        <p>${card.bio || ""}</p>
      </div>

      <div>${tagsHTML}</div>

      <div class="card-actions">
        <button class="edit-btn" onclick="editCard(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteCard(${index})">Delete</button>
      </div>
    `;

    vault.appendChild(div);
  });
}

/* =========================
   INIT (RUN ON PAGE LOAD)
========================= */
window.onload = function () {
  loadDarkMode();
  loadCards();
  loadFormData();
};




















































function loadHomeFeed() {
  const feed = document.getElementById("homeFeed");
  if (!feed) return;

  let cards = JSON.parse(localStorage.getItem("cards")) || [];

  feed.innerHTML = "";

  // Show newest first (like a blog)
  cards.slice().reverse().forEach(card => {
    const div = document.createElement("div");
    div.className = "blog-card";

    let tagsHTML = "";
    if (card.tags) {
      card.tags.forEach(tag => {
        if (tag.trim() !== "") {
          tagsHTML += `<span>${tag.trim()}</span>`;
        }
      });
    }

    div.innerHTML = `
      <div class="blog-title">${card.name}</div>
      <div class="blog-meta">${card.age} • ${card.gender} • ${card.occupation || "No job listed"}</div>
      <div class="blog-preview">
        ${(card.bio || "No description").substring(0, 80)}...
      </div>
      <div class="blog-tags">${tagsHTML}</div>
    `;

    feed.appendChild(div);
  });
}


window.onload = function () {
  loadDarkMode();
  loadCards();
  loadFormData();
  loadHomeFeed(); // 👈 ADD THIS
};