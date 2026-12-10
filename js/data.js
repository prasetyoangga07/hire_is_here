// =========================================================================
// Portfolio Data — Edit file ini untuk memperbarui konten portofolio kamu
// =========================================================================

window.PORTFOLIO_DATA = {
    profile: {
        name: "Prasetyo Angga Permana",
        shortName: "Prasetyo",
        roles: [
            "Web Engineering",
            "Front-End Development",
            "UI/UX Design"
        ],
        tagline: "Membangun antarmuka web yang rapi, cepat, dan mudah digunakan — menggabungkan rekayasa perangkat lunak dengan kepekaan desain.",
        bio: "Mahasiswa S1 Informatika di Universitas Jenderal Soedirman. Antusias pada pengembangan web, desain antarmuka, dan pengabdian sosial, dengan pengalaman aktif berorganisasi serta bekerja dalam tim maupun mandiri.",
        location: "Banyumas, Jawa Tengah",
        timezone: "Asia/Jakarta",
        statusText: "Terbuka untuk Magang & Freelance",
        phone: "+62 857-2587-2794",
        whatsappNumber: "6285725872794",
        email: "prasetyopermana0886@gmail.com",
        cvUrl: "assets/cv/CV-Prasetyo-Angga-Permana.pdf",
        photo: "assets/img/profile.jpeg",
        icon: "assets/img/icon.png",
        socials: {
            github: "https://github.com/prasetyoangga07",
            githubLabel: "github.com/prasetyoangga07",
            linkedin: "https://www.linkedin.com/search/results/all/?keywords=Prasetyo%20Angga%20Permana",
            linkedinLabel: "Prasetyo Angga Permana",
            instagram: "https://instagram.com/prstyy0",
            instagramLabel: "@prstyy0",
            tiktok: "https://tiktok.com/@prassxx",
            tiktokLabel: "@prassxx"
        }
    },

    stats: [
        { value: 10, suffix: "+", label: "Proyek Selesai" },
        { value: 12, suffix: "", label: "Sertifikat & Award" },
        { value: 3.63, decimals: 2, suffix: "", label: "IPK / GPA" },
        { value: 4, suffix: "", label: "Pengalaman Kerja & Magang" }
    ],

    education: [
        {
            school: "Universitas Jenderal Soedirman",
            degree: "S1 Informatika",
            highlight: "IPK 3.63 / 4.00",
            place: "Purwokerto",
            period: "Agu 2023 – Sekarang",
            current: true
        },
        {
            school: "SMK Ma'arif NU 1 Ajibarang",
            degree: "Rekayasa Perangkat Lunak (RPL)",
            highlight: "Nilai 92.87",
            place: "Ajibarang",
            period: "Jul 2020 – Apr 2023",
            current: false
        }
    ],

    internships: [
        {
            icon: "bi-pc-display",
            title: "IT Support Intern",
            company: "Polresta Banyumas",
            period: "Juli 2025 – Agustus 2025",
            type: "Magang",
            points: [
                "Merancang prototype website Bag SDM Polresta Banyumas.",
                "Membuat desain UI untuk berbagai kebutuhan sistem internal.",
                "Mengimplementasikan pemanfaatan AI pada alur lingkungan kerja.",
                "Menjadi pemateri pada Program Polri Belajar."
            ]
        },
        {
            icon: "bi-camera",
            title: "Photographer & Documentation",
            company: "Workshop Data Gathering — Unsoed & UGM",
            period: "Juli 2024",
            type: "Event",
            points: [
                "Mengelola dokumentasi kegiatan, menghasilkan foto dan video untuk kebutuhan laporan serta publikasi.",
                "Memastikan arsip dokumentasi tertata rapi dan dapat diakses peserta setelah acara selesai."
            ]
        },
        {
            icon: "bi-camera-video",
            title: "Photographer & Live Stream Crew",
            company: "Seniko — Universitas Jenderal Soedirman",
            period: "Juni 2024",
            type: "Event",
            points: [
                "Mengelola dokumentasi foto dan video selama rangkaian acara berlangsung.",
                "Memastikan kamera pada live streaming bekerja sebagaimana mestinya.",
                "Membuat desain bumper video untuk kebutuhan siaran acara."
            ]
        },
        {
            icon: "bi-code-slash",
            title: "UI/UX Designer & Front-End Developer",
            company: "PT Cazh Teknologi Inovasi",
            period: "Januari 2022 – Juni 2022",
            type: "PKL / Magang",
            points: [
                "Mendesain tampilan antarmuka website dan prototype aplikasi mobile.",
                "Mengembangkan tampilan Front-End website agar responsif dan rapi.",
                "Mendukung pelayanan dan kebutuhan teknis pengguna."
            ]
        }
    ],

    organizations: [
        {
            icon: "bi-people-fill",
            title: "HMIF Universitas Jenderal Soedirman",
            position: "Staff Media Komunikasi & Informasi",
            period: "2024 – 2025"
        },
        {
            icon: "bi-camera-reels-fill",
            title: "I-Talks HMIF",
            position: "Video Director",
            period: "2024"
        }
    ],

    committees: [
        {
            icon: "bi-shield-check",
            title: "Makrab Informatika",
            position: "Komisi Kedisiplinan",
            period: "2025"
        },
        {
            icon: "bi-trophy-fill",
            title: "Informatics Championship",
            position: "Koordinator Publikasi, Desain & Dokumentasi",
            period: "2024"
        },
        {
            icon: "bi-heart-pulse-fill",
            title: "Soedirman Student Summit",
            position: "Divisi Medis",
            period: "2024"
        },
        {
            icon: "bi-calendar-event-fill",
            title: "Makrab Informatika",
            position: "Divisi Acara",
            period: "2024"
        },
        {
            icon: "bi-people-fill",
            title: "Relasi Mahasiswa Informatika",
            position: "Koordinator Publikasi, Desain & Dokumentasi",
            period: "2024"
        },
        {
            icon: "bi-megaphone-fill",
            title: "Pengabdian Masyarakat",
            position: "Divisi Publikasi, Desain & Dokumentasi",
            period: "2024"
        },
        {
            icon: "bi-trophy-fill",
            title: "Informatics Championship",
            position: "Divisi Publikasi, Desain & Dokumentasi",
            period: "2023"
        }
    ],

    projects: [
        {
            id: "wisata-jateng",
            name: "Sistem Pengelolaan Wisata",
            category: "Web Development",
            year: "2025",
            status: "Completed",
            featured: true,
            image: "assets/img/projects/wisata.png",
            tech: ["Laravel 12", "Livewire", "MySQL"],
            desc: "Platform pengelolaan wisata Jawa Tengah dengan pemisahan role Admin dan User secara interaktif. Dibangun menggunakan Laravel 12, Livewire, dan MySQL.",
            links: [
                { label: "Video Demo", url: "https://youtu.be/UdoM0YIucvQ?si=Zd7ZjB8dq_JMqtuu", icon: "bi-youtube", primary: true }
            ]
        },
        {
            id: "bag-sdm-polresta",
            name: "Website BAG SDM Polresta Banyumas",
            category: "Web Development",
            year: "2025",
            status: "Completed",
            featured: true,
            image: "assets/img/projects/sdm.png",
            tech: ["Laravel 12", "Bootstrap", "MySQL"],
            desc: "Website company profile dan pusat informasi rekrutmen POLRI berbasis Laravel 12 yang ditujukan bagi siswa SMA/SMK di Kabupaten Banyumas.",
            links: [
                { label: "GitHub Repo", url: "https://github.com/prasetyoangga07/web-profile-sdm", icon: "bi-github", primary: true }
            ]
        },
        {
            id: "sirgp-slamet",
            name: "SIRGP — Registrasi Gunung Slamet",
            category: "UI/UX Design",
            year: "2025",
            status: "Completed",
            featured: true,
            image: "assets/img/projects/gunung.png",
            tech: ["Figma", "Prototype", "UI/UX"],
            desc: "Perancangan UI/UX serta prototype interaktif sistem registrasi pendakian Gunung Slamet sebagai proyek mata kuliah Rekayasa Perangkat Lunak.",
            links: [
                { label: "Prototype", url: "https://www.figma.com/proto/n7YAR0sP5ygpO7Q4Lacxsu/RPL?node-id=3-347&t=O7iEK8WDGlwDpUPZ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A194&show-proto-sidebar=1", icon: "bi-play-circle", primary: true },
                { label: "Figma File", url: "https://www.figma.com/design/n7YAR0sP5ygpO7Q4Lacxsu/RPL?node-id=0-1&t=RGB2C9rFl5XKgADW-1", icon: "bi-vector-pen", primary: false }
            ]
        },
        {
            id: "iflex",
            name: "I-FLEX — Sewa iPhone",
            category: "UI/UX Design",
            year: "2025",
            status: "Completed",
            featured: false,
            image: "assets/img/projects/iflex.png",
            tech: ["Figma", "Prototype", "Dashboard UI"],
            desc: "Prototype aplikasi penyewaan iPhone lengkap dengan alur katalog, pemesanan, dan dashboard sebagai proyek akhir mata kuliah Interaksi Manusia dan Komputer.",
            links: [
                { label: "Prototype", url: "https://www.figma.com/proto/Oylv7BP7PJ0R2jqUiobkU0/iFlexs?node-id=10-439&t=QnHmlGE7AAruYiYh-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A349&show-proto-sidebar=1", icon: "bi-play-circle", primary: true },
                { label: "Figma File", url: "https://www.figma.com/design/Oylv7BP7PJ0R2jqUiobkU0/iFlexs?node-id=10-439&t=5h5DceIYPzAhygF5-1", icon: "bi-vector-pen", primary: false }
            ]
        },
        {
            id: "sispak-nyamuk",
            name: "Sistem Pakar Gigitan Nyamuk",
            category: "UI/UX Design",
            year: "2025",
            status: "Completed",
            featured: false,
            image: "assets/img/projects/sispak.png",
            tech: ["Figma", "Expert System", "Prototype"],
            desc: "Perancangan antarmuka sistem pakar untuk membantu pengguna melakukan diagnosa awal penyakit akibat gigitan nyamuk berdasarkan gejala.",
            links: [
                { label: "Prototype", url: "https://www.figma.com/proto/skercwbA5RHhw1Mu7n1a32/assets-sispak?node-id=148-4285&t=6zjugfnxbECKPSPY-1&scaling=contain&content-scaling=fixed&page-id=148%3A1380", icon: "bi-play-circle", primary: true }
            ]
        },
        {
            id: "saving-money",
            name: "Saving Money App",
            category: "Mobile Development",
            year: "2025",
            status: "Completed",
            featured: false,
            image: "assets/img/projects/saving.jpeg",
            tech: ["Ionic React", "Supabase", "Mobile UI"],
            desc: "Aplikasi mobile pengelolaan tabungan pribadi secara kolaboratif dalam tim dengan fokus pada tampilan antarmuka yang intuitif dan integrasi Supabase.",
            links: [
                { label: "Dokumentasi & File", url: "https://drive.google.com/drive/folders/1Igwc-VIlnnUfrlVMCWBfl6p-Vzk_6YsJ?usp=sharing", icon: "bi-folder2-open", primary: true }
            ]
        },
        {
            id: "schedulix",
            name: "Schedulix",
            category: "Mobile Development",
            year: "2025",
            status: "Completed",
            featured: false,
            image: "assets/img/projects/jadwal.jpg",
            tech: ["Kotlin", "Android", "Team Project"],
            desc: "Aplikasi mobile pengelolaan jadwal kuliah dan catatan kegiatan harian yang dirancang khusus untuk membantu produktivitas mahasiswa.",
            links: [
                { label: "GitHub Repo", url: "https://github.com/mufthiealie220/myjadwal", icon: "bi-github", primary: true },
                { label: "Demo / APK", url: "https://drive.google.com/drive/folders/1vB9XODDgAOx6U-OtVBMWcj4fn28gAmj9?usp=sharing", icon: "bi-box-arrow-up-right", primary: false }
            ]
        },
        {
            id: "voting-kelas",
            name: "Voting Ketua Kelas",
            category: "Web Development",
            year: "2024",
            status: "Completed",
            featured: false,
            image: "assets/img/projects/voting.png",
            tech: ["CodeIgniter 3", "PHP", "MySQL"],
            desc: "Aplikasi e-voting pemilihan ketua kelas berbasis CodeIgniter 3 yang menerapkan CRUD, autentikasi pemilih, dan statistik hasil suara secara langsung.",
            links: [
                { label: "Video Demo", url: "https://youtu.be/dkkWwriM_Rk?si=P_52glj-7zfwz0Qi", icon: "bi-youtube", primary: true },
                { label: "GitHub Repo", url: "https://github.com/prasetyoangga07/UTS_Pemweb2", icon: "bi-github", primary: false }
            ]
        },
        {
            id: "fashion-info",
            name: "Fashion Information Website",
            category: "Web Development",
            year: "2023",
            status: "Completed",
            featured: false,
            image: "assets/img/projects/webdes.png",
            tech: ["HTML", "CSS", "JavaScript"],
            desc: "Website katalog dan artikel seputar fashion brand lokal Indonesia yang dibangun menggunakan HTML, CSS, dan JavaScript murni.",
            links: [
                { label: "Video Demo", url: "https://youtu.be/aY_ZsERJmlk?si=Wjg-MOeRc34YFDDR", icon: "bi-youtube", primary: true },
                { label: "GitHub Repo", url: "https://github.com/prasetyoangga07/fashion-artikel", icon: "bi-github", primary: false }
            ]
        },
        {
            id: "kostin",
            name: "Kost.In",
            category: "UI/UX Design",
            year: "2022",
            status: "Completed",
            featured: false,
            image: "assets/img/projects/kostin.png",
            tech: ["Figma", "Mobile UI", "Prototype"],
            desc: "Prototype aplikasi pencarian kost yang dirancang selama Praktik Kerja Lapangan (PKL) di PT Cazh Teknologi Inovasi.",
            links: [
                { label: "Prototype", url: "https://www.figma.com/proto/gUMmPGgXlve8xWGGvQbt5F/kost.in?node-id=1-2&t=tqfyxdxHhYKgfHvI-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1", icon: "bi-play-circle", primary: true },
                { label: "Figma File", url: "https://www.figma.com/design/gUMmPGgXlve8xWGGvQbt5F/kost.in?node-id=0-1&t=pF4YAgS4whplRGYa-1", icon: "bi-vector-pen", primary: false }
            ]
        }
    ],

    skills: [
        {
            group: "Programming",
            icon: "bi-terminal",
            desc: "Bahasa pemrograman inti yang digunakan untuk web, mobile, dan algoritma.",
            items: ["PHP", "JavaScript", "Python", "C++", "C", "Dart"]
        },
        {
            group: "Framework & Tools",
            icon: "bi-layers",
            desc: "Framework modern untuk membangun antarmuka responsif dan sistem backend.",
            items: ["Laravel", "CodeIgniter", "AdonisJS", "Tailwind CSS", "Bootstrap", "Flutter"]
        },
        {
            group: "Database & VCS",
            icon: "bi-database",
            desc: "Manajemen basis data relasional dan kolaborasi kode versi tim.",
            items: ["MySQL", "Git", "GitHub"]
        },
        {
            group: "Design & Multimedia",
            icon: "bi-palette2",
            desc: "Perancangan UI/UX, prototyping, fotografi, dan produksi video kreatif.",
            items: ["Figma", "Canva", "Adobe Premiere Pro", "Adobe Lightroom", "CapCut"]
        }
    ],

    awards: [
        {
            title: "Sertifikasi BNSP",
            desc: "KKNI Level II Rekayasa Perangkat Lunak.",
            year: "2023",
            tag: "Sertifikasi",
            image: "assets/img/certificate/bnsp.jpeg"
        },
        {
            title: "Harapan 2 Video Reels",
            desc: "Lomba Video Reels Bhayangkara Polresta Banyumas.",
            year: "2025",
            tag: "Penghargaan",
            image: "assets/img/certificate/bhayangkara.png"
        },
        {
            title: "Komisi Kedisiplinan",
            desc: "Makrab Informatika 2025.",
            year: "2025",
            tag: "Kepanitiaan",
            image: "assets/img/certificate/komdis.png"
        },
        {
            title: "Staff Medkominfo",
            desc: "HMIF Universitas Jenderal Soedirman 2024.",
            year: "2024",
            tag: "Organisasi",
            image: "assets/img/certificate/hmif.png"
        },
        {
            title: "Koordinator PDD",
            desc: "Informatics Championship 2024.",
            year: "2024",
            tag: "Kepanitiaan",
            image: "assets/img/certificate/koor.png"
        },
        {
            title: "Divisi Medis",
            desc: "Soedirman Student Summit 2024.",
            year: "2024",
            tag: "Kepanitiaan",
            image: "assets/img/certificate/medis.png"
        },
        {
            title: "Divisi Acara",
            desc: "Makrab Informatika 2024.",
            year: "2024",
            tag: "Kepanitiaan",
            image: "assets/img/certificate/acara.jpg"
        },
        {
            title: "Divisi PDD",
            desc: "Pengabdian Masyarakat 2024.",
            year: "2024",
            tag: "Kepanitiaan",
            image: "assets/img/certificate/pengmas.png"
        },
        {
            title: "Peserta Hardiknas",
            desc: "Webinar Kolaborasi Dosen Nusantara 2024.",
            year: "2024",
            tag: "Sertifikasi",
            image: "assets/img/certificate/webinar.jpg"
        },
        {
            title: "Peserta Training Center",
            desc: "Training Center HMIF 2023.",
            year: "2023",
            tag: "Sertifikasi",
            image: "assets/img/certificate/tc.jpg"
        },
        {
            title: "Divisi PDD",
            desc: "Informatics Championship 2023.",
            year: "2023",
            tag: "Kepanitiaan",
            image: "assets/img/certificate/pdd.png"
        },
        {
            title: "Praktik Kerja Industri",
            desc: "PT Cazh Teknologi Inovasi.",
            year: "2022",
            tag: "Magang",
            image: "assets/img/certificate/pkl.jpeg"
        }
    ]
};
