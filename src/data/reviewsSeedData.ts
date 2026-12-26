export type ReviewLanguage = 'en' | 'hi' | 'pa';

export interface ClientReviewItem {
  id: string;
  name: string;
  city?: string;
  country: string;
  language: ReviewLanguage;
  /** Optional integer star rating from 1 to 5 (present for form-submitted reviews). */
  rating?: number;
  topic?: string;
  comment: string;
  createdAt?: string;
  /** Source label when shared outside the website form (e.g., WhatsApp). */
  source?: 'WhatsApp';
  /** True only for layout-preview sample entries. */
  isSample?: boolean;
  /** True for reviews saved locally by the current visitor before Firestore is connected. */
  isLocalDraft?: boolean;
}

/**
 * 10 real client reviews collected via WhatsApp and provided by the site owner.
 */
export const CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: 'wa-pa-ca-1',
    name: 'Simran Kaur',
    country: 'Canada',
    language: 'pa',
    comment:
      'Consultation bahut vadhiya si. I felt comfortable sharing my personal problems. Thank you for your support.',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-hi-in-2',
    name: 'Priya Sharma',
    country: 'India',
    language: 'hi',
    comment:
      'मुझे अपनी बात खुलकर बताने का मौका मिला। मेरी समस्याओं को ध्यान से सुना गया और अच्छा मार्गदर्शन मिला।',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-en-au-3',
    name: 'Emily Wilson',
    country: 'Australia',
    language: 'en',
    comment:
      'Really nice experience! The consultation was private, friendly and very comfortable. I appreciate the guidance.',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-pa-ca-4',
    name: 'Harleen Kaur',
    country: 'Canada',
    language: 'pa',
    comment:
      'Mainu bahut changa experience hoya. Meri gall nu samjheya gaya te everything was explained with patience.',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-hi-in-5',
    name: 'Neha Verma',
    country: 'India',
    language: 'hi',
    comment:
      'मैं काफी परेशान थी, लेकिन बातचीत के बाद मुझे अपनी situation को समझने में मदद मिली। Thank you so much!',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-pa-in-6',
    name: 'Jaspreet Kaur',
    country: 'India',
    language: 'pa',
    comment:
      'Bahut hi vadhiya service hai. Gall karan da tareeka bahut friendly si. I felt respected and comfortable.',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-en-uk-7',
    name: 'Sophia Martin',
    country: 'UK',
    language: 'en',
    comment:
      'I had a lovely consultation experience. Everything was discussed calmly and respectfully. Highly appreciated!',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-hi-in-8',
    name: 'Anjali Joshi',
    country: 'India',
    language: 'hi',
    comment:
      'मेरे लिए यह एक अच्छा अनुभव रहा। मेरी बातों को समझा गया और मुझे सकारात्मक सोच के साथ आगे बढ़ने की प्रेरणा मिली।',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-pa-au-9',
    name: 'Gurleen Kaur',
    country: 'Australia',
    language: 'pa',
    comment:
      'Main consultation ton satisfied haan. Bahut pyaar naal gall kiti gayi. Thank you for understanding my concerns.',
    source: 'WhatsApp',
    isSample: false,
  },
  {
    id: 'wa-hi-in-10',
    name: 'Riya Singh',
    country: 'India',
    language: 'hi',
    comment:
      'मुझे काफी अच्छा लगा कि मेरी बातों को बिना जज किए सुना गया। The overall experience was very comfortable.',
    source: 'WhatsApp',
    isSample: false,
  },
];
