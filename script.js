(function () {
  'use strict';

  // =========================================================================
  // IMMUTABLE SOURCE OF TRUTH: KATALOG LAYANAN, PAKET SISTEM & ADD-ON
  // Mencegah manipulasi harga/nama via DevTools (DOM data-price tampering)
  // =========================================================================
  const OFFICIAL_WA_NUMBER = '6285793830821';
  const OFFICIAL_WA_ORIGIN = `https://wa.me/${OFFICIAL_WA_NUMBER}`;

  const SERVICES_DATA = Object.freeze([
    // Sektor A: Barbershop, Pangkas Rambut, Salon & Kecantikan (10 SKU Prioritas)
    Object.freeze({ code: 'BRB-01', name: 'Gentleman Cut + Cuci & Styling Pomade', category: 'Barbershop Modern', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '45 Menit', price: 'Rp25rb–35rb', wajibDp: false }),
    Object.freeze({ code: 'BRB-02', name: 'Pangkas Rambut Reguler Dewasa + Pijat', category: 'Pangkas Rambut', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '30 Menit', price: 'Rp15rb–20rb', wajibDp: false }),
    Object.freeze({ code: 'BRB-03', name: 'Kids Haircut / Potong Rambut Anak & Pelajar', category: 'Pangkas Rambut', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '30 Menit', price: 'Rp12rb–20rb', wajibDp: false }),
    Object.freeze({ code: 'BRB-04', name: 'Paket Sultan Grooming (Cut + Shave + Mask)', category: 'Barbershop Modern', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '60 Menit', price: 'Rp40rb–55rb', wajibDp: false }),
    Object.freeze({ code: 'BRB-05', name: 'Hair Coloring / Semir Rambut Pria', category: 'Barbershop Modern', group: 'SEKTOR_A', filterKey: 'Barbershop', duration: '90 Menit', price: 'Rp35rb–95rb', wajibDp: false }),
    Object.freeze({ code: 'SLN-01', name: 'Creambath Tradisional Buah + Blow Dry', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '60 Menit', price: 'Rp45rb–65rb', wajibDp: false }),
    Object.freeze({ code: 'SLN-02', name: 'Hair Mask Keratin Spa & Catok Styling', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '60 Menit', price: 'Rp50rb–75rb', wajibDp: false }),
    Object.freeze({ code: 'SLN-03', name: 'Brightening Facial Treatment + Totok Wajah', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '75 Menit', price: 'Rp60rb–95rb', wajibDp: false }),
    Object.freeze({ code: 'SLN-04', name: 'Smoothing Keratin Lurus Alami', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '150 Menit', price: 'Rp150rb–280rb', wajibDp: true }),
    Object.freeze({ code: 'SLN-05', name: 'Manicure, Pedicure & Gel Nail Art', category: 'Salon & Kecantikan', group: 'SEKTOR_A', filterKey: 'Salon', duration: '60 Menit', price: 'Rp40rb–85rb', wajibDp: false }),

    // Sektor B: Refleksi & Pijat, Laundry & Shoes Care, serta Lapangan Olahraga (8 SKU)
    Object.freeze({ code: 'RFL-01', name: 'Pijat Refleksi Kaki, Betis & Pundak', category: 'Refleksi & Pijat', group: 'SEKTOR_B', filterKey: 'Refleksi', duration: '60 Menit', price: 'Rp40rb–55rb', wajibDp: false }),
    Object.freeze({ code: 'RFL-02', name: 'Full Body Traditional Massage Aromaterapi', category: 'Refleksi & Pijat', group: 'SEKTOR_B', filterKey: 'Refleksi', duration: '90 Menit', price: 'Rp75rb–100rb', wajibDp: false }),
    Object.freeze({ code: 'RFL-03', name: 'Terapi Bekam Sunnah & Totok Punggung', category: 'Refleksi & Pijat', group: 'SEKTOR_B', filterKey: 'Refleksi', duration: '45 Menit', price: 'Rp55rb–75rb', wajibDp: false }),
    Object.freeze({ code: 'LND-01', name: 'Booking Slot Drop-Off Laundry Express 6 Jam', category: 'Laundry & Sepatu', group: 'SEKTOR_B', filterKey: 'Laundry', duration: 'Slot 30 Mnt', price: 'Rp8rb–12rb/kg', wajibDp: false }),
    Object.freeze({ code: 'LND-02', name: 'Deep Clean Sneakers & Cuci Sepatu Premium', category: 'Laundry & Sepatu', group: 'SEKTOR_B', filterKey: 'Laundry', duration: 'Slot Drop-Off', price: 'Rp25rb–40rb/psg', wajibDp: false }),
    Object.freeze({ code: 'LND-03', name: 'Cuci Satuan Bedcover / Jas Dry Clean', category: 'Laundry & Sepatu', group: 'SEKTOR_B', filterKey: 'Laundry', duration: 'Slot Drop-Off', price: 'Rp25rb–50rb/pcs', wajibDp: false }),
    Object.freeze({ code: 'SPT-01', name: 'Sewa Lapangan Futsal Vinyl / Sintetis', category: 'Lapangan Olahraga', group: 'SEKTOR_B', filterKey: 'Olahraga', duration: '60 Menit/Jam', price: 'Rp85rb–125rb/jam', wajibDp: true }),
    Object.freeze({ code: 'SPT-02', name: 'Sewa Lapangan Badminton Indoor Karpet', category: 'Lapangan Olahraga', group: 'SEKTOR_B', filterKey: 'Olahraga', duration: '60 Menit/Jam', price: 'Rp35rb–50rb/jam', wajibDp: false })
  ]);

  const PACKAGES_CATALOG = Object.freeze({
    'BY-PROMO-50': Object.freeze({ name: 'Early Adopter (GRATIS Bln 1)', price: 0 }),
    'BY-SYS-01': Object.freeze({ name: 'Starter (Rp30rb/bln)', price: 30000 }),
    'BY-SYS-02': Object.freeze({ name: 'Pro Bisnis (Rp50rb/bln)', price: 50000 })
  });

  const ADDONS_CATALOG = Object.freeze({
    'BY-KIT-01': Object.freeze({ name: 'QR Akrilik Meja + Stiker', price: 5000 }),
    'BY-API-02': Object.freeze({ name: 'WA Gateway Notifikasi', price: 2000 }),
    'BY-PAY-03': Object.freeze({ name: 'DP Online QRIS', price: 0 }),
    'BY-MKT-04': Object.freeze({ name: 'Cetak Brosur 5 Lbr', price: 10000 }),
    'BY-MKT-05': Object.freeze({ name: 'Standing X-Banner 60x160', price: 30000 })
  });

  const ALLOWED_SECTORS = Object.freeze([
    'Barbershop / Pangkas',
    'Salon & Kecantikan',
    'Refleksi & Pijat',
    'Laundry & Sepatu',
    'Lapangan Olahraga'
  ]);

  const ALLOWED_FILTERS = Object.freeze([
    'ALL',
    'SEKTOR_A',
    'SEKTOR_B',
    'Barbershop',
    'Salon',
    'Refleksi',
    'Laundry',
    'Olahraga'
  ]);

  const ALLOWED_TIME_SLOTS = Object.freeze([
    '09:00 WIB',
    '10:30 WIB',
    '13:00 WIB',
    '15:30 WIB',
    '19:00 WIB'
  ]);

  let currentCategoryFilter = 'ALL';
  let selectedServiceForModal = SERVICES_DATA[0];

  // =========================================================================
  // SECURITY & SANITIZATION HELPERS
  // =========================================================================
  function refreshIcons() {
    if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /**
   * Membersihkan teks input pengguna dari karakter kontrol, baris baru,
   * dan karakter pemformatan WhatsApp (*, _, ~, `) untuk mencegah injeksi/spoofing pesan.
   */
  function sanitizeForWhatsApp(value, maxLength) {
    return String(value || '')
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .replace(/[*_~`]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLength);
  }

  /**
   * Memvalidasi dan menormalisasi nomor WhatsApp Indonesia (08xx / +628xx / 628xx).
   */
  function normalizeIndonesianPhone(rawPhone) {
    const cleaned = String(rawPhone || '').replace(/[\s\-().]/g, '');
    if (!/^(?:\+?62|0)8[1-9][0-9]{6,11}$/.test(cleaned)) {
      return null;
    }
    return cleaned;
  }

  /**
   * Menghasilkan angka acak kriptografis yang aman (CSPRNG) tanpa modulo bias.
   */
  function generateSecureFourDigits() {
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const array = new Uint32Array(1);
      const limit = 4294960000; // Kelipatan terbesar dari 9000 di bawah 2^32
      let rand;
      do {
        window.crypto.getRandomValues(array);
        rand = array[0];
      } while (rand >= limit);
      return 1000 + (rand % 9000);
    }
    return Math.floor(1000 + Math.random() * 9000);
  }

  /**
   * Format tanggal lokal YYYY-MM-DD yang akurat terhadap zona waktu perangkat pengguna.
   */
  function formatLocalDateISO(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Membuat URL WhatsApp resmi dengan validasi ketat terhadap origin & protokol.
   */
  function buildOfficialWhatsAppUrl(message) {
    const url = `${OFFICIAL_WA_ORIGIN}?text=${encodeURIComponent(message)}`;
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' || parsed.origin !== 'https://wa.me' || parsed.pathname !== `/${OFFICIAL_WA_NUMBER}`) {
      throw new Error('Tujuan URL WhatsApp tidak valid.');
    }
    return parsed.toString();
  }

  function formatRupiah(num) {
    const safeNum = Number.isFinite(num) && num >= 0 ? num : 0;
    return 'Rp' + safeNum.toLocaleString('id-ID');
  }

  // =========================================================================
  // RENDER SERVICES DIRECTORY (100% SAFE DOM API - TANPA innerHTML)
  // =========================================================================
  function createServiceCard(item) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-blue-300 transition';

    const topSection = document.createElement('div');

    const badgeRow = document.createElement('div');
    badgeRow.className = 'flex items-center justify-between gap-2 mb-2.5';

    const codeBadge = document.createElement('span');
    codeBadge.className = 'px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-xs font-bold';
    codeBadge.textContent = item.code;

    const categoryBadge = document.createElement('span');
    categoryBadge.className = 'text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full';
    categoryBadge.textContent = item.category;

    badgeRow.append(codeBadge, categoryBadge);

    const titleEl = document.createElement('h3');
    titleEl.className = 'font-bold text-base text-slate-900 leading-snug';
    titleEl.append(document.createTextNode(item.name));

    if (item.wajibDp) {
      const dpBadge = document.createElement('span');
      dpBadge.className = 'ml-1 inline-block text-[10px] font-extrabold uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded';
      dpBadge.textContent = 'Wajib DP';
      titleEl.append(' ', dpBadge);
    }

    topSection.append(badgeRow, titleEl);

    const bottomSection = document.createElement('div');
    bottomSection.className = 'mt-4 pt-3.5 border-t border-slate-100';

    const metaRow = document.createElement('div');
    metaRow.className = 'flex items-center justify-between text-xs text-slate-500 mb-3';

    const durationSpan = document.createElement('span');
    durationSpan.className = 'flex items-center gap-1';
    const clockIcon = document.createElement('i');
    clockIcon.setAttribute('data-lucide', 'clock');
    clockIcon.className = 'w-3.5 h-3.5 text-slate-400';
    durationSpan.append(clockIcon, document.createTextNode(` ${item.duration}`));

    const priceSpan = document.createElement('span');
    priceSpan.className = 'text-sm font-extrabold text-slate-900';
    priceSpan.textContent = item.price;

    metaRow.append(durationSpan, priceSpan);

    const bookBtn = document.createElement('button');
    bookBtn.type = 'button';
    bookBtn.dataset.openBooking = item.code;
    bookBtn.className = 'w-full py-2 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-bold text-xs transition flex items-center justify-center gap-1.5';

    const calIcon = document.createElement('i');
    calIcon.setAttribute('data-lucide', 'calendar-plus');
    calIcon.className = 'w-3.5 h-3.5';
    bookBtn.append(calIcon, document.createTextNode(' Booking Slot'));

    bottomSection.append(metaRow, bookBtn);
    card.append(topSection, bottomSection);

    return card;
  }

  function renderServices() {
    const grid = document.getElementById('servicesGrid');
    const searchInput = document.getElementById('serviceSearch');
    if (!grid || !searchInput) return;

    const rawQuery = searchInput.value.trim().slice(0, 60);
    const query = rawQuery.toLowerCase();

    const filtered = SERVICES_DATA.filter(item => {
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
      const emptyBox = document.createElement('div');
      emptyBox.className = 'col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-sm';

      const strongQuery = document.createElement('strong');
      strongQuery.textContent = `"${rawQuery}"`;

      emptyBox.append(
        document.createTextNode('Tidak ada layanan yang cocok dengan kata kunci '),
        strongQuery,
        document.createTextNode('.')
      );
      grid.replaceChildren(emptyBox);
      return;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach(item => {
      fragment.appendChild(createServiceCard(item));
    });
    grid.replaceChildren(fragment);
    refreshIcons();
  }

  function setServiceFilter(filterKey, btnEl) {
    if (!ALLOWED_FILTERS.includes(filterKey)) return;
    currentCategoryFilter = filterKey;

    document.querySelectorAll('#categoryTabs .filter-btn').forEach(btn => {
      btn.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
      btn.classList.add('bg-white', 'border', 'border-slate-200', 'text-slate-600');
    });

    if (btnEl) {
      btnEl.classList.remove('bg-white', 'border', 'border-slate-200', 'text-slate-600');
      btnEl.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
    }
    renderServices();
  }

  // =========================================================================
  // B2B INTERACTIVE ORDER FORM LOGIC (BAGIAN 05 - AMAN DARI XSS & TAMPERING)
  // =========================================================================
  function selectPackage(sku) {
    if (!Object.prototype.hasOwnProperty.call(PACKAGES_CATALOG, sku)) return;
    const radio = document.querySelector(`input[name="sysPackage"][value="${sku}"]`);
    if (radio) {
      radio.checked = true;
      updateOrderSummary();
    }
    const orderSection = document.getElementById('sec-05');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function toggleAddonAndScroll(sku) {
    if (!Object.prototype.hasOwnProperty.call(ADDONS_CATALOG, sku)) return;
    const cb = document.getElementById(`addon-${sku}`);
    if (cb) {
      cb.checked = true;
      updateOrderSummary();
    }
    const orderSection = document.getElementById('sec-05');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function createSummaryRow(label, priceText, isPrimary) {
    const row = document.createElement('div');
    row.className = 'flex justify-between items-start gap-2';

    const labelSpan = document.createElement('span');
    labelSpan.className = isPrimary ? 'text-slate-700 font-medium' : 'text-slate-600';
    labelSpan.textContent = label;

    const priceSpan = document.createElement('span');
    priceSpan.className = isPrimary ? 'font-bold text-slate-900 shrink-0' : 'font-bold text-slate-800 shrink-0';
    priceSpan.textContent = priceText;

    row.append(labelSpan, priceSpan);
    return row;
  }

  function renderPreviewLine(containerId, labelPrefix, mainValue, optionalSuffix) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const nodes = [document.createTextNode(`${labelPrefix}: `)];
    if (mainValue) {
      const strong = document.createElement('strong');
      strong.textContent = mainValue;
      nodes.push(strong);
      if (optionalSuffix) {
        nodes.push(document.createTextNode(` (${optionalSuffix})`));
      }
    } else {
      const placeholder = document.createElement('span');
      placeholder.className = 'italic font-normal text-slate-400';
      placeholder.textContent = '(Belum diisi)';
      nodes.push(placeholder);
    }
    container.replaceChildren(...nodes);
  }

  function updateOrderSummary() {
    const selectedPkgEl = document.querySelector('input[name="sysPackage"]:checked');
    const pkgSku = selectedPkgEl && Object.prototype.hasOwnProperty.call(PACKAGES_CATALOG, selectedPkgEl.value)
      ? selectedPkgEl.value
      : 'BY-PROMO-50';
    const pkgInfo = PACKAGES_CATALOG[pkgSku];

    let total = pkgInfo.price;
    const summaryFragment = document.createDocumentFragment();
    summaryFragment.appendChild(
      createSummaryRow(`[${pkgSku}] ${pkgInfo.name}`, formatRupiah(pkgInfo.price), true)
    );

    Object.keys(ADDONS_CATALOG).forEach(sku => {
      const cb = document.getElementById(`addon-${sku}`);
      if (cb && cb.checked) {
        const addonInfo = ADDONS_CATALOG[sku];
        total += addonInfo.price;
        summaryFragment.appendChild(
          createSummaryRow(`[${sku}] ${addonInfo.name}`, formatRupiah(addonInfo.price), false)
        );
      }
    });

    const summaryItemsEl = document.getElementById('summaryItems');
    const summaryTotalEl = document.getElementById('summaryTotal');
    if (summaryItemsEl) summaryItemsEl.replaceChildren(summaryFragment);
    if (summaryTotalEl) summaryTotalEl.textContent = formatRupiah(total);

    const store = sanitizeForWhatsApp(document.getElementById('storeName')?.value, 100);
    const rawSector = document.querySelector('input[name="sector"]:checked')?.value || '';
    const sector = ALLOWED_SECTORS.includes(rawSector) ? rawSector : ALLOWED_SECTORS[0];
    const owner = sanitizeForWhatsApp(document.getElementById('ownerName')?.value, 80);
    const waPreview = sanitizeForWhatsApp(document.getElementById('ownerWa')?.value, 20);

    renderPreviewLine('previewStore', 'Toko', store, '');
    renderPreviewLine('previewSector', 'Sektor', sector, '');
    renderPreviewLine('previewOwner', 'Pemilik', owner, waPreview);
  }

  function submitPartnerOrder(e) {
    e.preventDefault();

    const storeInput = document.getElementById('storeName');
    const ownerInput = document.getElementById('ownerName');
    const waInput = document.getElementById('ownerWa');
    const addressInput = document.getElementById('storeAddress');

    const store = sanitizeForWhatsApp(storeInput?.value, 100);
    const owner = sanitizeForWhatsApp(ownerInput?.value, 80);
    const normalizedWa = normalizeIndonesianPhone(waInput?.value);
    const address = sanitizeForWhatsApp(addressInput?.value, 250);

    if (!store || !owner || !address) {
      window.alert('Mohon lengkapi Nama Usaha, Nama Pemilik, dan Alamat Ruko terlebih dahulu.');
      return;
    }

    if (!normalizedWa) {
      window.alert('Format Nomor WhatsApp tidak valid. Gunakan nomor aktif diawali 08 atau +628 (contoh: 085793830821).');
      waInput?.focus();
      return;
    }

    const rawSector = document.querySelector('input[name="sector"]:checked')?.value || '';
    const sector = ALLOWED_SECTORS.includes(rawSector) ? rawSector : ALLOWED_SECTORS[0];

    const selectedPkgEl = document.querySelector('input[name="sysPackage"]:checked');
    const pkgSku = selectedPkgEl && Object.prototype.hasOwnProperty.call(PACKAGES_CATALOG, selectedPkgEl.value)
      ? selectedPkgEl.value
      : 'BY-PROMO-50';
    const pkgInfo = PACKAGES_CATALOG[pkgSku];

    let total = pkgInfo.price;
    const selectedAddons = [];

    Object.keys(ADDONS_CATALOG).forEach(sku => {
      const cb = document.getElementById(`addon-${sku}`);
      if (cb && cb.checked) {
        const addonInfo = ADDONS_CATALOG[sku];
        total += addonInfo.price;
        selectedAddons.push(`• [${sku}] ${addonInfo.name} (${formatRupiah(addonInfo.price)})`);
      }
    });

    const message =
`Halo Admin *BookingYukk!*, saya ingin mendaftarkan kemitraan UMKM (E-Catalog 2026):

*DATA MITRA UMKM*
• Nama Usaha: ${store}
• Sektor: ${sector}
• Nama Pemilik: ${owner}
• No. WhatsApp: ${normalizedWa}
• Alamat Ruko: ${address}

*PAKET & SKU DIPILIH*
• Paket Utama: [${pkgSku}] ${pkgInfo.name}
${selectedAddons.length > 0 ? selectedAddons.join('\n') : '• Add-On: Tidak ada'}

*Estimasi Total Awal: ${formatRupiah(total)}*
Mohon bantuan aktivasi & setup sistem. Terima kasih!`;

    const waUrl = buildOfficialWhatsAppUrl(message);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  // =========================================================================
  // B2C BOOKING SIMULATION MODAL (MOD-02 - AMAN DARI XSS)
  // =========================================================================
  function openBookingModal(skuCode) {
    const item = SERVICES_DATA.find(s => s.code === skuCode) || SERVICES_DATA[0];
    selectedServiceForModal = item;

    document.getElementById('modalServiceCode').textContent = item.code;
    document.getElementById('modalServiceDuration').textContent = item.duration;
    document.getElementById('modalServiceName').textContent = item.name;
    document.getElementById('modalServiceCategory').textContent = item.category;
    document.getElementById('modalServicePrice').textContent = item.price;

    const dpBox = document.getElementById('modalDpWarning');
    if (dpBox) {
      dpBox.classList.toggle('hidden', !item.wajibDp);
    }

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const bookDateEl = document.getElementById('bookDate');
    if (bookDateEl) {
      bookDateEl.min = formatLocalDateISO(today);
      bookDateEl.value = formatLocalDateISO(tomorrow);
    }

    resetBookingModal();
    const modal = document.getElementById('bookingModal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
    refreshIcons();
  }

  function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  function resetBookingModal() {
    document.getElementById('customerBookingForm')?.classList.remove('hidden');
    document.getElementById('bookingTicketResult')?.classList.add('hidden');
    const waBtn = document.getElementById('sendBookingWaBtn');
    if (waBtn) {
      waBtn.removeAttribute('href');
    }
  }

  function generateBookingTicket(e) {
    e.preventDefault();

    const dateInput = document.getElementById('bookDate');
    const timeInput = document.getElementById('bookTime');
    const custNameInput = document.getElementById('custName');
    const custWaInput = document.getElementById('custWa');

    const rawDate = String(dateInput?.value || '').trim();
    const todayIso = formatLocalDateISO(new Date());
    if (!/^\d{4}-\d{2}-\d{2}$/.test(rawDate) || rawDate < todayIso) {
      window.alert('Silakan pilih tanggal kunjungan yang valid (minimal hari ini).');
      dateInput?.focus();
      return;
    }

    const rawTime = String(timeInput?.value || '').trim();
    const time = ALLOWED_TIME_SLOTS.includes(rawTime) ? rawTime : ALLOWED_TIME_SLOTS[0];

    const custName = sanitizeForWhatsApp(custNameInput?.value, 80);
    const custWa = normalizeIndonesianPhone(custWaInput?.value);

    if (!custName) {
      window.alert('Mohon isi Nama Pemesan terlebih dahulu.');
      custNameInput?.focus();
      return;
    }

    if (!custWa) {
      window.alert('Format Nomor WhatsApp tidak valid. Gunakan nomor aktif diawali 08 atau +628.');
      custWaInput?.focus();
      return;
    }

    const randomNum = generateSecureFourDigits();
    const bookingCode = `BY-${selectedServiceForModal.code}-${randomNum}`;

    document.getElementById('generatedCode').textContent = bookingCode;

    // Render ringkasan tiket secara aman menggunakan DOM Nodes (tanpa innerHTML)
    const summaryEl = document.getElementById('ticketSummaryText');
    if (summaryEl) {
      const strongName = document.createElement('strong');
      strongName.textContent = custName;

      const strongService = document.createElement('strong');
      strongService.textContent = selectedServiceForModal.name;

      const strongDate = document.createElement('strong');
      strongDate.textContent = rawDate;

      const strongTime = document.createElement('strong');
      strongTime.textContent = time;

      summaryEl.replaceChildren(
        document.createTextNode('Atas nama '),
        strongName,
        document.createTextNode(` (${custWa}) untuk layanan `),
        strongService,
        document.createTextNode(' pada '),
        strongDate,
        document.createTextNode(' pukul '),
        strongTime,
        document.createTextNode('.')
      );
    }

    const waMsg =
`Halo *BookingYukk!*, konfirmasi reservasi pelanggan (MOD-02):
• Kode Booking: *${bookingCode}*
• Layanan: [${selectedServiceForModal.code}] ${selectedServiceForModal.name}
• Jadwal: ${rawDate}, ${time}
• Pemesan: ${custName} (${custWa})
• Estimasi Tarif: ${selectedServiceForModal.price}`;

    const sendBtn = document.getElementById('sendBookingWaBtn');
    if (sendBtn) {
      sendBtn.href = buildOfficialWhatsAppUrl(waMsg);
    }

    document.getElementById('customerBookingForm')?.classList.add('hidden');
    document.getElementById('bookingTicketResult')?.classList.remove('hidden');
    refreshIcons();
  }

  // =========================================================================
  // EVENT LISTENERS INITIALIZATION (MENGGANTIKAN INLINE ON* DI HTML)
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Pencarian layanan
    const searchInput = document.getElementById('serviceSearch');
    if (searchInput) {
      searchInput.addEventListener('input', renderServices);
    }

    // 2. Filter kategori layanan (delegasi event)
    const categoryTabs = document.getElementById('categoryTabs');
    if (categoryTabs) {
      categoryTabs.addEventListener('click', e => {
        const btn = e.target.closest('button[data-filter]');
        if (btn) {
          setServiceFilter(btn.dataset.filter, btn);
        }
      });
    }

    // 3. Delegasi klik untuk tombol aksi paket, add-on, dan modal booking
    document.addEventListener('click', e => {
      const pkgBtn = e.target.closest('[data-select-package]');
      if (pkgBtn) {
        selectPackage(pkgBtn.dataset.selectPackage);
        return;
      }

      const addonBtn = e.target.closest('[data-toggle-addon]');
      if (addonBtn) {
        toggleAddonAndScroll(addonBtn.dataset.toggleAddon);
        return;
      }

      const bookingBtn = e.target.closest('[data-open-booking]');
      if (bookingBtn) {
        openBookingModal(bookingBtn.dataset.openBooking);
      }
    });

    // 4. Formulir Order Kemitraan B2B
    const partnerForm = document.getElementById('partnerOrderForm');
    if (partnerForm) {
      partnerForm.addEventListener('input', updateOrderSummary);
      partnerForm.addEventListener('change', updateOrderSummary);
      partnerForm.addEventListener('submit', submitPartnerOrder);
    }

    // 5. Modal Simulasi Booking B2C
    const customerBookingForm = document.getElementById('customerBookingForm');
    if (customerBookingForm) {
      customerBookingForm.addEventListener('submit', generateBookingTicket);
    }

    document.getElementById('closeBookingModalBtn')?.addEventListener('click', closeBookingModal);
    document.getElementById('resetBookingModalBtn')?.addEventListener('click', resetBookingModal);

    const bookingModal = document.getElementById('bookingModal');
    if (bookingModal) {
      bookingModal.addEventListener('click', e => {
        if (e.target === bookingModal) {
          closeBookingModal();
        }
      });
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && bookingModal && !bookingModal.classList.contains('hidden')) {
        closeBookingModal();
      }
    });

    // Render awal
    renderServices();
    updateOrderSummary();
    refreshIcons();
  });
})();
