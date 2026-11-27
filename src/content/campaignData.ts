export type Language = 'id' | 'en';

export type ProkerCategory = 'all' | 'culture' | 'talent' | 'collaboration' | 'global';

export interface ProkerItem {
  id: string;
  number: string;
  category: Exclude<ProkerCategory, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  highlightsLabel: string;
  highlights: string[];
  formatLabel: string;
  formatValue: string;
  highlightAwardLabel?: string;
  highlightAward?: string;
  featured?: boolean;
}

export interface MissionItem {
  number: string;
  title: string;
  description: string;
}

export interface CampaignCopy {
  nav: {
    brand: string;
    profile: string;
    visionMission: string;
    programs: string;
    poster: string;
    aspirations: string;
    langLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    pledgeDone: string;
    pledgeUnit: string;
    inspectPoster: string;
    notepadTitle: string;
    candidatesHeading: string;
    caketosRole: string;
    caketosName: string;
    cawaketosRole: string;
    cawaketosName: string;
    pillars: Array<{
      value: string;
      label: string;
    }>;
  };
  visionMission: {
    sectionKicker: string;
    sectionTitle: string;
    visionLabel: string;
    visionText: string;
    missionLabel: string;
    missions: MissionItem[];
  };
  programs: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    filters: Array<{
      id: ProkerCategory;
      label: string;
    }>;
    viewDetails: string;
    closeDetails: string;
    items: ProkerItem[];
  };
  posterSection: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    zoomButton: string;
    checklistTitle: string;
    checklistItems: Array<{
      label: string;
      detail: string;
    }>;
  };
  aspirations: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    classLabel: string;
    classPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    validationError: string;
    successTitle: string;
    successBody: string;
    resetButton: string;
    recentTitle: string;
    emptyState: string;
  };
  footer: {
    tagline: string;
    voteCallout: string;
    copyright: string;
  };
  modal: {
    close: string;
    posterAlt: string;
  };
}

export const POSTER_IMAGE_PATH = '/assets/aistudio/EAA33B6A-B882-4A26-89C5-E8AC1754FF64_5bd313a6.png';

