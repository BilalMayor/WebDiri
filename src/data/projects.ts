export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  screenshots: string[];
  features: string[];
  challenges: string[];
  result: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  category: "frontend" | "fullstack" | "clone" | "school";
  date: string;
  badge?: string;
}

export const projectsData: Project[] = [
  {
    id: "taskflow",
    title: "TaskFlow",
    shortDesc: "Aplikasi manajemen tugas Kanban-style dengan drag-and-drop yang mulus.",
    description:
      "TaskFlow adalah aplikasi manajemen tugas yang saya bangun untuk membantu produktivitas sehari-hari. Aplikasi ini fokus pada kecepatan dan kemudahan penggunaan.",
    problem:
      "Banyak aplikasi todo list yang terlalu kompleks atau terlalu sederhana tanpa fitur pengelompokan yang baik.",
    solution:
      "Membuat aplikasi dengan antarmuka Kanban-style yang mendukung drag-and-drop dan kustomisasi label.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    screenshots: ["/projects/taskflow-1.png", "/projects/taskflow-2.png"],
    features: ["Drag-and-drop", "Label kustom", "Deadline", "Dark mode"],
    challenges: [
      "Mengimplementasikan drag-and-drop yang mulus tanpa library berat",
      "State management untuk memastikan data tersimpan dengan benar saat berpindah kolom",
    ],
    result:
      "Aplikasi berfungsi dengan baik dan digunakan oleh beberapa teman sekelas untuk mengatur tugas sekolah.",
    demoUrl: "https://taskflow-demo.vercel.app",
    repoUrl: "https://github.com/rizky-aditya/taskflow",
    featured: true,
    category: "frontend",
    date: "Februari 2026",
    badge: "Featured",
  },
  {
    id: "perpus-app",
    title: "Sistem Informasi Perpustakaan",
    shortDesc:
      "Sistem pencatatan peminjaman dan pengembalian buku perpustakaan sekolah.",
    description:
      "Tugas akhir PKK kelas XI untuk digitalisasi perpustakaan sekolah yang sebelumnya masih menggunakan buku catatan fisik.",
    problem:
      "Sering terjadi kehilangan data peminjaman buku dan kesulitan dalam melacak buku yang terlambat dikembalikan.",
    solution:
      "Membangun dashboard admin untuk pustakawan mengelola data anggota, buku, dan transaksi peminjaman.",
    techStack: ["React", "Tailwind CSS", "Firebase"],
    screenshots: ["/projects/perpus-1.png"],
    features: [
      "CRUD Data Buku",
      "Pencatatan Transaksi",
      "Notifikasi Keterlambatan",
      "Dashboard Statistik",
    ],
    challenges: [
      "Mendesain skema database NoSQL yang efisien untuk relasi antara buku, anggota, dan transaksi.",
    ],
    result:
      "Sistem berhasil diujicobakan selama 1 minggu di perpustakaan sekolah dan mendapat respon positif.",
    repoUrl: "https://github.com/rizky-aditya/perpus-app",
    featured: true,
    category: "school",
    date: "Oktober 2025",
    badge: "Open Source",
  },
  {
    id: "weather-dashboard",
    title: "Weather Dashboard",
    shortDesc: "Aplikasi cuaca interaktif dengan integrasi API pihak ketiga.",
    description:
      "Project belajar untuk memahami cara kerja API eksternal dan manajemen state asinkron di React.",
    problem:
      "Membutuhkan aplikasi cuaca yang bisa menyimpan lokasi favorit dan menampilkan data dalam grafik.",
    solution:
      "Mengintegrasikan OpenWeatherMap API dan menggunakan library chart untuk visualisasi tren cuaca.",
    techStack: ["Next.js", "Tailwind CSS", "Recharts", "OpenWeatherMap API"],
    screenshots: ["/projects/weather-1.png"],
    features: [
      "Pencarian Kota",
      "Prakiraan 5 Hari",
      "Grafik Suhu",
      "Deteksi Lokasi Otomatis",
    ],
    challenges: [
      "Menangani rate limiting dari API gratis dan membuat skeleton loading yang menarik.",
    ],
    result:
      "Meningkatkan pemahaman mendalam tentang Fetch API, React Query, dan penanganan error handling.",
    demoUrl: "https://weather-dash-demo.vercel.app",
    repoUrl: "https://github.com/rizky-aditya/weather-dashboard",
    featured: true,
    category: "frontend",
    date: "Agustus 2025",
  },
];
