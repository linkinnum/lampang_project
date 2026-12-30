document.addEventListener("DOMContentLoaded", () => {
  const categoryPills = document.getElementById("foodCategoryPills");
  const searchInput = document.getElementById("foodSearchInput");
  const foodGrid = document.getElementById("foodGrid");
  const foodCount = document.getElementById("foodCount");

  if (!categoryPills || !searchInput || !foodGrid) return;

  let activeCategory = "all";

  function renderFoods() {
    const keyword = searchInput.value.trim().toLowerCase();

    const filtered = lampangFoods.filter(item => {
      const matchCategory = activeCategory === "all" || item.category === activeCategory;
      const matchKeyword =
        !keyword ||
        item.name.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.taste.toLowerCase().includes(keyword) ||
        item.whereToBuy.toLowerCase().includes(keyword) ||
        item.tag.toLowerCase().includes(keyword);

      return matchCategory && matchKeyword;
    });

    foodCount.textContent = `พบรายการอาหารและของฝาก ${filtered.length} รายการ`;
    foodGrid.innerHTML = "";

    if (filtered.length === 0) {
      foodGrid.innerHTML = `<div class="empty-state">ไม่พบเมนูหรือของฝากที่ตรงกับคำค้นหา ลองเลือกหมวดหมู่ "ทั้งหมด" หรือเปลี่ยนคำค้นดูนะครับ</div>`;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement("article");
      card.className = "card place-card";
      card.innerHTML = `
        <div class="card-art ${item.artClass}" aria-hidden="true">
          <span class="art-icon">${item.icon}</span>
          <span>${item.category}</span>
        </div>
        <div class="card-content place-card-body">
          <div class="place-top-meta">
            <span class="place-district-tag">🏷️ ${item.tag}</span>
          </div>
          <h2>${item.name}</h2>
          <p class="place-desc">${item.description}</p>
          <div class="place-info-box">
            <div><strong>✨ จุดเด่น/รสชาติ:</strong> ${item.taste}</div>
            <div><strong>🛍️ แหล่งซื้อแนะนำ:</strong> ${item.whereToBuy}</div>
          </div>
        </div>
      `;
      foodGrid.appendChild(card);
    });
  }

  categoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-pill");
    if (!btn) return;

    categoryPills.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderFoods();
  });

  searchInput.addEventListener("input", renderFoods);

  renderFoods();
});
