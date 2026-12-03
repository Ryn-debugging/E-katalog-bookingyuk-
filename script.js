// =========================================================================
// DATA: 18 MENU LAYANAN & DAFTAR HARGA MITRA (BAGIAN 03 E-CATALOG 2026)
// =========================================================================
const servicesData = [
  // Sektor A: Barbershop, Pangkas Rambut, Salon & Kecantikan (10 SKU Prioritas)
  { code: 'BRB-01', name: 'Gentleman Cut + Cuci & Styling Pomade', category: 'Barbershop Modern', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '45 Menit', price: 'Rp25rb–35rb', wajibDp: false },
  { code: 'BRB-02', name: 'Pangkas Rambut Reguler Dewasa + Pijat', category: 'Pangkas Rambut', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '30 Menit', price: 'Rp15rb–20rb', wajibDp: false },
  { code: 'BRB-03', name: 'Kids Haircut / Potong Rambut Anak & Pelajar', category: 'Pangkas Rambut', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '30 Menit', price: 'Rp12rb–20rb', wajibDp: false },
  { code: 'BRB-04', name: 'Paket Sultan Grooming (Cut + Shave + Mask)', category: 'Barbershop Modern', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '60 Menit', price: 'Rp40rb–55rb', wajibDp: false },
  { code: 'BRB-05', name: 'Hair Coloring / Semir Rambut Pria', category: 'Barbershop Modern', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '90 Menit', price: 'Rp35rb–95rb', wajibDp: false },
  { code: 'SLN-01', name: 'Creambath Tradisional Buah + Blow Dry', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '60 Menit', price: 'Rp45rb–65rb', wajibDp: false },
  { code: 'SLN-02', name: 'Hair Mask Keratin Spa & Catok Styling', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '60 Menit', price: 'Rp50rb–75rb', wajibDp: false },
  { code: 'SLN-03', name: 'Brightening Facial Treatment + Totok Wajah', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '75 Menit', price: 'Rp60rb–95rb', wajibDp: false },
  { code: 'SLN-04', name: 'Smoothing Keratin Lurus Alami', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '150 Menit', price: 'Rp150rb–280rb', wajibDp: true },
  { code: 'SLN-05', name: 'Manicure, Pedicure & Gel Nail Art', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '60 Menit', price: 'Rp40rb–85rb', wajibDp: false },

  // Sektor B: Refleksi & Pijat, Laundry & Shoes Care, serta Lapangan Olahraga (8 SKU)
  { code: 'RFL-01', name: 'Pijat Refleksi Kaki, Betis & Pundak', category: 'Refleksi & Pijat', group: 'SEKTOR_B', filterKey: 'Refleksi', duration: '60 Menit', price: 'Rp40rb–55rb', wajibDp: false },
  { code: 'RFL-02', name: 'Full Body Traditional Massage Aromaterapi', category: 'Refleksi & Pijat', group: 'SEKTOR_B', filterKey: 'Refleksi', duration: '90 Menit', price: 'Rp75rb–100rb', wajibDp: false },
  { code: 'RFL-03', name: 'Terapi Bekam Sunnah & Totok Punggung', category: 'Refleksi & Pijat', group: 'SEKTOR_B', filterKey: 'Refleksi', duration: '45 Menit', price: 'Rp55rb–75rb', wajibDp: false },
  { code: 'LND-01', name: 'Booking Slot Drop-Off Laundry Express 6 Jam', category: 'Laundry & Sepatu', group: 'SEKTOR_B', filterKey: 'Laundry', duration: 'Slot 30 Mnt', price: 'Rp8rb–12rb/kg', wajibDp: false },
  { code: 'LND-02', name: 'Deep Clean Sneakers & Cuci Sepatu Premium', category: 'Laundry & Sepatu', group: 'SEKTOR_B', filterKey: 'Laundry', duration: 'Slot Drop-Off', price: 'Rp25rb–40rb/psg', wajibDp: false },
  { code: 'LND-03', name: 'Cuci Satuan Bedcover / Jas Dry Clean', category: 'Laundry & Sepatu', group: 'SEKTOR_B', filterKey: 'Laundry', duration: 'Slot Drop-Off', price: 'Rp25rb–50rb/pcs', wajibDp: false },
  { code: 'SPT-01', name: 'Sewa Lapangan Futsal Vinyl / Sintetis', category: 'Lapangan Olahraga', group: 'SEKTOR_B', filterKey: 'Olahraga', duration: '60 Menit/Jam', price: 'Rp85rb–125rb/jam', wajibDp: true },
  { code: 'SPT-02', name: 'Sewa Lapangan Badminton Indoor Karpet', category: 'Lapangan Olahraga', group: 'SEKTOR_B', filterKey: 'Olahraga', duration: '60 Menit/Jam', price: 'Rp35rb–50rb/jam', wajibDp: false }
];

