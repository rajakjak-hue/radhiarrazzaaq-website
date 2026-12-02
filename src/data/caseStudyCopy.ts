const englishCaseStudyCopy = {
  meta: {
    title: 'Case Studies | Radhi Arrazzaaq',
    description: 'Early-stage case studies on paid ads, lead quality, and follow-up. Honest numbers, clear baselines, and what I learned.',
    ogTitle: 'Case Studies on Lead Quality and Trial Bookings',
    ogDescription: 'What I changed, what moved, and what I learned. Small samples, real numbers.',
    skipLink: 'Skip to content',
  },
  index: {
    eyebrow: 'CASE STUDIES',
    title: 'Early-stage case studies, honest numbers',
    intro: 'What I changed, what moved, and what I learned. Samples are small and many things affect results, so each one says so.',
    readCase: 'Read case study',
    empty: 'First case study coming soon.',
  },
  article: {
    back: 'Back to Case Studies',
    author: 'Radhi Arrazzaaq',
    clientLabel: 'Client',
    challengeLabel: 'The challenge',
    didLabel: 'What I did',
    resultsLabel: 'Results',
    before: 'Before',
    after: 'After',
    note: 'Note',
    earlyStage: 'Early stage: small sample, and several outside factors affected these numbers.',
    learnedLabel: 'What I learned',
    ctaLabel: "LET'S TALK",
    ctaPrompt: 'Facing a similar problem?',
    ctaSupporting: "Let's look at your lead flow together. The first conversation is free.",
    ctaButton: 'Discuss Your Lead Flow',
  },
};

export type CaseStudyCopy = typeof englishCaseStudyCopy;

const indonesianCaseStudyCopy: CaseStudyCopy = {
  meta: {
    title: 'Studi Kasus | Radhi Arrazzaaq',
    description: 'Studi kasus tahap awal tentang iklan berbayar, kualitas lead, dan follow-up. Angka jujur, baseline jelas, dan pelajaran yang saya dapat.',
    ogTitle: 'Studi Kasus Kualitas Lead dan Booking Trial',
    ogDescription: 'Apa yang saya ubah, apa yang bergerak, dan apa yang saya pelajari. Sampel kecil, angka nyata.',
    skipLink: 'Langsung ke konten',
  },
  index: {
    eyebrow: 'STUDI KASUS',
    title: 'Studi kasus tahap awal, angka jujur',
    intro: 'Apa yang saya ubah, apa yang bergerak, dan apa yang saya pelajari. Sampelnya kecil dan banyak hal memengaruhi hasil, jadi setiap studi kasus menyebutkannya.',
    readCase: 'Baca studi kasus',
    empty: 'Studi kasus pertama segera hadir.',
  },
  article: {
    back: 'Kembali ke Studi Kasus',
    author: 'Radhi Arrazzaaq',
    clientLabel: 'Klien',
    challengeLabel: 'Tantangannya',
    didLabel: 'Yang saya lakukan',
    resultsLabel: 'Hasil',
    before: 'Sebelum',
    after: 'Sesudah',
    note: 'Catatan',
    earlyStage: 'Tahap awal: sampel kecil, dan beberapa faktor di luar kendali memengaruhi angka ini.',
    learnedLabel: 'Yang saya pelajari',
    ctaLabel: 'MARI BAHAS',
    ctaPrompt: 'Menghadapi masalah serupa?',
    ctaSupporting: 'Mari lihat alur lead Anda bersama. Percakapan pertama gratis.',
    ctaButton: 'Bahas Alur Lead Bisnis Anda',
  },
};

export const caseStudyCopy: Record<'en' | 'id', CaseStudyCopy> = { en: englishCaseStudyCopy, id: indonesianCaseStudyCopy };
