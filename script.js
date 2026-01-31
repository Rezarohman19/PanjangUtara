// --- 1. DATA FASILITAS ---
const dataFasilitas = [
    { nama: "Kantor Kelurahan Panjang Utara", status: "BAHAYA" },
    { nama: "SDN 1 dan 3 Panjang Utara", status: "BAHAYA" },
    { nama: "Pasar Panjang", status: "RAWAN" },
    { nama: "Masjid Nurul Mustaqim", status: "RAWAN" },
    { nama: "Masjid Nurul Yaqin", status: "RAWAN" },
    { nama: "SDN 2 Panjang Utara", status: "BAHAYA" },
    { nama: "MIS Al Khairiyah Panjang", status: "RAWAN" },
    { nama: "Tugu Panjang", status: "BAHAYA" },
    { nama: "Masjid Jami Nurusa Addah", status: "RAWAN" },
    { nama: "Kelenteng Senapati Panjang", status: "RAWAN" }
];

// --- 2. DATA LEGENDA ---
const dataLegenda = [
    { nama: "Zona Aman", deskripsi: "Wilayah aman evakuasi.", tipe: "warna", kode: "#28a745" },
    { nama: "Zona Rawan", deskripsi: "Wilayah risiko sedang.", tipe: "warna", kode: "#ffc107" },
    { nama: "Zona Bahaya", deskripsi: "Wilayah risiko tinggi.", tipe: "warna", kode: "#dc3545" },
    { nama: "Kantor Kelurahan", deskripsi: "Pusat pemerintahan.", tipe: "icon", kode: "🏢" },
    { nama: "Sekolah", deskripsi: "Sarana pendidikan.", tipe: "icon", kode: "🏫" },
    { nama: "Tempat Ibadah", deskripsi: "Masjid/Kelenteng.", tipe: "icon", kode: "🕌" },
    { nama: "Pasar", deskripsi: "Pusat ekonomi.", tipe: "icon", kode: "🛒" },
    { nama: "Batas Jalan", deskripsi: "Jalur transportasi.", tipe: "line", kode: "#ffff00" }
];

// --- 3. DATA ANGGOTA KKN (UPDATED) ---
const dataAnggota = [
    { nama: "Ahmad Afandi", jurusan: "Koordinasi Desa", foto: "afandi.jpeg" },
    { nama: "M Reza Rohman", jurusan: "Wakil Koordinasi Desa", foto: "reza.jpeg" },
    { nama: "Dhia Qonita Zulfa", jurusan: "Sekretaris 1", foto: "dhia.jpeg" },
    { nama: "Uma Raissa Azalia", jurusan: "Sekretaris 2", foto: "raissa.jpeg" },
    { nama: "Mia Firianza", jurusan: "Acara 1", foto: "mia.jpeg" },
    { nama: "Manisha Sakina M", jurusan: "Acara 2", foto: "manisha.jpeg" },
    { nama: "Shabrina Azzahra M", jurusan: "Bendahara", foto: "shabrina.jpeg" },
    { nama: "Salma Melani", jurusan: "Humas 1", foto: "salma.jpeg" },
    { nama: "Alifia Mediyana", jurusan: "Humas 2", foto: "pia.jpeg" },
    { nama: "Nova Meidy M", jurusan: "Pubdok 1", foto: "nova.jpeg" },
    { nama: "Okta Safitri", jurusan: "Pubdok 2", foto: "okta.jpeg" },
    { nama: "Dedi Irawan", jurusan: "Logistik 1", foto: "dedi.jpeg" },
    { nama: "Ade Pranata", jurusan: "Logistik 2", foto: "ade.jpeg" }
];

// --- FUNGSI CUACA (API OPEN METEO) ---
async function getWeather() {
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-5.45&longitude=105.31&current_weather=true');
        const data = await response.json();
        
        const temp = Math.round(data.current_weather.temperature);
        const code = data.current_weather.weathercode;
        
        document.getElementById('temp-display').innerText = `${temp}°C`;
        
        let desc = "Cerah";
        let icon = "bi-sun-fill text-warning";
        
        if(code > 3) { desc = "Berawan"; icon = "bi-cloud-sun text-secondary"; }
        if(code > 50) { desc = "Hujan Ringan"; icon = "bi-cloud-drizzle-fill text-info"; }
        if(code > 60) { desc = "Hujan"; icon = "bi-cloud-rain-fill text-primary"; }
        if(code > 80) { desc = "Hujan Lebat"; icon = "bi-cloud-lightning-rain-fill text-dark"; }
        
        document.getElementById('weather-desc').innerText = desc;
        document.getElementById('weather-icon').className = `bi ${icon}`;
        
    } catch (error) {
        console.log("Gagal memuat cuaca", error);
        document.getElementById('weather-desc').innerText = "Data cuaca tidak tersedia";
    }
}

