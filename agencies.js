document.addEventListener("DOMContentLoaded", () => {
  const districtSelect = document.getElementById("districtSelect");
  const typeSelect = document.getElementById("typeSelect");
  const searchInput = document.getElementById("searchInput");
  const agencyList = document.getElementById("agencyList");

  if (!districtSelect || !typeSelect || !searchInput || !agencyList) return;

  // สร้างรายการอำเภอใน Dropdown อัตโนมัติ
  lampangAgencies.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d.district;
    opt.textContent = d.district;
    districtSelect.appendChild(opt);
  });

  function getBadgeClass(type) {
    if (type === "โรงพยาบาล") return "badge-hospital";
    if (type === "สถานีตำรวจ") return "badge-police";
    return "badge-local";
  }

  function renderAgencies() {
    const selectedDistrict = districtSelect.value;
    const selectedType = typeSelect.value;
    const keyword = searchInput.value.trim().toLowerCase();
    agencyList.innerHTML = "";

    let totalMatched = 0;

    lampangAgencies
      .filter(d => selectedDistrict === "all" || d.district === selectedDistrict)
      .forEach(d => {
        const matched = d.items.filter(item => {
          const matchType = selectedType === "all" || item.type === selectedType;
          const matchKeyword =
            !keyword ||
            item.name.toLowerCase().includes(keyword) ||
            item.type.toLowerCase().includes(keyword) ||
            item.address.toLowerCase().includes(keyword) ||
            d.district.toLowerCase().includes(keyword);
          return matchType && matchKeyword;
        });

        if (matched.length > 0) {
          totalMatched += matched.length;
          const card = document.createElement("article");
          card.className = "agency-district-card";
          card.innerHTML = `
            <h3>${d.district}</h3>
            ${matched.map(item => `
              <div class="agency-item">
                <span class="agency-badge ${getBadgeClass(item.type)}">${item.type}</span>
                <div class="agency-name">${item.name}</div>
                <div class="agency-meta">📍 ${item.address}</div>
                ${item.phone !== "-" ? `<a class="agency-phone" href="tel:${item.phone.replace(/[^0-9]/g, "")}">📞 ${item.phone}</a>` : ""}
              </div>
            `).join("")}
          `;
          agencyList.appendChild(card);
        }
      });

    if (totalMatched === 0) {
      agencyList.innerHTML = `<div class="empty-state">ไม่พบข้อมูลหน่วยงานที่ตรงกับคำค้นหา ลองเปลี่ยนคำค้นหรือเลือก "ทุกอำเภอ" ดูนะครับ</div>`;
    }
  }

  districtSelect.addEventListener("change", renderAgencies);
  typeSelect.addEventListener("change", renderAgencies);
  searchInput.addEventListener("input", renderAgencies);

  renderAgencies();
});
