export type CategoryId = "all" | "linux" | "iot" | "network";
export type ShowcasePane = "projects" | "certs" | "stack";

export interface ProjectItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  category: Exclude<CategoryId, "all">;
  description: string;
  tags: string[];
  repoUrl: string;
  kicker: string;
  bullets: string[];
  challenge: string;
  solution: string;
  searchMeta: string;
}

export interface CertificateItem {
  id: string;
  issuer: string;
  title: string;
  image: string;
  imageAlt: string;
  category: Exclude<CategoryId, "all">;
  description: string;
  featured: boolean;
  searchMeta: string;
}

export interface TechStackItem {
  name: string;
  role: string;
  image: string;
}

export interface CommentItem {
  id: string;
  name: string;
  date: string;
  msg: string;
  pinned?: boolean;
}

export interface PipelineStage {
  step: string;
  title: string;
  badge: string;
  summary: string;
  detail: string;
}

export interface WorkflowStep {
  phase: string;
  title: string;
  desc: string;
  output: string;
}

export interface QuickCommandItem {
  id: string;
  title: string;
  command: string;
  note: string;
}

export const HERO_PHRASES: string[] = [
  "Network & Telecom Student",
  "Linux SysAdmin & Nginx Architect",
  "ESP32 + LM35 Telemetry Builder",
];

