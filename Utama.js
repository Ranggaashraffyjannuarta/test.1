document.addEventListener("DOMContentLoaded", function () {
    let navbar = document.getElementById("navbar");
    let slides = document.querySelectorAll(".hero-slide");
    let index = 0;

    // Efek Navbar Berubah Warna saat Scroll
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("solid");
            navbar.classList.remove("transparent");
        } else {
            navbar.classList.add("transparent");
            navbar.classList.remove("solid");
        }
    });

    // Fungsi untuk Hero Slider (pergantian gambar otomatis)
    function changeSlide() {
        slides.forEach((slide, i) => {
            slide.classList.remove("active");
            if (i === index) {
                slide.classList.add("active");
            }
        });

        index = (index + 1) % slides.length; // Loop kembali ke awal setelah slide terakhir
    }

    // Setel slide pertama sebagai aktif saat halaman dimuat
    slides[0].classList.add("active");

    // Ganti slide setiap 5 detik
    setInterval(changeSlide, 5000);
});
let scrollAmount = 0;
const slider = document.querySelector(".slider");
const cardWidth = document.querySelector(".provinsi-card").offsetWidth + 20; // Lebar kartu + gap

function slideNext() {
    if (scrollAmount < (slider.scrollWidth - slider.clientWidth)) {
        scrollAmount += cardWidth * 2; // Geser 2 kartu
        slider.style.transform = `translateX(-${scrollAmount}px)`;
    }
}

function slidePrev() {
    if (scrollAmount > 0) {
        scrollAmount -= cardWidth * 2; // Geser kembali 2 kartu
        slider.style.transform = `translateX(-${scrollAmount}px)`;
    }
}
function toggleMenu() {
    const nav = document.querySelector("nav ul");
    nav.classList.toggle("active");
}
// Suara untuk typing
var typingSound = new Audio('typing-sound.mp3'); // Pastikan ada file 'typing-sound.mp3'
var botSound = new Audio('chatbot-sound.mp3'); // Pastikan ada file 'chatbot-sound.mp3'

// Fungsi untuk membuka chatbox
function toggleChatbox() {
    var chatbox = document.getElementById('chatboxContainer');
    if (chatbox.style.display === 'none' || chatbox.style.display === '') {
        chatbox.style.display = 'flex';
    } else {
        chatbox.style.display = 'none';
    }
}

// Fungsi untuk menutup chatbox
function closeChatbox() {
    document.getElementById('chatboxContainer').style.display = 'none';
}

// Fungsi untuk mengirim pesan
function sendMessage() {
    var userInput = document.getElementById("userInput").value;
    if (userInput.trim() === "") {
        return; // Jangan kirim pesan kosong
    }

    var chatboxBody = document.getElementById("chatboxBody");
    
    // Tampilkan pesan pengguna
    var userMessage = document.createElement("div");
    userMessage.classList.add("message", "user-message");
    userMessage.innerHTML = `<p>${userInput}</p>`;
    chatboxBody.appendChild(userMessage);
    
    // Clear input field
    document.getElementById("userInput").value = "";

    // Aktifkan suara typing
    typingSound.play();
    
    // Tampilkan pesan bot dengan delay untuk efek typing
    setTimeout(function() {
        // Tampilkan pesan bot
        var botMessage = document.createElement("div");
        botMessage.classList.add("message", "bot-message");
        botMessage.innerHTML = `<p>${getBotResponse(userInput)}</p>`;
        chatboxBody.appendChild(botMessage);

        // Scroll ke bawah chatbox
        chatboxBody.scrollTop = chatboxBody.scrollHeight;

        // Mainkan suara chatbot setelah mengetik selesai
        botSound.play();
    }, 2000); // Delay selama 2 detik untuk meniru efek ketik
}

