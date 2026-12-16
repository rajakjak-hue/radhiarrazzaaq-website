// aislop-ignore-file code-quality/duplicate-block -- EN/ID copy objects share the same shape by design; text differs per language
const englishAboutCopy = {
  meta: {
    title: 'About Radhi Arrazzaaq | Google Ads and Lead Flow for Education',
    description: 'Radhi Arrazzaaq helps tutoring and language-course businesses connect Google Ads, lead qualification, and follow-up. Story, tools, and who I work with.',
    ogTitle: 'About Radhi Arrazzaaq',
    ogDescription: 'Who I am, what I do, and who I work with: Google Ads and lead flow for education businesses.',
    skipLink: 'Skip to content',
  },
  hero: {
    eyebrow: 'ABOUT',
    title: 'I help education businesses turn ad clicks into booked trials.',
    intro: 'I work on the whole path: the ads, the first reply, qualification, and the trial booking.',
    photoAlt: 'Radhi Arrazzaaq',
    photoCaption: '[PHOTO CAPTION: where and when this photo was taken, optional]',
    photoSlot: '[PHOTO: add a second photo of you at work, optional]',
  },
  story: {
    label: 'My story',
    paragraphs: [
      '[STORY: how you started with paid ads and education businesses, in two or three sentences]',
      '[STORY: the moment you saw that "bad leads" were often a follow-up problem, ideally one real example with the client name left out]',
    ],
  },
  doing: {
    label: 'What I do',
    items: [
      'Run Google Ads and Meta Ads for tutoring and language-course businesses.',
      'Set up lead qualification before the CS or sales conversation starts.',
      'Shape the WhatsApp follow-up path through to the trial booking.',
      'Judge results by qualified trial bookings, not by cost per enquiry alone.',
    ],
  },
  clients: {
    label: 'Who I work with',
    body: ['Tutoring centres, language courses, and other education businesses that get leads from ads and book trials.', '[CLIENTS: the types and sizes of business you have worked with, to confirm]', '[PROOF: how many pilots and ongoing clients so far, to confirm]'],
  },
  tools: {
    label: 'Tools',
    items: ['Google Ads', 'Meta Ads', 'Google Tag Manager', 'Google Analytics 4', 'WhatsApp'],
    placeholder: '[TOOLS: confirm this list and add the rest, for example CRM or spreadsheets]',
  },
  cta: {
    label: 'LET’S TALK',
    title: 'Want to talk about your lead flow?',
    body: 'Tell me where leads get stuck. The first conversation is free.',
    button: 'Discuss Your Lead Flow',
  },
};

export type AboutCopy = typeof englishAboutCopy;

const indonesianAboutCopy: AboutCopy = {
  meta: {
    title: 'Tentang Radhi Arrazzaaq | Google Ads dan Alur Lead untuk Edukasi',
    description: 'Radhi Arrazzaaq membantu bisnis bimbel dan kursus bahasa menghubungkan Google Ads, kualifikasi lead, dan follow-up. Cerita, tools, dan klien saya.',
    ogTitle: 'Tentang Radhi Arrazzaaq',
    ogDescription: 'Siapa saya, apa yang saya kerjakan, dan siapa klien saya: Google Ads dan alur lead untuk bisnis edukasi.',
    skipLink: 'Langsung ke konten',
  },
  hero: {
    eyebrow: 'TENTANG',
    title: 'Saya membantu bisnis edukasi mengubah klik iklan menjadi booking trial.',
    intro: 'Saya mengerjakan seluruh jalurnya: iklan, balasan pertama, kualifikasi, dan booking trial.',
    photoAlt: 'Radhi Arrazzaaq',
    photoCaption: '[KETERANGAN FOTO: di mana dan kapan foto ini diambil, opsional]',
    photoSlot: '[FOTO: tambahkan foto kedua saat Anda bekerja, opsional]',
  },
  story: {
    label: 'Cerita saya',
    paragraphs: [
      '[CERITA: bagaimana Anda mulai dengan iklan berbayar dan bisnis edukasi, dua atau tiga kalimat]',
      '[CERITA: momen Anda sadar bahwa "lead jelek" sering kali masalah follow-up, sebaiknya satu contoh nyata tanpa nama klien]',
    ],
  },
  doing: {
    label: 'Yang saya kerjakan',
    items: [
      'Menjalankan Google Ads dan Meta Ads untuk bisnis bimbel dan kursus bahasa.',
      'Menyiapkan kualifikasi lead sebelum percakapan dengan CS atau sales dimulai.',
      'Menyusun alur follow-up WhatsApp sampai booking trial.',
      'Menilai hasil dari booking trial berkualitas, bukan hanya biaya per enquiry.',
    ],
  },
  clients: {
    label: 'Siapa klien saya',
    body: ['Bimbel, kursus bahasa, dan bisnis edukasi lain yang mendapat lead dari iklan dan menjadwalkan trial.', '[KLIEN: jenis dan ukuran bisnis yang pernah Anda tangani, perlu dikonfirmasi]', '[BUKTI: jumlah pilot dan klien berjalan sejauh ini, perlu dikonfirmasi]'],
  },
  tools: {
    label: 'Tools',
    items: ['Google Ads', 'Meta Ads', 'Google Tag Manager', 'Google Analytics 4', 'WhatsApp'],
    placeholder: '[TOOLS: konfirmasi daftar ini dan tambahkan sisanya, misalnya CRM atau spreadsheet]',
  },
  cta: {
    label: 'MARI BICARA',
    title: 'Mau bahas alur lead Anda?',
    body: 'Ceritakan di mana lead Anda tersangkut. Percakapan pertama gratis.',
    button: 'Bahas Alur Lead Bisnis Anda',
  },
};

export const aboutCopy: Record<'en' | 'id', AboutCopy> = { en: englishAboutCopy, id: indonesianAboutCopy };
