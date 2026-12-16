// aislop-ignore-file code-quality/duplicate-block -- EN/ID copy objects share the same shape by design; text differs per language
const englishHomeCopy = {
  meta: {
    title: 'Radhi Arrazzaaq | Google Ads and Lead Flow for Education Businesses',
    description: 'I help tutoring and language-course businesses connect Google Ads, Meta Ads, lead qualification, and follow-up to improve qualified trial bookings.',
    ogTitle: 'From Paid Ads to Qualified Trial Bookings',
    ogDescription: 'Work with Radhi Arrazzaaq to connect Google Ads and Meta Ads with lead qualification, follow-up, and trial bookings for your education business.',
    skipLink: 'Skip to content',
  },
  hero: {
    titleStart: 'Let’s Grow Your',
    titleHighlight: 'Trial Bookings',
    eyebrow: 'FOR EDUCATION BUSINESSES RUNNING PAID ADS',
    audience: 'I connect Google Ads, lead qualification and follow-up, so more enquiries become booked trials.',
    photoAlt: 'Radhi Arrazzaaq',
    photoCaption: 'Radhi Arrazzaaq, Google Ads and lead flow specialist',
    cta: 'Discuss Your Lead Flow',
  },
  stats: {
    label: 'At a glance',
    items: [
      { value: '[X+]', label: '[campaigns managed, number to confirm]' },
      { value: '[Y]', label: '[months of lead-flow work, number to confirm]' },
      { value: '[Z]', label: '[qualified leads generated, to confirm]' },
    ],
  },
  about: {
    eyebrow: 'ABOUT',
    title: 'Hi, I’m Radhi.',
    photoSlots: ['[PHOTO: Radhi at work]', '[PHOTO: workshop or talk, optional]'],
  },
  proof: {
    eyebrow: 'PROOF',
    title: 'Where the experience comes from',
    clients: {
      label: 'Selected clients',
      note: 'Client names stay private. Each card describes the business and the work.',
      items: [
        { descriptor: 'SaaS for Doctors', industry: 'Healthcare SaaS', service: 'Google Ads, Meta Ads and lead qualification' },
        { descriptor: '[CLIENT TYPE: for example, language school]', industry: '[INDUSTRY]', service: '[SERVICE: what you did for them]' },
        { descriptor: '[CLIENT TYPE: for example, education business]', industry: '[INDUSTRY]', service: '[SERVICE: what you did for them]' },
      ],
    },
    timeline: {
      label: 'Experience',
      items: [
        { range: '[YEAR] to present', role: '[ROLE] at [EMPLOYER: confirm whether the name can be shown]', type: '[TYPE: for example, full-time or freelance]' },
        { range: '[YEAR] to [YEAR]', role: '[ROLE] on a lead flow for a SaaS for Doctors', type: '[TYPE: for example, freelance project]' },
        { range: '2024', role: 'SEO article writer', type: '[TYPE: for example, freelance]' },
      ],
    },
    testimonials: {
      label: 'What people say',
      items: [
        { quote: '[TESTIMONIAL: one or two real sentences, with the person’s permission]', who: '[NAME, ROLE, BUSINESS TYPE]' },
        { quote: '[TESTIMONIAL: one or two real sentences, with the person’s permission]', who: '[NAME, ROLE, BUSINESS TYPE]' },
      ],
    },
  },
  leadFlow: {
    eyebrow: 'THE LEAD FLOW',
    title: 'Four steps decide whether an ad click becomes a booked trial',
    steps: [
      { title: 'Paid Ads', body: 'Google Ads and Meta Ads that reach people who want the program, not people who are only curious.' },
      { title: 'Lead Qualification', body: 'A few short questions sort real fit from curiosity before your team spends time.' },
      { title: 'Follow-Up', body: 'A fast, relevant first reply on WhatsApp, then one follow-up that remembers the question.' },
      { title: 'Trial Booking', body: 'A specific date and time, tracked back to the ad that started the conversation.' },
    ],
    note: 'I work on all four steps, not only the ads.',
    link: 'See how I work',
  },
  work: {
    eyebrow: 'WORK',
    title: 'One case study, with the baseline stated',
    intro: 'Early-stage work, shared with small samples and the outside factors that affected it.',
    cardLabel: 'FEATURED CASE STUDY',
  },
  how: {
    eyebrow: 'HOW I WORK',
    title: 'One change at a time, measured to the trial booking',
  },
  insights: {
    eyebrow: 'INSIGHTS',
    title: 'Notes on lead quality for education businesses',
    minRead: 'min read',
  },
  contact: {
    eyebrow: 'CONTACT',
    title: 'Not sure where your leads are getting lost?',
    body: 'Tell me about your business and where leads get stuck. The first conversation is free.',
    whatsappLead: 'Prefer WhatsApp?',
    whatsappLink: 'Message me directly',
    whatsappMessage: 'Hi Radhi! I run an education business and would like to discuss our lead flow.',
    form: {
      interestLegend: 'What are you looking for?',
      interests: ['Google Ads management', 'Landing page', 'Lead flow audit', 'Not sure'],
      name: 'Name',
      email: 'Email',
      whatsapp: 'WhatsApp (optional)',
      business: 'Business name (optional)',
      message: 'Message',
      required: 'required',
      honeypotLabel: 'Leave this field empty',
      submit: 'Discuss Your Lead Flow',
      todo: '[PREVIEW: this form is not connected yet, so messages are not delivered. Use WhatsApp below.]',
      successTitle: 'Thanks, message received',
      successBody: 'This is a preview. Nothing was sent yet, so please use WhatsApp to reach me for now.',
      reset: 'Back to the form',
    },
  },
};