let currentCategoryFilter = 'ALL';
let selectedServiceForModal = servicesData[0];

// =========================================================================
// RENDER SERVICES DIRECTORY
// =========================================================================
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  const query = document.getElementById('serviceSearch').value.toLowerCase().trim();

  const filtered = servicesData.filter(item => {
    const matchCat =
      currentCategoryFilter === 'ALL' ||
      item.group === currentCategoryFilter ||
      item.filterKey === currentCategoryFilter;
    const matchText =
      item.name.toLowerCase().includes(query) ||
      item.code.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
        Tidak ada layanan yang cocok dengan kata kunci <strong>"${query}"</strong>.
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-blue-300 transition">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2.5">
          <span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-xs font-bold">${item.code}</span>
          <span class="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">${item.category}</span>
        </div>
        <h3 class="font-bold text-base text-slate-900 leading-snug">
          ${item.name}
          ${item.wajibDp ? '<span class="ml-1 inline-block text-[10px] font-extrabold uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Wajib DP</span>' : ''}
        </h3>
      </div>

      <div class="mt-4 pt-3.5 border-t border-slate-100">
        <div class="flex items-center justify-between text-xs text-slate-500 mb-3">
          <span class="flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5 text-slate-400"></i> ${item.duration}</span>
          <span class="text-sm font-extrabold text-slate-900">${item.price}</span>
        </div>
        <button onclick="openBookingModal('${item.code}')" class="w-full py-2 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-bold text-xs transition flex items-center justify-center gap-1.5">
          <i data-lucide="calendar-plus" class="w-3.5 h-3.5"></i> Booking Slot
        </button>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function setServiceFilter(filterKey, btnEl) {
  currentCategoryFilter = filterKey;
  document.querySelectorAll('#categoryTabs .filter-btn').forEach(btn => {
    btn.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
    btn.classList.add('bg-white', 'border', 'border-slate-200', 'text-slate-600');
  });
  btnEl.classList.remove('bg-white', 'border', 'border-slate-200', 'text-slate-600');
  btnEl.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
  renderServices();
}

function filterServices() {
  renderServices();
}

// =========================================================================
// B2B INTERACTIVE ORDER FORM LOGIC (BAGIAN 05)
// =========================================================================
function formatRupiah(num) {
  return 'Rp' + num.toLocaleString('id-ID');
}

function selectPackage(sku) {
  const radio = document.querySelector(`input[name="sysPackage"][value="${sku}"]`);
  if (radio) {
    radio.checked = true;
    updateOrderSummary();
  }
  document.getElementById('sec-05').scrollIntoView({ behavior: 'smooth' });
}

function toggleAddonAndScroll(sku) {
  const cb = document.getElementById(`addon-${sku}`);
  if (cb) {
    cb.checked = true;
    updateOrderSummary();
  }
  document.getElementById('sec-05').scrollIntoView({ behavior: 'smooth' });
}

function updateOrderSummary() {
  const selectedPkg = document.querySelector('input[name="sysPackage"]:checked');
  const pkgPrice = parseInt(selectedPkg.dataset.price, 10);
  const pkgName = selectedPkg.dataset.name;
  const pkgSku = selectedPkg.value;

  let total = pkgPrice;
  let itemsHtml = `
    <div class="flex justify-between items-start gap-2">
      <span class="text-slate-700 font-medium">[${pkgSku}] ${pkgName}</span>
      <span class="font-bold text-slate-900 shrink-0">${formatRupiah(pkgPrice)}</span>
    </div>
  `;

  const addonIds = ['BY-KIT-01', 'BY-API-02', 'BY-PAY-03', 'BY-MKT-04', 'BY-MKT-05'];
  addonIds.forEach(sku => {
    const cb = document.getElementById(`addon-${sku}`);
    if (cb && cb.checked) {
      const price = parseInt(cb.dataset.price, 10);
      total += price;
      itemsHtml += `
        <div class="flex justify-between items-start gap-2">
          <span class="text-slate-600">[${sku}] ${cb.dataset.name}</span>
          <span class="font-bold text-slate-800 shrink-0">${formatRupiah(price)}</span>
        </div>
      `;
    }
  });

  document.getElementById('summaryItems').innerHTML = itemsHtml;
  document.getElementById('summaryTotal').textContent = formatRupiah(total);

  // Update preview text
  const store = document.getElementById('storeName').value.trim();
  const sector = document.querySelector('input[name="sector"]:checked').value;
  const owner = document.getElementById('ownerName').value.trim();
  const wa = document.getElementById('ownerWa').value.trim();

  document.getElementById('previewStore').innerHTML = `Toko: <strong>${store || '<span class="italic font-normal text-slate-400">(Belum diisi)</span>'}</strong>`;
  document.getElementById('previewSector').innerHTML = `Sektor: <strong>${sector}</strong>`;
  document.getElementById('previewOwner').innerHTML = `Pemilik: <strong>${owner || '<span class="italic font-normal text-slate-400">(Belum diisi)</span>'}</strong> ${wa ? `(${wa})` : ''}`;
}

function submitPartnerOrder(e) {
  e.preventDefault();
  const store = document.getElementById('storeName').value.trim();
  const sector = document.querySelector('input[name="sector"]:checked').value;
  const owner = document.getElementById('ownerName').value.trim();
  const wa = document.getElementById('ownerWa').value.trim();
  const address = document.getElementById('storeAddress').value.trim();

  const selectedPkg = document.querySelector('input[name="sysPackage"]:checked');
  let total = parseInt(selectedPkg.dataset.price, 10);
  let selectedAddons = [];

  ['BY-KIT-01', 'BY-API-02', 'BY-PAY-03', 'BY-MKT-04', 'BY-MKT-05'].forEach(sku => {
    const cb = document.getElementById(`addon-${sku}`);
    if (cb && cb.checked) {
      total += parseInt(cb.dataset.price, 10);
      selectedAddons.push(`• [${sku}] ${cb.dataset.name} (${formatRupiah(parseInt(cb.dataset.price, 10))})`);
    }
  });

  const message =
`Halo Admin *BookingYukk!*, saya ingin mendaftarkan kemitraan UMKM (E-Catalog 2026):

*DATA MITRA UMKM*
• Nama Usaha: ${store}
• Sektor: ${sector}
• Nama Pemilik: ${owner}
• No. WhatsApp: ${wa}
• Alamat Ruko: ${address}

*PAKET & SKU DIPILIH*
• Paket Utama: [${selectedPkg.value}] ${selectedPkg.dataset.name}
${selectedAddons.length > 0 ? selectedAddons.join('\n') : '• Add-On: Tidak ada'}

*Estimasi Total Awal: ${formatRupiah(total)}*
Mohon bantuan aktivasi & setup sistem. Terima kasih!`;

  const waUrl = `https://wa.me/6285793830821?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

// =========================================================================
// B2C BOOKING SIMULATION MODAL (MOD-02)
// =========================================================================
function openBookingModal(skuCode) {
  const item = servicesData.find(s => s.code === skuCode) || servicesData[0];
  selectedServiceForModal = item;

  document.getElementById('modalServiceCode').textContent = item.code;
  document.getElementById('modalServiceDuration').textContent = item.duration;
  document.getElementById('modalServiceName').textContent = item.name;
  document.getElementById('modalServiceCategory').textContent = item.category;
  document.getElementById('modalServicePrice').textContent = item.price;

  const dpBox = document.getElementById('modalDpWarning');
  if (item.wajibDp) {
    dpBox.classList.remove('hidden');
  } else {
    dpBox.classList.add('hidden');
  }

  // Set default date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById('bookDate').value = tomorrow.toISOString().split('T')[0];

  resetBookingModal();
  const modal = document.getElementById('bookingModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function resetBookingModal() {
  document.getElementById('customerBookingForm').classList.remove('hidden');
  document.getElementById('bookingTicketResult').classList.add('hidden');
}

function generateBookingTicket(e) {
  e.preventDefault();
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const custName = document.getElementById('custName').value.trim();
  const custWa = document.getElementById('custWa').value.trim();

  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const bookingCode = `BY-${selectedServiceForModal.code}-${randomNum}`;

  document.getElementById('generatedCode').textContent = bookingCode;
  document.getElementById('ticketSummaryText').innerHTML =
    `Atas nama <strong>${custName}</strong> (${custWa}) untuk layanan <strong>${selectedServiceForModal.name}</strong> pada <strong>${date}</strong> pukul <strong>${time}</strong>.`;

  const waMsg =
`Halo *BookingYukk!*, konfirmasi reservasi pelanggan (MOD-02):
• Kode Booking: *${bookingCode}*
• Layanan: [${selectedServiceForModal.code}] ${selectedServiceForModal.name}
• Jadwal: ${date}, ${time}
• Pemesan: ${custName} (${custWa})
• Estimasi Tarif: ${selectedServiceForModal.price}`;

  document.getElementById('sendBookingWaBtn').href = `https://wa.me/6285793830821?text=${encodeURIComponent(waMsg)}`;

  document.getElementById('customerBookingForm').classList.add('hidden');
  document.getElementById('bookingTicketResult').classList.remove('hidden');
  lucide.createIcons();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  updateOrderSummary();
  lucide.createIcons();
});