// --- RENDER SEMUA DATA ---
function renderAll() {
    // Render Simbol
    const listSimbol = document.getElementById('symbol-list');
    if(listSimbol) {
        listSimbol.innerHTML = '';
        dataLegenda.forEach(item => {
            let visual = item.tipe === 'warna' ? 
                `<div class="symbol-visual shadow-sm" style="background: ${item.kode}; border: 2px solid white;"></div>` : 
                (item.tipe === 'icon' ? `<span class="fs-4">${item.kode}</span>` : `<div class="symbol-visual" style="background: ${item.kode}; height: 6px; width: 35px; border-radius: 10px;"></div>`);
            
            listSimbol.innerHTML += `<div class="col-12 col-md-6"><div class="card card-custom symbol-card shadow-sm p-4 h-100 border-0"><div class="d-flex align-items-start"><div class="me-4 mt-1">${visual}</div><div><h6 class="fw-bold mb-1">${item.nama}</h6><p class="small text-muted mb-0">${item.deskripsi}</p></div></div></div></div>`;
        });
    }

    // Render Fasilitas
    const listFasilitas = document.getElementById('facility-list');
    if(listFasilitas) {
        listFasilitas.innerHTML = '';
        dataFasilitas.forEach(item => {
            let badgeClass = item.status === 'BAHAYA' ? 'badge-bahaya' : (item.status === 'RAWAN' ? 'badge-rawan' : 'badge-aman');
            listFasilitas.innerHTML += `<div class="col-md-6 col-lg-4"><div class="facility-card p-4 shadow-sm h-100 d-flex flex-column justify-content-between"><h6 class="fw-bold mb-3">${item.nama}</h6><span class="status-badge ${badgeClass}">Zona ${item.status}</span></div></div>`;
        });
    }

    // Render Anggota
    const listAnggota = document.getElementById('member-list');
    if(listAnggota) {
        listAnggota.innerHTML = '';
        dataAnggota.forEach(m => {
            listAnggota.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card member-card text-center p-4 h-100">
                    <div class="member-img-wrapper">
                        <img src="${m.foto}" alt="${m.nama}" class="member-img">
                    </div>
                    <h6 class="fw-bold mb-1 text-primary">${m.nama}</h6>
                    <p class="small text-muted mb-0">${m.jurusan}</p>
                </div>
            </div>`;
        });
    }
}

// --- FUNGSI ZOOM MAP ---
const mapImg = document.getElementById('mapImg');
const mapContainer = document.getElementById('mapWrapper');

if (mapImg && mapContainer) {
    mapImg.onclick = function() {
        const isZoomed = this.style.transform === "scale(1.5)";
        if (isZoomed) {
            this.style.transform = "scale(1)";
            this.style.cursor = "zoom-in";
            mapContainer.style.marginBottom = "0px"; 
        } else {
            this.style.transform = "scale(1.5)";
            this.style.cursor = "zoom-out";
            const extraHeight = (this.offsetHeight * 0.5); 
            mapContainer.style.marginBottom = `${extraHeight + 50}px`; 
        }
    };
}

// --- TEMA & ANIMASI ---
function toggleTheme() {
    const html = document.documentElement;
    const target = html.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-bs-theme', target);
    document.getElementById('theme-icon-nav').className = target === 'light' ? 'bi bi-moon-stars-fill text-primary' : 'bi bi-sun-fill text-warning';
    localStorage.setItem('theme_config', target);
}

function revealEffect() {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) el.classList.add("active");
    });
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme_config') || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    document.getElementById('theme-icon-nav').className = savedTheme === 'light' ? 'bi bi-moon-stars-fill text-primary' : 'bi bi-sun-fill text-warning';

    renderAll();
    getWeather(); // Panggil fungsi cuaca
    
    setTimeout(revealEffect, 100); 
    window.addEventListener("scroll", revealEffect);
});