export const PILLARS = [
  {
    tag: "01 • ROUTING",
    title: "Network Topology",
    desc: "Subnetting, ACL, NAT, dan manajemen RouterOS serta simulasi Cisco Packet Tracer.",
    color: "#38bdf8",
  },
  {
    tag: "02 • LINUX OPS",
    title: "Reverse Proxy & TLS",
    desc: "Konfigurasi virtual host Nginx, sertifikat Local Root CA, dan layanan systemd.",
    color: "#a855f7",
  },
  {
    tag: "03 • EMBEDDED",
    title: "IoT Telemetry",
    desc: "Akuisisi sensor suhu LM35, pengondisian sinyal, dan endpoint API JSON.",
    color: "#10b981",
  },
  {
    tag: "04 • AUTOMATION",
    title: "Healthcheck Scripts",
    desc: "Skrip Bash ringan untuk memantau layanan, status HTTP, TLS, dan memori.",
    color: "#f59e0b",
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: "STAGE 01",
    title: "Client & Local DNS",
    badge: "portfolio.local / iot.local",
    summary: "Permintaan HTTPS dari browser diarahkan ke host lokal lab.",
    detail: "Menggunakan resolusi host lokal dan sertifikat yang ditandatangani Local Root CA agar koneksi HTTPS berjalan tanpa peringatan tidak aman.",
  },
  {
    step: "STAGE 02",
    title: "Nginx Reverse Proxy",
    badge: "TLS Termination • Proxy",
    summary: "Menangani koneksi HTTPS, header proxy, dan perutean jalur layanan.",
    detail: "Memisahkan trafik antarmuka statis dan endpoint API/telemetri dengan konfigurasi virtual host yang terstruktur.",
  },
  {
    step: "STAGE 03",
    title: "Systemd & API Service",
    badge: "Auto-Restart • JSON API",
    summary: "Layanan latar belakang berjalan stabil dengan pemulihan otomatis.",
    detail: "Unit systemd menjaga proses tetap aktif, memudahkan pemantauan log lewat journalctl, serta menyajikan data telemetri JSON.",
  },
  {
    step: "STAGE 04",
    title: "Network & Sensor Nodes",
    badge: "RouterOS • ESP32 + LM35",
    summary: "Integrasi routing/NAT/ACL serta akuisisi sinyal suhu analog.",
    detail: "Menghubungkan simulasi/perangkat jaringan dengan node sensor LM35 yang melalui pengondisian sinyal op-amp dan low-pass filter.",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    phase: "STEP 01",
    title: "Topology & Signal Design",
    desc: "Merancang skema IP, segmentasi jaringan, atau rangkaian pengondisian sinyal sebelum menyentuh konfigurasi akhir.",
    output: "Diagram & Parameter Awal",
  },
  {
    phase: "STEP 02",
    title: "Config & Automation",
    desc: "Menerapkan konfigurasi RouterOS/Cisco, virtual host Nginx, unit systemd, atau skrip otomatisasi yang rapi.",
    output: "Konfigurasi Tersanitasi",
  },
  {
    phase: "STEP 03",
    title: "TLS & Access Hardening",
    desc: "Memasang sertifikat Local Root CA, membatasi akses dengan ACL/firewall, dan memastikan izin file aman.",
    output: "Akses Terkendali & Terenkripsi",
  },
  {
    phase: "STEP 04",
    title: "Healthcheck & Verification",
    desc: "Menguji status layanan, respons HTTP, masa berlaku TLS, serta lonjakan data sensor secara berkala.",
    output: "Log & Status Terverifikasi",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "linux",
    title: "Linux Server Automation",
    image: "assets/img/nginx_logo_icon_145035.png",
    imageAlt: "Linux Server Automation",
    category: "linux",
    description:
      "Multi-domain Nginx reverse proxy dengan Local Root CA tepercaya, systemd service, dan skrip Bash health-check.",
    tags: ["Nginx", "TLS/PKI", "Systemd", "Bash"],
    repoUrl: "https://github.com/varelmirzandi/linux-server-automation",
    kicker: "PROJECT DETAILS • LINUX LAB",
    bullets: [
      "Virtual host HTTPS berbasis Local Root CA yang dipercaya sistem.",
      "Layanan systemd dengan auto-restart dan pengecekan status berkala.",
      "Skrip Bash health-check untuk layanan, HTTP, dan sertifikat TLS.",
    ],
    challenge: "Mengelola banyak layanan lokal agar tetap mudah dipantau dan memakai HTTPS tepercaya.",
    solution: "Memusatkan routing di Nginx reverse proxy, mengotomatisasi restart lewat systemd, dan membuat skrip Bash healthcheck.",
    searchMeta: "linux server automation nginx tls pki systemd bash reverse proxy",
  },
  {
    id: "iot",
    title: "ESP32 + LM35 Telemetry",
    image: "assets/img/espressif-svgrepo-com.png",
    imageAlt: "ESP32 + LM35 Telemetry",
    category: "iot",
    description:
      "Sistem pemantauan suhu dengan pengondisian sinyal hardware, API JSON Python, dan grafik real-time.",
    tags: ["ESP32", "LM35", "Python API", "Telemetry"],
    repoUrl: "https://github.com/varelmirzandi/esp32-temp-monitoring",
    kicker: "PROJECT DETAILS • IOT TELEMETRY",
    bullets: [
      "Pengondisian sinyal analog LM35 dengan op-amp & low-pass filter.",
      "Endpoint telemetri JSON dan simulasi lonjakan data sensor.",
      "Pemantauan suhu serta ambang batas secara real-time.",
    ],
    challenge: "Sinyal analog sensor rawan noise dan lonjakan pembacaan yang bisa memicu alarm palsu.",
    solution: "Menggunakan op-amp + low-pass filter di sisi hardware serta validasi ambang batas pada endpoint telemetri.",
    searchMeta: "esp32 lm35 telemetry suhu op-amp low-pass filter python api grafik",
  },
  {
    id: "net",
    title: "Network Infrastructure Labs",
    image: "assets/img/Cisco-Logo-2006-presente-650x366-removebg-preview.png",
    imageAlt: "Network Infrastructure Labs",
    category: "network",
    description:
      "Konfigurasi RouterOS (RB951Ui-2nD) tersanitasi, simulasi topologi PNETlab, dan praktikum Cisco meliputi routing, ACL, serta NAT.",
    tags: ["RouterOS", "Cisco", "PNETlab", "ACL & NAT", "MTCNA"],
    repoUrl: "https://github.com/varelmirzandi/network-infrastructure-labs",
    kicker: "PROJECT DETAILS • NETWORK LABS",
    bullets: [
      "Ekspor konfigurasi MikroTik RouterOS yang sudah disanitasi beserta checklist troubleshooting.",
      "Skenario routing, Access Control List (ACL), NAT, serta simulasi topologi virtual di PNETlab.",
      "Dokumentasi lab terstruktur untuk jaringan, switching, dan dasar keamanan jaringan.",
    ],
    challenge: "Menyimpan hasil lab jaringan agar aman dibagikan tanpa membocorkan kredensial atau IP privat sensitif.",
    solution: "Menyusun skrip/catatan sanitasi konfigurasi RouterOS dan mengelompokkan skenario routing, ACL, NAT, serta simulasi topologi.",
    searchMeta: "network infrastructure labs mikrotik routeros cisco packet tracer pnetlab cyber security acl nat routing",
  },
  {
    id: "sec-oop-lab",
    title: "Security Hardening & OOP / Dart Practice",
    image: "assets/img/ubuntu-logo-svgrepo-com.png",
    imageAlt: "Security Hardening & OOP / Dart Practice",
    category: "linux",
    description:
      "Latihan pengamanan dasar server/jaringan, sanitasi konfigurasi sebelum publikasi, serta penerapan prinsip OOP dan pemrograman Dart dasar.",
    tags: ["Cyber Security", "Hardening", "OOP", "Dart"],
    repoUrl: "https://github.com/varelmirzandi/linux-server-automation",
    kicker: "PROJECT DETAILS • SECURITY & PROGRAMMING",
    bullets: [
      "Menerapkan prinsip dasar keamanan layanan dan kebersihan konfigurasi sebelum diunggah ke GitHub.",
      "Menyusun struktur kode modular berbasis OOP dan latihan dasar bahasa Dart.",
      "Menghubungkan praktik keamanan sistem dengan alur kerja otomasi Linux.",
    ],
    challenge: "Menjaga repositori dan konfigurasi lab tetap aman serta rapi saat membagikan hasil belajar dan latihan kode.",
    solution: "Memisahkan data sensitif dari berkas publik, menerapkan praktik hardening dasar, dan menstrukturkan kode secara modular.",
    searchMeta: "cyber security hardening oop dart pemrograman keamanan jaringan linux",
  },
  {
    id: "bash-sync-automation",
    title: "Bash Healthcheck & Static Web Sync",
    image: "assets/img/ubuntu-logo-svgrepo-com.png",
    imageAlt: "Bash Healthcheck and Static Web Sync",
    category: "linux",
    description:
      "Skrip Bash untuk pengecekan layanan systemd, metrik sistem, serta validasi Nginx, sinkronisasi rsync --delete, dan reload otomatis.",
    tags: ["Bash", "Nginx", "Rsync", "Systemd"],
    repoUrl: "https://github.com/varelmirzandi/linux-server-automation",
    kicker: "CODING & AUTOMATION • BASH SCRIPTS",
    bullets: [
      "Validasi konfigurasi nginx -t sebelum sinkronisasi dan reload layanan.",
      "Sinkronisasi direktori build statis dengan rsync --delete ke web root.",
      "Pengecekan status layanan, endpoint HTTP/HTTPS, sertifikat TLS, dan memori.",
    ],
    challenge: "Menghindari kesalahan konfigurasi atau file usang saat memperbarui aset web dan memantau status server.",
    solution: "Menyusun skrip Bash modular dengan strict mode (set -euo pipefail) serta pemeriksaan pra-reload dan kesehatan sistem.",
    searchMeta: "bash scripts healthcheck service check sync static web nginx rsync linux",
  },
  {
    id: "ansible-docker-lab",
    title: "Ansible Playbooks & Docker Compose Lab",
    image: "assets/img/ubuntu-logo-svgrepo-com.png",
    imageAlt: "Ansible Playbooks and Docker Compose Lab",
    category: "linux",
    description:
      "Otomasi penyediaan paket dasar Linux, aturan firewall SSH/UFW via Ansible, serta definisi layanan kontainer dengan Docker Compose.",
    tags: ["Ansible", "Docker", "UFW", "Linux"],
    repoUrl: "https://github.com/varelmirzandi/linux-server-automation",
    kicker: "CODING & AUTOMATION • INFRASTRUCTURE AS CODE",
    bullets: [
      "Playbook site.yml untuk pembaruan cache paket dan utilitas diagnostik dasar.",
      "Playbook hardening-basic.yml untuk instalasi UFW dan aturan izin port SSH.",
      "Contoh compose.example.yml untuk menjalankan layanan kontainer terisolasi.",
    ],
    challenge: "Menjaga konsistensi konfigurasi dasar dan layanan kontainer di lingkungan lab Linux secara berulang.",
    solution: "Mendefinisikan baseline konfigurasi dalam file YAML terstruktur yang dapat diuji lewat mode check/dry-run.",
    searchMeta: "ansible playbook hardening ufw docker compose automation linux",
  },
  {
    id: "esp32-hotspot-grid",
    title: "ESP32 Multi-Node Grid & Telemetry API",
    image: "assets/img/esp32-removebg-preview.png",
    imageAlt: "ESP32 Multi-Node Grid and Telemetry API",
    category: "iot",
    description:
      "Firmware ESP32, API telemetri Python, dan dashboard pemetaan grid 7 cm untuk pemantauan suhu LM35 serta estimasi titik panas.",
    tags: ["C/C++ ESP32", "Python", "Firebase", "HTML/JS"],
    repoUrl: "https://github.com/varelmirzandi/esp32-temp-monitoring",
    kicker: "CODING & TELEMETRY • EMBEDDED & PYTHON",
    bullets: [
      "Pembacaan ADC LM35 dengan averaging, kompensasi gain, dan penyaringan lonjakan.",
      "Sinkronisasi data ke Firebase Realtime Database serta pemetaan grid segitiga 7 cm.",
      "Backend Python dengan endpoint /api/telemetry dan simulasi lonjakan /api/spike.",
    ],
    challenge: "Menjaga kestabilan pembacaan sensor analog serta memvisualisasikan status node dan titik panas secara real-time.",
    solution: "Menggabungkan filtering/kalibrasi di firmware dan backend Python dengan dashboard grafik serta peta grid cm.",
    searchMeta: "esp32 lm35 firebase python api telemetry dashboard grid hotspot",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "apjii-prakerin",
    issuer: "Sertifikasi Utama & Industri",
    title: "Praktik Kerja Industri — APJII Wilayah Jawa Timur",
    image: "assets/certs/apjii-prakerin.png",
    imageAlt: "Sertifikat Praktik Kerja Industri APJII Jawa Timur Varel Bambang Mirzandi",
    category: "network",
    description: "Sertifikat Praktik Kerja Industri di Asosiasi Penyelenggara Jasa Internet Indonesia (APJII) Pengurus Wilayah Jawa Timur (1 Juli – 31 Desember 2024).",
    featured: true,
    searchMeta: "apjii asosiasi penyelenggara jasa internet indonesia jawa timur praktik kerja industri prakerin isp",
  },
  {
    id: "mtcna-official",
    issuer: "Sertifikasi Utama & Industri",
    title: "MikroTik Certified Network Associate (MTCNA)",
    image: "assets/certs/mtcna-official.png",
    imageAlt: "Sertifikat Resmi MTCNA Varel Bambang Mirzandi",
    category: "network",
    description: "Sertifikasi internasional resmi MikroTik mencakup manajemen RouterOS, routing statis, firewall filter/NAT, QoS, dan tunneling.",
    featured: true,
    searchMeta: "mtcna mikrotik certified network associate resmi routeros routing firewall nat",
  },
  {
    id: "idn-mikrotik",
    issuer: "ID-Networkers",
    title: "Mikrotik Dasar — ID-Networkers",
    image: "assets/certs/idn-mikrotik-dasar.png",
    imageAlt: "Sertifikat Mikrotik Dasar ID-Networkers (LIDN-1087625184)",
    category: "network",
    description: "ID: LIDN-1087625184 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan kursus Mikrotik Dasar (ID-Networkers).",
    featured: true,
    searchMeta: "mikrotik dasar id-networkers routeros firewall dhcp lidn-1087625184",
  },
  {
    id: "idn-linux",
    issuer: "ID-Networkers",
    title: "Belajar Linux dari Nol — ID-Networkers",
    image: "assets/certs/idn-linux-dasar.png",
    imageAlt: "Sertifikat Belajar Linux dari Nol ID-Networkers (LIDN-3688169896)",
    category: "linux",
    description: "ID: LIDN-3688169896 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan kursus Belajar Linux dari Nol (ID-Networkers).",
    featured: false,
    searchMeta: "belajar linux dari nol id-networkers sysadmin terminal permission server lidn-3688169896",
  },
  {
    id: "idn-jaringan",
    issuer: "ID-Networkers",
    title: "Jaringan Dasar — ID-Networkers",
    image: "assets/certs/idn-jaringan-dasar.png",
    imageAlt: "Sertifikat Jaringan Dasar ID-Networkers (LIDN-9382531662)",
    category: "network",
    description: "ID: LIDN-9382531662 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan kursus Jaringan Dasar (ID-Networkers).",
    featured: false,
    searchMeta: "jaringan dasar jaringan komputer id-networkers subnetting osi tcp ip routing lidn-9382531662",
  },
  {
    id: "idn-cisco-dasar",
    issuer: "ID-Networkers",
    title: "Cisco Dasar — ID-Networkers",
    image: "assets/certs/idn-cisco-dasar.png",
    imageAlt: "Sertifikat Cisco Dasar ID-Networkers (LIDN-1306137183)",
    category: "network",
    description: "ID: LIDN-1306137183 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan kursus Cisco Dasar (ID-Networkers).",
    featured: false,
    searchMeta: "cisco dasar id-networkers ios switching routing jaringan lidn-1306137183",
  },
  {
    id: "idn-pnetlab",
    issuer: "ID-Networkers",
    title: "Simulasi Jaringan dengan PNETlab — ID-Networkers",
    image: "assets/certs/idn-pnetlab.png",
    imageAlt: "Sertifikat Simulasi Jaringan dengan PNETlab ID-Networkers (LIDN-9573098953)",
    category: "network",
    description: "ID: LIDN-9573098953 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan kursus Simulasi Jaringan dengan PNETlab (ID-Networkers).",
    featured: false,
    searchMeta: "simulasi jaringan dengan pnetlab id-networkers lab topologi virtual lidn-9573098953",
  },
  {
    id: "idn-cyber-security",
    issuer: "ID-Networkers",
    title: "Belajar Cyber Security dari Nol — ID-Networkers",
    image: "assets/certs/idn-cyber-security.png",
    imageAlt: "Sertifikat Belajar Cyber Security dari Nol ID-Networkers (LIDN-8382469268)",
    category: "network",
    description: "ID: LIDN-8382469268 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan kursus Belajar Cyber Security dari Nol (ID-Networkers).",
    featured: false,
    searchMeta: "belajar cyber security dari nol id-networkers keamanan jaringan lidn-8382469268",
  },
  {
    id: "idn-course-oop",
    issuer: "ID-Networkers",
    title: "Course OOP — ID-Networkers",
    image: "assets/certs/idn-course-oop.png",
    imageAlt: "Sertifikat Course OOP ID-Networkers (LIDN-1261081369)",
    category: "linux",
    description: "ID: LIDN-1261081369 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan Course OOP (ID-Networkers).",
    featured: false,
    searchMeta: "course oop object oriented programming id-networkers pemrograman lidn-1261081369",
  },
  {
    id: "idn-pemrograman-dart-dasar",
    issuer: "ID-Networkers",
    title: "Pemrograman Dart Dasar — ID-Networkers",
    image: "assets/certs/idn-pemrograman-dart-dasar.png",
    imageAlt: "Sertifikat Pemrograman Dart Dasar ID-Networkers (LIDN-3301589732)",
    category: "linux",
    description: "ID: LIDN-3301589732 • Terbit 2 Des 2026 (learn.idn.id) — Kelulusan kursus Pemrograman Dart Dasar (ID-Networkers).",
    featured: false,
    searchMeta: "pemrograman dart dasar id-networkers dart programming lidn-3301589732",
  },
  {
    id: "cert-1",
    issuer: "Btech Academy",
    title: "Linux System Administration — Btech Academy",
    image: "assets/certs/certificate-1.png",
    imageAlt: "Sertifikat Linux System Administration Varel Bambang Mirzandi",
    category: "linux",
    description: "Sertifikat penyelesaian modul Linux System Administration mencakup administrasi sistem, layanan, dan manajemen server Linux.",
    featured: false,
    searchMeta: "linux system administration btech academy sysadmin server",
  },
  {
    id: "cert-2",
    issuer: "Btech Academy",
    title: "Docker Fundamental — Btech Academy",
    image: "assets/certs/certificate-2.png",
    imageAlt: "Sertifikat Docker Fundamental Varel Bambang Mirzandi",
    category: "linux",
    description: "Sertifikat penyelesaian modul Docker Fundamental meliputi kontainerisasi aplikasi, image, volume, dan jaringan container.",
    featured: false,
    searchMeta: "docker fundamental btech academy container image",
  },
  {
    id: "cert-2024",
    issuer: "Btech Academy",
    title: "Automation with Ansible — Btech Academy",
    image: "assets/certs/cert-20241028.png",
    imageAlt: "Sertifikat Automation with Ansible Varel Bambang Mirzandi",
    category: "linux",
    description: "Sertifikat penyelesaian modul Automation with Ansible untuk otomatisasi konfigurasi dan manajemen infrastruktur.",
    featured: false,
    searchMeta: "automation with ansible btech academy playbook otomatisasi infrastruktur",
  },
  {
    id: "ukk-depan",
    issuer: "Uji Kompetensi Keahlian (UKK)",
    title: "Uji Kompetensi Keahlian (UKK) — Sertifikat",
    image: "assets/certs/ukk-depan.png",
    imageAlt: "Sertifikat UKK Halaman Depan",
    category: "network",
    description: "Sertifikat kelulusan Uji Kompetensi Keahlian (UKK) bidang teknik jaringan dan administrasi infrastruktur.",
    featured: false,
    searchMeta: "ukk uji kompetensi keahlian jaringan",
  },
  {
    id: "ukk-belakang",
    issuer: "Uji Kompetensi Keahlian (UKK)",
    title: "Uji Kompetensi Keahlian (UKK) — Daftar Unit",
    image: "assets/certs/ukk-belakang.png",
    imageAlt: "Sertifikat UKK Halaman Belakang",
    category: "network",
    description: "Rincian unit kompetensi teknis yang diujikan dan dinyatakan kompeten pada Uji Kompetensi Keahlian.",
    featured: false,
    searchMeta: "ukk unit kompetensi keahlian jaringan",
  },
];