function getBotResponse(userInput) {
    const input = userInput.toLowerCase();

    if (input.includes("apa itu pondok") || input.includes("bina tauhid")) {
        return "Pondok Pesantren Mahasiswa Bina Tauhid adalah lembaga pendidikan berbasis pesantren yang ditujukan untuk mahasiswa Universitas Djuanda, mengintegrasikan pembinaan akademik dan spiritual.";
    } else if (input.includes("lokasi") || input.includes("dimana pondok")) {
        return "Pondok Pesantren Mahasiswa Bina Tauhid berlokasi di lingkungan Universitas Djuanda, Ciawi, Bogor.";
    } else if (input.includes("khusus mahasiswa unida")) {
        return "Ya, pondok ini khusus untuk mahasiswa Universitas Djuanda.";
    } else if (input.includes("luar kota") || input.includes("luar jawa")) {
        return "Santri dari luar kota atau luar Jawa sangat dipersilakan untuk bergabung. Kami menyediakan fasilitas asrama.";
    } else if (input.includes("visi") || input.includes("misi")) {
        return "Visinya adalah membentuk mahasiswa yang unggul dalam ilmu, iman, dan akhlak dengan dasar tauhid.";
    } else if (input.includes("cara mendaftar")) {
        return "Silakan kunjungi website resmi Universitas Djuanda atau hubungi admin pondok untuk formulir pendaftaran.";
    } else if (input.includes("syarat pendaftaran")) {
        return "Syarat umumnya: Muslim, terdaftar sebagai mahasiswa Unida, bersedia tinggal di asrama, dan mengikuti kegiatan pembinaan.";
    } else if (input.includes("seleksi") || input.includes("tes masuk")) {
        return "Ya, ada seleksi berupa wawancara dan verifikasi berkas.";
    } else if (input.includes("kapan pendaftaran")) {
        return "Pendaftaran dibuka setiap tahun ajaran baru, biasanya mulai Juni hingga Agustus.";
    } else if (input.includes("wajib kuliah")) {
        return "Ya, santri wajib menjadi mahasiswa aktif Universitas Djuanda.";
    } else if (input.includes("daftar dulu pondok")) {
        return "Bisa, namun tetap harus menyusul pendaftaran kuliah ke Universitas Djuanda.";
    } else if (input.includes("lulusan sma") || input.includes("lulusan smk")) {
        return "Boleh, lulusan SMA/MA/SMK bisa mendaftar ke pondok setelah mendaftar kuliah di Unida.";
    } else if (input.includes("mahasiswa pindahan")) {
        return "Boleh, selama menjadi mahasiswa aktif di Unida dan mengikuti aturan pondok.";
    } else if (input.includes("biaya") || input.includes("uang")) {
        return "Biaya masuk dan bulanan bervariasi, silakan hubungi admin untuk info detail. Ada juga program beasiswa.";
    } else if (input.includes("beasiswa")) {
        return "Ada beasiswa internal dan eksternal yang bisa diajukan oleh santri.";
    } else if (input.includes("cicilan") || input.includes("keringanan biaya")) {
        return "Pondok memberikan opsi cicilan atau keringanan dengan pertimbangan tertentu.";
    } else if (input.includes("fasilitas")) {
        return "Fasilitas kami meliputi asrama, aula, ruang belajar, masjid, dapur, puskesmas, dan akses WiFi.";
    } else if (input.includes("kamar")) {
        return "Santri akan tinggal di kamar bersama 2–4 orang tergantung kapasitas.";
    } else if (input.includes("makan")) {
        return "Makan disediakan 3 kali sehari oleh dapur pondok.";
    } else if (input.includes("laundry") || input.includes("cuci pakaian")) {
        return "Ada fasilitas mencuci mandiri dan jasa laundry berbayar di sekitar pondok.";
    } else if (input.includes("internet") || input.includes("wifi")) {
        return "Ya, tersedia akses internet/WiFi di area pondok.";
    } else if (input.includes("keamanan")) {
        return "Pondok dijaga oleh petugas keamanan 24 jam dan dilengkapi sistem pengawasan.";
    } else if (input.includes("kegiatan harian")) {
        return "Kegiatan harian mencakup shalat berjamaah, kajian, tahfidz, kuliah, dan mentoring.";
    } else if (input.includes("tahfidz")) {
        return "Ya, kami memiliki program tahfidz Al-Qur’an mulai dari dasar hingga lanjutan.";
    } else if (input.includes("kajian")) {
        return "Terdapat kajian rutin setiap pekan bersama para ustadz dan pembina.";
    } else if (input.includes("jadwal kuliah")) {
        return "Kegiatan pondok disesuaikan dengan jadwal kuliah agar tidak berbenturan.";
    } else if (input.includes("wajib ikut program pondok")) {
        return "Ya, semua santri wajib mengikuti seluruh kegiatan pondok sebagai bagian dari pembinaan.";
    } else if (input.includes("pengabdian masyarakat")) {
        return "Ada, santri turut serta dalam kegiatan sosial seperti bakti sosial, dakwah, dan pengajaran.";
    } else if (input.includes("akhlak") || input.includes("pembinaan spiritual")) {
        return "Pembinaan akhlak dilakukan melalui kajian, nasihat, dan pengawasan harian oleh pembina.";
    } else if (input.includes("seragam")) {
        return "Ya, ada seragam harian dan seragam resmi untuk kegiatan tertentu.";
    } else if (input.includes("motor") || input.includes("kendaraan pribadi")) {
        return "Boleh membawa motor dengan izin resmi dan parkir di area yang telah disediakan.";
    } else if (input.includes("keluar pondok")) {
        return "Santri bisa keluar pondok dengan izin resmi dari pembina.";
    } else if (input.includes("kerja sambil mondok")) {
        return "Tidak disarankan, karena fokus utama adalah pembinaan dan studi.";
    } else if (input.includes("izin pulang")) {
        return "Izin pulang bisa diajukan untuk keperluan mendesak atau libur panjang.";
    } else if (input.includes("tabrakan dengan kuliah")) {
        return "Jadwal pondok dirancang agar tidak mengganggu kuliah.";
    } else if (input.includes("wajib mondok semua mahasiswa")) {
        return "Tidak semua jurusan wajib mondok. Tapi sangat dianjurkan untuk yang ingin pembinaan intensif.";
    } else if (input.includes("jurusan kuliah")) {
        return "Semua jurusan bisa mondok. Kegiatan pondok bersifat umum untuk semua prodi.";
    } else if (input.includes("keluar pondok")) {
        return "Santri yang keluar pondok harus melalui prosedur resmi dan menyelesaikan administrasi.";
    } else if (input.includes("pengasuh") || input.includes("pembina")) {
        return "Pondok dibina oleh ustadz dan asatidz yang berpengalaman di bidang tarbiyah dan pendidikan.";
    } else if (input.includes("hubungi") || input.includes("kontak")) {
        return "Silakan hubungi admin pondok melalui WhatsApp di nomor yang tertera di website resmi.";
    } else if (input.includes("orang tua mengunjungi")) {
        return "Orang tua boleh mengunjungi santri di waktu dan hari yang telah ditentukan.";
    } else if (input.includes("ikhwan") || input.includes("akhwat")) {
        return "Tersedia dua lokasi pondok: satu untuk ikhwan (putra), dan satu lagi untuk akhwat (putri).";

    } else {
        return "Maaf, saya belum mengerti pertanyaanmu. Silakan coba dengan kata-kata lain atau hubungi admin langsung. 🤔";
    }
}

function toggleMenu() {
  const nav = document.querySelector("header nav ul");
  nav.classList.toggle("active");
}
