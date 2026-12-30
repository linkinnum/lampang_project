document.addEventListener("DOMContentLoaded", () => {
  const categoryPills = document.getElementById("categoryPills");
  const districtSelect = document.getElementById("placeDistrictSelect");
  const searchInput = document.getElementById("placeSearchInput");
  const placesGrid = document.getElementById("placesGrid");
  const placeCount = document.getElementById("placeCount");

  if (!categoryPills || !districtSelect || !searchInput || !placesGrid) return;

  let activeCategory = "all";

  // สร้างรายชื่ออำเภอที่มีในข้อมูลแบบไม่ซ้ำกัน
  const districts = [...new Set(lampangPlaces.map(p => p.district))];
  districts.forEach(district => {
    const opt = document.createElement("option");
    opt.value = district;
    opt.textContent = district;
    districtSelect.appendChild(opt);
  });

  function getMapUrl(placeName, districtName) {
    const query = encodeURIComponent(`${placeName} ${districtName} ลำปาง`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  }

  function renderPlaces() {
    const selectedDistrict = districtSelect.value;
    const keyword = searchInput.value.trim().toLowerCase();

    const filtered = lampangPlaces.filter(place => {
      const matchCategory = activeCategory === "all" || place.category === activeCategory;
      const matchDistrict = selectedDistrict === "all" || place.district === selectedDistrict;
      const matchKeyword =
        !keyword ||
        place.name.toLowerCase().includes(keyword) ||
        place.description.toLowerCase().includes(keyword) ||
        place.highlight.toLowerCase().includes(keyword) ||
        place.district.toLowerCase().includes(keyword) ||
        place.category.toLowerCase().includes(keyword);

      return matchCategory && matchDistrict && matchKeyword;
    });

    placeCount.textContent = `พบสถานที่ท่องเที่ยว ${filtered.length} แห่ง`;
    placesGrid.innerHTML = "";

    if (filtered.length === 0) {
      placesGrid.innerHTML = `<div class="empty-state">ไม่พบสถานที่ท่องเที่ยวที่ตรงกับคำค้นหา ลองเลือกหมวดหมู่ "ทั้งหมด" หรือเปลี่ยนคำค้นดูนะครับ</div>`;
      return;
    }

    filtered.forEach(place => {
      const card = document.createElement("article");
      card.className = "card place-card";
      card.innerHTML = `
        <div class="card-art ${place.artClass}" aria-hidden="true">
          <span class="art-icon">${place.icon}</span>
          <span>${place.category}</span>
        </div>
        <div class="card-content place-card-body">
          <div class="place-top-meta">
            <span class="place-district-tag">📍 ${place.district}</span>
          </div>
          <h2>${place.name}</h2>
          <p class="place-desc">${place.description}</p>
          <div class="place-info-box">
            <div><strong>🕒 เวลาเปิด-ปิด:</strong> ${place.hours}</div>
            <div><strong>✨ ไฮไลต์:</strong> ${place.highlight}</div>
          </div>
          <div class="place-footer-actions">
            <a class="agency-map-btn" href="${getMapUrl(place.name, place.district)}" target="_blank" rel="noopener noreferrer">🗺️ เปิดแผนที่ Google Maps</a>
          </div>
        </div>
      `;
      placesGrid.appendChild(card);
    });
  }

  // จัดการการคลิกปุ่มหมวดหมู่
  categoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-pill");
    if (!btn) return;

    categoryPills.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderPlaces();
  });

  districtSelect.addEventListener("change", renderPlaces);
  searchInput.addEventListener("input", renderPlaces);

  renderPlaces();
});