export const TECH_STACK: TechStackItem[] = [
  { name: "MikroTik", role: "Routing & Firewall", image: "assets/img/mikrotik-removebg-preview.png" },
  { name: "Cisco", role: "Switching & ACL", image: "assets/img/Cisco-Logo-2006-presente-650x366-removebg-preview.png" },
  { name: "Ubuntu", role: "Linux Server", image: "assets/img/ubuntu-logo-svgrepo-com.png" },
  { name: "Nginx", role: "Reverse Proxy", image: "assets/img/nginx_logo_icon_145035.png" },
  { name: "ESP32", role: "IoT Telemetry", image: "assets/img/espressif-svgrepo-com.png" },
  { name: "Python", role: "API & Scripting", image: "assets/img/logo-python-svgrepo-com.png" },
];

export const QUICK_COMMANDS: QuickCommandItem[] = [
  {
    id: "cmd-health",
    title: "Lab Healthcheck Script",
    command: "./scripts/lab-healthcheck.sh",
    note: "Cek status service, HTTP, sertifikat TLS, dan memori.",
  },
  {
    id: "cmd-nginx",
    title: "Nginx Syntax & Reload",
    command: "sudo nginx -t && sudo systemctl reload nginx",
    note: "Validasi konfigurasi virtual host sebelum diterapkan.",
  },
  {
    id: "cmd-journal",
    title: "Systemd Service Logs",
    command: "journalctl -u nginx.service -n 30 --no-pager",
    note: "Pantau log layanan secara ringkas saat troubleshooting.",
  },
];