export type HomeCopy = typeof englishHomeCopy;

const indonesianHomeCopy: HomeCopy = {
  meta: {
    title: 'Radhi Arrazzaaq | Google Ads dan Alur Lead untuk Bisnis Edukasi',
    description: 'Saya membantu bisnis bimbel dan kursus bahasa menghubungkan Google Ads, Meta Ads, kualifikasi lead, dan tindak lanjut untuk booking trial berkualitas.',
    ogTitle: 'Dari Iklan Berbayar ke Booking Trial Berkualitas',
    ogDescription: 'Bangun alur lead bisnis edukasi bersama Radhi Arrazzaaq melalui Google Ads, Meta Ads, kualifikasi lead, dan tindak lanjut hingga booking trial.',
    skipLink: 'Langsung ke konten',
  },
  hero: {
    titleStart: 'Mari Tingkatkan',
    titleHighlight: 'Booking Trial Anda',
    eyebrow: 'UNTUK BISNIS EDUKASI YANG MEMASANG IKLAN BERBAYAR',
    audience: 'Saya menghubungkan Google Ads, kualifikasi lead, dan follow-up, supaya lebih banyak enquiry menjadi booking trial.',
    photoAlt: 'Radhi Arrazzaaq',
    photoCaption: 'Radhi Arrazzaaq, spesialis Google Ads dan alur lead',
    cta: 'Bahas Alur Lead Bisnis Anda',
  },
  stats: {
    label: 'Sekilas',
    items: [
      { value: '[X+]', label: '[kampanye yang dikelola, angka perlu dikonfirmasi]' },
      { value: '[Y]', label: '[bulan pengerjaan alur lead, angka perlu dikonfirmasi]' },
      { value: '[Z]', label: '[lead berkualitas yang dihasilkan, perlu dikonfirmasi]' },
    ],
  },
  about: {
    eyebrow: 'TENTANG',
    title: 'Halo, saya Radhi.',
    photoSlots: ['[FOTO: Radhi saat bekerja]', '[FOTO: workshop atau talk, opsional]'],
  },
  proof: {
    eyebrow: 'BUKTI',
    title: 'Dari mana pengalaman ini berasal',
    clients: {
      label: 'Klien pilihan',
      note: 'Nama klien dirahasiakan. Setiap kartu menjelaskan bisnis dan pekerjaannya.',
      items: [
        { descriptor: 'SaaS untuk Dokter', industry: 'SaaS Kesehatan', service: 'Google Ads, Meta Ads, dan kualifikasi lead' },
        { descriptor: '[JENIS KLIEN: misalnya sekolah bahasa]', industry: '[INDUSTRI]', service: '[LAYANAN: apa yang Anda kerjakan]' },
        { descriptor: '[JENIS KLIEN: misalnya bisnis edukasi]', industry: '[INDUSTRI]', service: '[LAYANAN: apa yang Anda kerjakan]' },
      ],
    },
    timeline: {
      label: 'Pengalaman',
      items: [
        { range: '[TAHUN] sampai sekarang', role: '[PERAN] di [PEMBERI KERJA: konfirmasi apakah nama boleh ditampilkan]', type: '[JENIS: misalnya penuh waktu atau freelance]' },
        { range: '[TAHUN] sampai [TAHUN]', role: '[PERAN] untuk alur lead sebuah SaaS untuk Dokter', type: '[JENIS: misalnya proyek freelance]' },
        { range: '2024', role: 'Penulis artikel SEO', type: '[JENIS: misalnya freelance]' },
      ],
    },
    testimonials: {
      label: 'Kata mereka',
      items: [
        { quote: '[TESTIMONI: satu atau dua kalimat asli, dengan izin yang bersangkutan]', who: '[NAMA, JABATAN, JENIS BISNIS]' },
        { quote: '[TESTIMONI: satu atau dua kalimat asli, dengan izin yang bersangkutan]', who: '[NAMA, JABATAN, JENIS BISNIS]' },
      ],
    },
  },
  leadFlow: {
    eyebrow: 'ALUR LEAD',
    title: 'Empat langkah yang menentukan apakah klik iklan jadi booking trial',
    steps: [
      { title: 'Iklan Berbayar', body: 'Google Ads dan Meta Ads yang menjangkau orang yang memang mau programnya, bukan yang sekadar penasaran.' },
      { title: 'Kualifikasi Lead', body: 'Beberapa pertanyaan singkat memilah yang cocok dari yang penasaran sebelum tim Anda menghabiskan waktu.' },
      { title: 'Tindak Lanjut', body: 'Balasan pertama di WhatsApp yang cepat dan relevan, lalu satu follow-up yang mengingat pertanyaannya.' },
      { title: 'Booking Trial', body: 'Tanggal dan jam yang jelas, dilacak sampai ke iklan yang memulai percakapan.' },
    ],
    note: 'Saya mengerjakan keempat langkah, bukan hanya iklannya.',
    link: 'Lihat cara kerja saya',
  },
  work: {
    eyebrow: 'KARYA',
    title: 'Satu studi kasus, dengan baseline yang jelas',
    intro: 'Pekerjaan tahap awal, dibagikan dengan sampel kecil dan faktor luar yang memengaruhinya.',
    cardLabel: 'STUDI KASUS PILIHAN',
  },
  how: {
    eyebrow: 'CARA KERJA SAYA',
    title: 'Satu perubahan per waktu, diukur sampai booking trial',
  },
  insights: {
    eyebrow: 'WAWASAN',
    title: 'Catatan tentang kualitas lead untuk bisnis edukasi',
    minRead: 'menit baca',
  },
  contact: {
    eyebrow: 'KONTAK',
    title: 'Belum tahu di bagian mana lead Anda hilang?',
    body: 'Ceritakan bisnis Anda dan di mana lead tersangkut. Percakapan pertama gratis.',
    whatsappLead: 'Lebih suka WhatsApp?',
    whatsappLink: 'Kirim pesan langsung',
    whatsappMessage: 'Halo Radhi! Saya menjalankan bisnis edukasi dan ingin membahas alur lead kami.',
    form: {
      interestLegend: 'Apa yang Anda cari?',
      interests: ['Pengelolaan Google Ads', 'Landing page', 'Audit alur lead', 'Belum yakin'],
      name: 'Nama',
      email: 'Email',
      whatsapp: 'WhatsApp (opsional)',
      business: 'Nama bisnis (opsional)',
      message: 'Pesan',
      required: 'wajib',
      honeypotLabel: 'Biarkan kolom ini kosong',
      submit: 'Bahas Alur Lead Bisnis Anda',
      todo: '[PREVIEW: formulir ini belum terhubung, jadi pesan belum terkirim. Gunakan WhatsApp di bawah.]',
      successTitle: 'Terima kasih, pesan diterima',
      successBody: 'Ini masih preview. Belum ada yang terkirim, jadi untuk sekarang hubungi saya lewat WhatsApp.',
      reset: 'Kembali ke formulir',
    },
  },
};

export const homeCopy: Record<'en' | 'id', HomeCopy> = {
  en: englishHomeCopy,
  id: indonesianHomeCopy,
};
