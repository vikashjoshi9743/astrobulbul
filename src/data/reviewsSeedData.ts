export type ReviewLanguage = 'en' | 'hi' | 'pa';

export interface ClientReviewItem {
  id: string;
  name: string;
  city: string;
  country: string;
  language: ReviewLanguage;
  /** Integer star rating from 1 to 5. */
  rating: number;
  topic: string;
  comment: string;
  createdAt: string;
  /**
   * True for layout-preview sample entries so the UI labels them honestly.
   * Replace with verified real reviews (or connect Firebase Firestore) before live launch.
   */
  isSample?: boolean;
  /** True for reviews saved locally by the current visitor before Firestore is connected. */
  isLocalDraft?: boolean;
}

/**
 * 10 sample/preview review cards spanning English, Hindi & Punjabi across
 * India, UK, Canada, USA, Australia & UAE for testing the Reviews UI.
 *
 * IMPORTANT BEFORE LAUNCH:
 * Replace these entries with real verified client feedback or connect
 * Firebase Firestore inside `src/lib/reviewsRepository.ts`.
 * Do NOT attach AggregateRating/Review JSON-LD schema while `isSample: true`.
 */
export const SAMPLE_PREVIEW_REVIEWS: ClientReviewItem[] = [
  {
    id: 'sample-en-uk-1',
    name: 'Ananya S.',
    city: 'London',
    country: 'UK',
    language: 'en',
    rating: 5,
    topic: 'Love Marriage Clarity',
    comment:
      'Sample preview: I felt deeply heard without any fear labels. Getting practical timing windows for family conversations gave me genuine peace of mind.',
    createdAt: '2026-12-18',
    isSample: true,
  },
  {
    id: 'sample-hi-in-2',
    name: 'प्रिया शर्मा',
    city: 'जयपुर',
    country: 'India',
    language: 'hi',
    rating: 5,
    topic: 'कुंडली एवं विवाह मार्गदर्शन',
    comment:
      'नमूना समीक्षा: बिना किसी डर या महँगे उपाय के बहुत ही शांत और स्पष्ट तरीके से विवाह समय व पारिवारिक बातचीत पर मार्गदर्शन मिला। मन बहुत हल्का हुआ।',
    createdAt: '2026-12-16',
    isSample: true,
  },
  {
    id: 'sample-pa-ca-3',
    name: 'ਹਰਪ੍ਰੀਤ ਕੌਰ',
    city: 'Brampton',
    country: 'Canada',
    language: 'pa',
    rating: 5,
    topic: 'ਰਿਸ਼ਤਾ ਤੇ ਵਿਆਹ ਸਲਾਹ',
    comment:
      'ਨਮੂਨਾ ਸਮੀਖਿਆ: ਗੱਲਬਾਤ ਬਹੁਤ ਹੀ ਨਿੱਜੀ ਅਤੇ ਆਰਾਮਦਾਇਕ ਰਹੀ। ਬਿਨਾਂ ਕਿਸੇ ਡਰ ਦੇ ਸਹੀ ਸਮੇਂ ਤੇ ਪਰਿਵਾਰ ਨਾਲ ਗੱਲ ਕਰਨ ਦੀ ਵਧੀਆ ਸੇਧ ਮਿਲੀ।',
    createdAt: '2026-12-14',
    isSample: true,
  },
  {
    id: 'sample-en-us-4',
    name: 'Meera K.',
    city: 'New Jersey',
    country: 'USA',
    language: 'en',
    rating: 4,
    topic: 'Career & Relocation',
    comment:
      'Sample preview: Booking in my US time zone was easy and private. Clear perspective on job transition timing and simple daily routines I can actually follow.',
    createdAt: '2026-12-12',
    isSample: true,
  },
  {
    id: 'sample-hi-in-5',
    name: 'नेहा वर्मा',
    city: 'नई दिल्ली',
    country: 'India',
    language: 'hi',
    rating: 5,
    topic: 'ब्रेकअप और मानसिक शांति',
    comment:
      'नमूना समीक्षा: सबसे अच्छी बात यह लगी कि पूरी बात गोपनीय रही और बिना जज किए संवेदना से सुनी गई। अगले कदम पर साफ़ भरोसा मिला।',
    createdAt: '2026-12-10',
    isSample: true,
  },
  {
    id: 'sample-pa-in-6',
    name: 'ਸਿਮਰਨਜੀਤ ਕੌਰ',
    city: 'ਚੰਡੀਗੜ੍ਹ',
    country: 'India',
    language: 'pa',
    rating: 4,
    topic: 'ਕਰੀਅਰ ਤੇ ਵਿਦੇਸ਼ ਯੋਗ',
    comment:
      'ਨਮੂਨਾ ਸਮੀਖਿਆ: ਵਿਦੇਸ਼ ਪੜ੍ਹਾਈ ਤੇ ਨੌਕਰੀ ਦੇ ਮੌਕਿਆਂ ਬਾਰੇ ਸਿੱਧੀ ਅਤੇ ਸਾਫ਼ ਗੱਲ ਦੱਸੀ ਗਈ। ਕੋਈ ਫ਼ਾਲਤੂ ਵਹਿਮ ਜਾਂ ਦਬਾਅ ਨਹੀਂ ਪਾਇਆ ਗਿਆ।',
    createdAt: '2026-12-08',
    isSample: true,
  },
  {
    id: 'sample-en-au-7',
    name: 'Ritu P.',
    city: 'Melbourne',
    country: 'Australia',
    language: 'en',
    rating: 5,
    topic: 'Kundli Matching',
    comment:
      'Sample preview: Appreciated the honest explanation of Manglik myths instead of scary words. Very respectful woman-to-woman space.',
    createdAt: '2026-12-06',
    isSample: true,
  },
  {
    id: 'sample-hi-in-8',
    name: 'काव्या सिंह',
    city: 'लखनऊ',
    country: 'India',
    language: 'hi',
    rating: 4,
    topic: 'दांपत्य जीवन में सामंजस्य',
    comment:
      'नमूना समीक्षा: घर व रिश्तों में तनाव के समय बहुत व्यावहारिक और सरल सुझाव मिले जिन्हें रोज़मर्रा की ज़िंदगी में अपनाना आसान है।',
    createdAt: '2026-12-04',
    isSample: true,
  },
  {
    id: 'sample-pa-uk-9',
    name: 'ਗੁਰਲੀਨ ਕੌਰ',
    city: 'Birmingham',
    country: 'UK',
    language: 'pa',
    rating: 5,
    topic: 'ਪ੍ਰੇਮ ਵਿਆਹ ਤੇ ਪਰਿਵਾਰ',
    comment:
      'ਨਮੂਨਾ ਸਮੀਖਿਆ: ਮਨ ਦੇ ਸਾਰੇ ਸਵਾਲ ਬੇਝਿਜਕ ਪੁੱਛ ਸਕੀ। ਸਾਰੀ ਗੱਲਬਾਤ ਪੰਜਾਬੀ ਤੇ ਹਿੰਦੀ ਵਿੱਚ ਆਸਾਨੀ ਨਾਲ ਸਮਝਾਈ ਗਈ।',
    createdAt: '2026-12-02',
    isSample: true,
  },
  {
    id: 'sample-en-ae-10',
    name: 'Nisha R.',
    city: 'Dubai',
    country: 'UAE',
    language: 'en',
    rating: 5,
    topic: '2027 Year-Ahead Guidance',
    comment:
      'Sample preview: Calm, thoughtful, and completely confidential. Helped me map out my priorities for the coming year with grounded clarity.',
    createdAt: '2026-11-30',
    isSample: true,
  },
];