export const CAMPAIGN_CONTENT: Record<Language, CampaignCopy> = {
  id: {
    nav: {
      brand: 'Paslon 1',
      profile: 'Profil',
      visionMission: 'Visi & Misi',
      programs: 'Proker',
      poster: 'Poster',
      aspirations: 'Aspirasi',
      langLabel: 'Pilih bahasa',
    },
    hero: {
      kicker: 'Pemilihan Ketua & Wakil Ketua OSIS JH · Paslon Nomor Urut 01',
      title: 'Jesslyn Aprilia. T & Nicholas Matthew',
      subtitle:
        'Mewujudkan JH sebagai rumah kedua yang inklusif, nyaman, dan menyenangkan — tempat setiap siswa berani tampil, berkembang, dan berprestasi.',
      ctaPrimary: 'Jelajahi 4 Proker',
      ctaSecondary: 'Dukung Paslon 1',
      pledgeDone: 'Dukungan Tercatat',
      pledgeUnit: 'suara dukungan siswa',
      inspectPoster: 'Perbesar Poster Resmi',
      notepadTitle: 'Untitled - Notepad · Paslon 01',
      candidatesHeading: 'Pasangan Calon Resmi',
      caketosRole: 'Calon Ketua OSIS (Caketos)',
      caketosName: 'Jesslyn Aprilia. T',
      cawaketosRole: 'Calon Wakil Ketua OSIS (Cawaketos)',
      cawaketosName: 'Nicholas Matthew',
      pillars: [
        { value: '01', label: 'Nomor Urut Pemilihan' },
        { value: '4 Misi', label: 'Disiplin, Aspirasi, Bakat & Potensi' },
        { value: '4 Proker', label: 'StyleXplora hingga Trip to Bernabeu' },
        { value: 'ID / EN', label: 'Menu Dwibahasa Lengkap' },
      ],
    },
    visionMission: {
      sectionKicker: 'Arah & Komitmen Kepemimpinan',
      sectionTitle: 'Visi & Misi Paslon 1',
      visionLabel: 'Visi Utama',
      visionText:
        'Mewujudkan JH sebagai lingkungan yang inklusif, nyaman, dan menyenangkan bagi seluruh siswa tanpa membedakan latar belakang. Menjadikan JH sebagai rumah kedua serta OSIS sebagai teladan dan inspirasi bagi seluruh siswa untuk terus berkembang dan berprestasi.',
      missionLabel: 'Empat Pilar Misi',
      missions: [
        {
          number: '01',
          title: 'Disiplin & Tanggung Jawab',
          description: 'Menanamkan jiwa disiplin dan tanggung jawab dalam diri siswa.',
        },
        {
          number: '02',
          title: 'Wadah Aspirasi Transparan',
          description:
            'Menjadikan OSIS sebagai wadah yang aktif dan transparan untuk menampung serta menyalurkan aspirasi seluruh siswa kepada pihak sekolah.',
        },
        {
          number: '03',
          title: 'Kebebasan Memilih Lomba',
          description:
            'Memberi ruang dan kebebasan untuk siswa/i memilih lomba yang ingin mereka ikuti sesuai bakat dan minat mereka masing-masing.',
        },
        {
          number: '04',
          title: 'Keberanian & Potensi Siswa',
          description:
            'Mendukung setiap siswa agar berani tampil, percaya diri, mau berkembang, dan menunjukkan serta mengasah potensinya.',
        },
      ],
    },
    programs: {
      sectionKicker: 'Program Kerja Unggulan',
      sectionTitle: 'Empat Proker Nyata dari Poster Resmi',
      sectionSubtitle:
        'Setiap program dirancang untuk menyalurkan ekspresi, bakat, kolaborasi antarkelas, dan pengalaman global bagi seluruh siswa JH.',
      filters: [
        { id: 'all', label: 'Semua Proker' },
        { id: 'culture', label: 'Budaya & Gaya' },
        { id: 'talent', label: 'Minat & Bakat' },
        { id: 'collaboration', label: 'Kolaborasi Kelas' },
        { id: 'global', label: 'Program Global' },
      ],
      viewDetails: 'Lihat Detail Program',
      closeDetails: 'Tutup Detail',
      items: [
        {
          id: 'stylexplora',
          number: '01',
          category: 'culture',
          categoryLabel: 'Fashion & Culture Day',
          title: 'StyleXplora',
          subtitle: 'Fashion & Culture Day',
          summary:
            'Wadah ekspresi dan kreativitas siswa melalui dresscode bertema hari-hari besar, dilengkapi apresiasi The Xplora Spotlight bagi outfit terbaik, terunik, dan terkreatif.',
          highlightsLabel: 'Fokus Pelaksanaan',
          highlights: [
            'Dresscode tematik merayakan hari-hari besar sekolah dan budaya',
            'Ruang ekspresi gaya personal yang positif, sopan, dan kreatif',
            'Penilaian terbuka dan apresiasi untuk outfit terbaik, terunik, dan terkreatif',
          ],
          formatLabel: 'Jadwal & Format',
          formatValue: 'Perayaan Hari Besar · Partisipasi Seluruh Siswa',
          highlightAwardLabel: 'Apresiasi Khusus',
          highlightAward: 'The Xplora Spotlight',
          featured: true,
        },
        {
          id: 'inside-passion-verse',
          number: '02',
          category: 'talent',
          categoryLabel: 'Class Meeting Berbasis Bakat',
          title: 'Inside Passion Verse',
          subtitle: 'Class Meeting Berbasis Bakat',
          summary:
            'Program class meeting setiap akhir term yang mewadahi minat dan bakat siswa melalui empat kategori, yaitu Sport, Art, Esport, dan Literature Verse.',
          highlightsLabel: 'Empat Kategori Utama',
          highlights: [
            'Sport Verse — kompetisi olahraga dan sportivitas antarkelas',
            'Art Verse — ekspresi seni visual dan pertunjukan kreatif',
            'Esport Verse — turnamen strategi tim digital antarsiswa',
            'Literature Verse — ajang karya tulis, puisi, dan literasi',
          ],
          formatLabel: 'Jadwal & Format',
          formatValue: 'Setiap Akhir Term · 4 Track Kompetisi',
          highlightAwardLabel: 'Prinsip Misi #3',
          highlightAward: 'Bebas Memilih Lomba Sesuai Bakat',
          featured: true,
        },
        {
          id: 'scrap-n-share',
          number: '03',
          category: 'collaboration',
          categoryLabel: 'Kreativitas & Kolaborasi Kelas',
          title: "Scrap n' Share",
          subtitle: 'Kreativitas & Kolaborasi Kelas',
          summary:
            'Kompetisi antarkelas dalam membuat scrapbook bertema yang mengasah kreativitas dan kolaborasi, dengan hasil karya dipamerkan di lingkungan sekolah.',
          highlightsLabel: 'Alur Kegiatan',
          highlights: [
            'Setiap kelas berkolaborasi merancang dan menyusun scrapbook bertema',
            'Melatih pembagian peran, kekompakan tim, dan kurasi cerita kelas',
            'Pameran hasil karya di lingkungan sekolah agar dapat dinikmati seluruh siswa',
          ],
          formatLabel: 'Jadwal & Format',
          formatValue: 'Kompetisi Antarkelas · Pameran Sekolah',
          highlightAwardLabel: 'Luaran Karya',
          highlightAward: 'Galeri Pameran Lingkungan Sekolah',
        },
        {
          id: 'trip-to-bernabeu',
          number: '04',
          category: 'global',
          categoryLabel: 'Program Eksplorasi Eropa',
          title: 'A Trip to Bernabeu',
          subtitle: 'Spanyol & Portugal bersama Qatar Airways',
          summary:
            'Trip ke Spanyol dan Portugal naik Qatar Airways untuk menyaksikan langsung Santiago Bernabéu, menjelajahi dua negara ikonik di Eropa, dan menciptakan pengalaman tak terlupakan bersama.',
          highlightsLabel: 'Rangkaian Perjalanan',
          highlights: [
            'Penerbangan internasional nyaman menggunakan maskapai Qatar Airways',
            'Kunjungan langsung ke stadion ikonik Santiago Bernabéu di Madrid, Spanyol',
            'Eksplorasi budaya dan destinasi bersejarah di dua negara Eropa: Spanyol & Portugal',
          ],
          formatLabel: 'Destinasi & Maskapai',
          formatValue: 'Spanyol & Portugal · Qatar Airways',
          highlightAwardLabel: 'Destinasi Utama',
          highlightAward: 'Stadion Santiago Bernabéu',
        },
      ],
    },
    posterSection: {
      sectionKicker: 'Arsip Poster Kampanye',
      sectionTitle: 'Poster Resmi Paslon 1',
      sectionSubtitle:
        'Seluruh isi Visi, Misi, dan 4 Proker di situs ini bersumber langsung dari poster resmi kampanye Jesslyn Aprilia. T & Nicholas Matthew.',
      zoomButton: 'Buka Poster Ukuran Penuh',
      checklistTitle: 'Ringkasan Poin pada Poster',
      checklistItems: [
        {
          label: 'Identitas Paslon',
          detail: 'Caketos Jesslyn Aprilia. T & Cawaketos Nicholas Matthew (Paslon 1)',
        },
        {
          label: 'Visi JH Rumah Kedua',
          detail: 'Lingkungan inklusif, nyaman, menyenangkan, dan OSIS sebagai teladan.',
        },
        {
          label: '4 Misi Terstruktur',
          detail: 'Disiplin, OSIS transparan, bebas pilih lomba, dan pengembangan potensi.',
        },
        {
          label: '4 Program Kerja',
          detail: "StyleXplora, Inside Passion Verse, Scrap n' Share, dan A Trip to Bernabeu.",
        },
      ],
    },
    aspirations: {
      sectionKicker: 'Realisasi Misi Kedua',
      sectionTitle: 'Kotak Aspirasi Siswa JH',
      sectionSubtitle:
        'Kirimkan ide acara, masukan lomba, atau aspirasi untuk sekolah. Setiap suara menjadi dasar program kerja OSIS yang transparan.',
      nameLabel: 'Nama Siswa',
      namePlaceholder: 'Contoh: Rafael Pratama',
      classLabel: 'Kelas',
      classPlaceholder: 'Contoh: 11 IPA 2',
      topicLabel: 'Topik Aspirasi',
      topics: [
        'Proker & Event Sekolah',
        'Minat Bakat & Lomba',
        'Lingkungan & Fasilitas JH',
        'Aspirasi Umum',
      ],
      messageLabel: 'Pesan atau Usulan',
      messagePlaceholder: 'Tuliskan ide lomba, tema StyleXplora, atau masukan untuk JH...',
      submitButton: 'Kirim Aspirasi ke Paslon 1',
      validationError: 'Mohon lengkapi nama siswa, kelas, dan isi aspirasi sebelum mengirim.',
      successTitle: 'Aspirasi berhasil dicatat',
      successBody:
        'Terima kasih sudah berpartisipasi. Masukanmu telah tersimpan pada daftar suara siswa di bawah ini.',
      resetButton: 'Tulis Aspirasi Lain',
      recentTitle: 'Suara Siswa Terbaru',
      emptyState: 'Belum ada aspirasi baru di sesi ini. Jadilah siswa pertama yang menyampaikan ide!',
    },
    footer: {
      tagline: 'Calon Ketua & Wakil Ketua OSIS JH · Inklusif, Nyaman, Menyenangkan.',
      voteCallout: 'Vote 1 · Jesslyn & Matthew',
      copyright: 'Paslon 1 OSIS JH · Jesslyn Aprilia. T & Nicholas Matthew',
    },
    modal: {
      close: 'Tutup Pratinjau',
      posterAlt: 'Poster resmi Paslon 1 Jesslyn Aprilia. T dan Nicholas Matthew memuat Visi, Misi, dan 4 Proker',
    },
  },
  en: {
    nav: {
      brand: 'Paslon 1',
      profile: 'Profile',
      visionMission: 'Vision & Mission',
      programs: 'Programs',
      poster: 'Poster',
      aspirations: 'Aspirations',
      langLabel: 'Select language',
    },
    hero: {
      kicker: 'JH Student Council Election · Candidate Pair 01',
      title: 'Jesslyn Aprilia. T & Nicholas Matthew',
      subtitle:
        'Building JH as an inclusive, comfortable, and joyful second home — where every student feels confident to step forward, grow, and excel.',
      ctaPrimary: 'Explore 4 Programs',
      ctaSecondary: 'Support Paslon 1',
      pledgeDone: 'Support Recorded',
      pledgeUnit: 'student support pledges',
      inspectPoster: 'View Full Official Poster',
      notepadTitle: 'Untitled - Notepad · Candidate 01',
      candidatesHeading: 'Official Candidate Pair',
      caketosRole: 'President Candidate (Caketos)',
      caketosName: 'Jesslyn Aprilia. T',
      cawaketosRole: 'Vice President Candidate (Cawaketos)',
      cawaketosName: 'Nicholas Matthew',
      pillars: [
        { value: '01', label: 'Ballot Number' },
        { value: '4 Missions', label: 'Discipline, Transparency, Talent & Growth' },
        { value: '4 Programs', label: 'StyleXplora to A Trip to Bernabeu' },
        { value: 'ID / EN', label: 'Full Bilingual Menu' },
      ],
    },
    visionMission: {
      sectionKicker: 'Leadership Direction & Commitment',
      sectionTitle: 'Vision & Mission of Paslon 1',
      visionLabel: 'Core Vision',
      visionText:
        'To establish JH as an inclusive, comfortable, and enjoyable environment for all students regardless of background. Making JH a second home and positioning OSIS as a role model and inspiration for every student to continuously grow and achieve.',
      missionLabel: 'Four Mission Pillars',
      missions: [
        {
          number: '01',
          title: 'Discipline & Responsibility',
          description: 'Instilling a strong sense of discipline and responsibility within every student.',
        },
        {
          number: '02',
          title: 'Transparent Aspiration Hub',
          description:
            'Establishing OSIS as an active and transparent platform to gather and voice student aspirations directly to school leadership.',
        },
        {
          number: '03',
          title: 'Freedom to Choose Competitions',
          description:
            'Providing space and freedom for students to choose the competitions they wish to join according to their individual talents and interests.',
        },
        {
          number: '04',
          title: 'Confidence & Potential Growth',
          description:
            'Supporting every student to step forward with confidence, embrace personal growth, and showcase as well as sharpen their potential.',
        },
      ],
    },
    programs: {
      sectionKicker: 'Flagship Work Programs',
      sectionTitle: 'Four Signature Programs from Our Poster',
      sectionSubtitle:
        'Each initiative is built to unlock student expression, nurture diverse talents, strengthen class teamwork, and create global memories.',
      filters: [
        { id: 'all', label: 'All Programs' },
        { id: 'culture', label: 'Culture & Style' },
        { id: 'talent', label: 'Talent & Sport' },
        { id: 'collaboration', label: 'Class Teamwork' },
        { id: 'global', label: 'Global Trip' },
      ],
      viewDetails: 'View Program Details',
      closeDetails: 'Close Details',
      items: [
        {
          id: 'stylexplora',
          number: '01',
          category: 'culture',
          categoryLabel: 'Fashion & Culture Day',
          title: 'StyleXplora',
          subtitle: 'Fashion & Culture Day',
          summary:
            'A creative outlet for student expression through themed dress codes celebrating major days, featuring The Xplora Spotlight appreciation for the best, most unique, and most creative outfits.',
          highlightsLabel: 'Program Highlights',
          highlights: [
            'Themed dress codes celebrating major school milestones and cultural days',
            'A positive, expressive space for students to showcase personal creativity',
            'Spotlight recognition celebrating the best, most unique, and most creative outfits',
          ],
          formatLabel: 'Schedule & Format',
          formatValue: 'Major Day Celebrations · School-Wide',
          highlightAwardLabel: 'Special Recognition',
          highlightAward: 'The Xplora Spotlight',
          featured: true,
        },
        {
          id: 'inside-passion-verse',
          number: '02',
          category: 'talent',
          categoryLabel: 'Talent-Based Class Meeting',
          title: 'Inside Passion Verse',
          subtitle: 'Talent-Based Class Meeting',
          summary:
            'An end-of-term class meeting program channeling student interests and talents across four dedicated categories: Sport, Art, Esport, and Literature Verse.',
          highlightsLabel: 'Four Competition Tracks',
          highlights: [
            'Sport Verse — inter-class athletic matches and sportsmanship',
            'Art Verse — visual arts showcases and creative stage expression',
            'Esport Verse — competitive team strategy tournaments',
            'Literature Verse — writing, poetry, and literary creativity',
          ],
          formatLabel: 'Schedule & Format',
          formatValue: 'End of Every Term · 4 Talent Tracks',
          highlightAwardLabel: 'Aligned with Mission #3',
          highlightAward: 'Choose Competitions by Passion',
          featured: true,
        },
        {
          id: 'scrap-n-share',
          number: '03',
          category: 'collaboration',
          categoryLabel: 'Class Creativity & Collaboration',
          title: "Scrap n' Share",
          subtitle: 'Class Creativity & Collaboration',
          summary:
            'An inter-class themed scrapbook competition that sharpens creativity and teamwork, with finished works exhibited across the school environment.',
          highlightsLabel: 'How It Works',
          highlights: [
            'Each class collaborates to design and craft a themed physical scrapbook',
            'Builds teamwork, shared storytelling, and creative layout skills',
            'Public exhibition on campus so all students can appreciate every class creation',
          ],
          formatLabel: 'Schedule & Format',
          formatValue: 'Inter-Class Competition · Campus Exhibition',
          highlightAwardLabel: 'Showcase Outcome',
          highlightAward: 'School-Wide Gallery Exhibition',
        },
        {
          id: 'trip-to-bernabeu',
          number: '04',
          category: 'global',
          categoryLabel: 'European Discovery Program',
          title: 'A Trip to Bernabeu',
          subtitle: 'Spain & Portugal via Qatar Airways',
          summary:
            'A trip to Spain and Portugal aboard Qatar Airways to visit Santiago Bernabéu in person, explore two iconic European countries, and create unforgettable memories together.',
          highlightsLabel: 'Journey Highlights',
          highlights: [
            'International travel experience flying aboard Qatar Airways',
            'Direct visit to the iconic Santiago Bernabéu stadium in Madrid, Spain',
            'Cultural exploration across two iconic European countries: Spain & Portugal',
          ],
          formatLabel: 'Destinations & Carrier',
          formatValue: 'Spain & Portugal · Qatar Airways',
          highlightAwardLabel: 'Key Landmark',
          highlightAward: 'Santiago Bernabéu Stadium',
        },
      ],
    },
    posterSection: {
      sectionKicker: 'Campaign Poster Archive',
      sectionTitle: 'Official Paslon 1 Poster',
      sectionSubtitle:
        'Every Vision, Mission, and Program presented on this site comes directly from the official campaign poster of Jesslyn Aprilia. T & Nicholas Matthew.',
      zoomButton: 'Open Full-Resolution Poster',
      checklistTitle: 'Poster Content Breakdown',
      checklistItems: [
        {
          label: 'Candidate Pair',
          detail: 'President Candidate Jesslyn Aprilia. T & Vice President Candidate Nicholas Matthew (Paslon 1)',
        },
        {
          label: 'Second Home Vision',
          detail: 'Inclusive, comfortable, joyful JH environment with OSIS as a role model.',
        },
        {
          label: '4 Actionable Missions',
          detail: 'Discipline, transparent aspirations, competition freedom, and student potential.',
        },
        {
          label: '4 Flagship Programs',
          detail: "StyleXplora, Inside Passion Verse, Scrap n' Share, and A Trip to Bernabeu.",
        },
      ],
    },
    aspirations: {
      sectionKicker: 'Putting Mission #2 Into Action',
      sectionTitle: 'JH Student Aspiration Box',
      sectionSubtitle:
        'Share event ideas, competition requests, or feedback for school life. Every voice helps shape an active and transparent OSIS.',
      nameLabel: 'Student Name',
      namePlaceholder: 'e.g. Rafael Pratama',
      classLabel: 'Class / Grade',
      classPlaceholder: 'e.g. 11 Science 2',
      topicLabel: 'Aspiration Topic',
      topics: [
        'School Programs & Events',
        'Talents & Competitions',
        'Campus Life & Facilities',
        'General Feedback',
      ],
      messageLabel: 'Your Idea or Feedback',
      messagePlaceholder: 'Share competition ideas, StyleXplora themes, or feedback for JH...',
      submitButton: 'Send Aspiration to Paslon 1',
      validationError: 'Please enter your name, class, and aspiration message before submitting.',
      successTitle: 'Aspiration recorded',
      successBody:
        'Thank you for speaking up. Your input has been added to the student voice board below.',
      resetButton: 'Submit Another Idea',
      recentTitle: 'Recent Student Voices',
      emptyState: 'No aspirations submitted in this session yet. Be the first student to share an idea!',
    },
    footer: {
      tagline: 'JH Student Council Candidate Pair 01 · Inclusive, Comfortable, Joyful.',
      voteCallout: 'Vote 1 · Jesslyn & Matthew',
      copyright: 'Paslon 1 OSIS JH · Jesslyn Aprilia. T & Nicholas Matthew',
    },
    modal: {
      close: 'Close Preview',
      posterAlt: 'Official campaign poster for Paslon 1 Jesslyn Aprilia. T and Nicholas Matthew displaying Vision, Mission, and 4 Programs',
    },
  },
};
