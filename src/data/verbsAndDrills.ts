import type { VerbConj } from '../types'

// All 14 verbs tested in Farsi Mock Exam Section 3
export const CORE_VERBS: VerbConj[] = [
  { id: 'v1', infinitive: 'نوشتن', stem: 'نوشت', meaningEn: 'to write', meaningUr: 'لکھنا', forms: { man: 'نوشتم', to: 'نوشتی', u: 'نوشت', ma: 'نوشتیم', shoma: 'نوشتید', anha: 'نوشتند' } },
  { id: 'v2', infinitive: 'دیدن', stem: 'دید', meaningEn: 'to see', meaningUr: 'دیکھنا', forms: { man: 'دیدم', to: 'دیدی', u: 'دید', ma: 'دیدیم', shoma: 'دیدید', anha: 'دیدند' } },
  { id: 'v3', infinitive: 'نوشیدن', stem: 'نوشید', meaningEn: 'to drink', meaningUr: 'پینا', forms: { man: 'نوشیدم', to: 'نوشیدی', u: 'نوشید', ma: 'نوشیدیم', shoma: 'نوشیدید', anha: 'نوشیدند' } },
  { id: 'v4', infinitive: 'شنیدن', stem: 'شنید', meaningEn: 'to hear / listen', meaningUr: 'سننا', forms: { man: 'شنیدم', to: 'شنیدی', u: 'شنید', ma: 'شنیدیم', shoma: 'شنیدید', anha: 'شنیدند' } },
  { id: 'v5', infinitive: 'خوردن', stem: 'خورد', meaningEn: 'to eat', meaningUr: 'کھانا', forms: { man: 'خوردم', to: 'خوردی', u: 'خورد', ma: 'خوردیم', shoma: 'خوردید', anha: 'خوردند' } },
  { id: 'v6', infinitive: 'رفتن', stem: 'رفت', meaningEn: 'to go', meaningUr: 'جانا', forms: { man: 'رفتم', to: 'رفتی', u: 'رفت', ma: 'رفتیم', shoma: 'رفتید', anha: 'رفتند' } },
  { id: 'v7', infinitive: 'داشتن', stem: 'داشت', meaningEn: 'to have', meaningUr: 'رکھنا / پاس ہونا', forms: { man: 'داشتم', to: 'داشتی', u: 'داشت', ma: 'داشتیم', shoma: 'داشتید', anha: 'داشتند' } },
  { id: 'v8', infinitive: 'آوردن', stem: 'آورد', meaningEn: 'to bring', meaningUr: 'لانا', forms: { man: 'آوردم', to: 'آوردی', u: 'آورد', ma: 'آوردیم', shoma: 'آوردید', anha: 'آوردند' } },
  { id: 'v9', infinitive: 'گفتن', stem: 'گفت', meaningEn: 'to say / tell', meaningUr: 'کہنا', forms: { man: 'گفتم', to: 'گفتی', u: 'گفت', ma: 'گفتیم', shoma: 'گفتید', anha: 'گفتند' } },
  { id: 'v10', infinitive: 'خواندن', stem: 'خواند', meaningEn: 'to read / study', meaningUr: 'پڑھنا', forms: { man: 'خواندم', to: 'خواندی', u: 'خواند', ma: 'خواندیم', shoma: 'خواندید', anha: 'خواندند' } },
  { id: 'v11', infinitive: 'خوابیدن', stem: 'خوابید', meaningEn: 'to sleep', meaningUr: 'سونا', forms: { man: 'خوابیدم', to: 'خوابیدی', u: 'خوابید', ma: 'خوابیدیم', shoma: 'خوابیدید', anha: 'خوابیدند' } },
  { id: 'v12', infinitive: 'خریدن', stem: 'خرید', meaningEn: 'to buy', meaningUr: 'خریدنا', forms: { man: 'خریدم', to: 'خریدی', u: 'خرید', ma: 'خریدیم', shoma: 'خریدید', anha: 'خریدند' } },
  { id: 'v13', infinitive: 'آمدن', stem: 'آمد', meaningEn: 'to come', meaningUr: 'آنا', forms: { man: 'آمدم', to: 'آمدی', u: 'آمد', ma: 'آمدیم', shoma: 'آمدید', anha: 'آمدند' } },
  { id: 'v14', infinitive: 'دادن', stem: 'داد', meaningEn: 'to give', meaningUr: 'دینا', forms: { man: 'دادم', to: 'دادی', u: 'داد', ma: 'دادیم', shoma: 'دادید', anha: 'دادند' } },
]

export const PRONOUN_LABELS = [
  { key: 'man', fa: 'مَن', en: 'I', ur: 'میں' },
  { key: 'to', fa: 'تو', en: 'You (sg.)', ur: 'تو' },
  { key: 'u', fa: 'او', en: 'He / She', ur: 'وہ (واحد)' },
  { key: 'ma', fa: 'ما', en: 'We', ur: 'ہم' },
  { key: 'shoma', fa: 'شُما', en: 'You (pl.)', ur: 'آپ / تم' },
  { key: 'anha', fa: 'آنها', en: 'They', ur: 'وہ (جمع)' },
] as const

export const ATTACHED_PRONOUN_DRILLS = [
  { prompt: 'پدرِ من', answer: 'پدرم', options: ['پدرم', 'پدرت', 'پدرش', 'پدرمان'], en: 'My father', ur: 'میرے والد' },
  { prompt: 'کیفِ تو', answer: 'کیفت', options: ['کیفم', 'کیفت', 'کیفش', 'کیفتان'], en: 'Your bag', ur: 'تمہارا بیگ' },
  { prompt: 'برادرِ او', answer: 'برادرش', options: ['برادرم', 'برادرت', 'برادرش', 'برادرشان'], en: 'His/Her brother', ur: 'اس کا بھائی' },
  { prompt: 'آموزگارِ ما', answer: 'آموزگارمان', options: ['آموزگارم', 'آموزگارتان', 'آموزگارمان', 'آموزگارشان'], en: 'Our teacher', ur: 'ہمارے استاد' },
  { prompt: 'دوستِ شما', answer: 'دوستتان', options: ['دوستمان', 'دوستتان', 'دوستشان', 'دوستت'], en: 'Your (pl.) friend', ur: 'آپ کا دوست' },
  { prompt: 'مادرِ آن‌ها', answer: 'مادرشان', options: ['مادرمان', 'مادرتان', 'مادرشان', 'مادرش'], en: 'Their mother', ur: 'ان کی والدہ' },
  { prompt: 'کتاب‌های من', answer: 'کتاب‌هایم', options: ['کتاب‌هایم', 'کتاب‌هایت', 'کتاب‌هایش', 'کتاب‌هایمان'], en: 'My books', ur: 'میری کتابیں' },
  { prompt: 'کفش‌های او', answer: 'کفش‌هایش', options: ['کفش‌هایم', 'کفش‌هایت', 'کفش‌هایش', 'کفش‌هایشان'], en: 'His/Her shoes', ur: 'اس کے جوتے' },
]

export const SINGULAR_PLURAL_DRILLS = [
  { sg: 'کتاب', pl: 'کتاب‌ها', en: 'Book → Books', ur: 'کتاب → کتابیں' },
  { sg: 'میز', pl: 'میزها', en: 'Table → Tables', ur: 'میز → میزیں' },
  { sg: 'صندلی', pl: 'صندلی‌ها', en: 'Chair → Chairs', ur: 'کرسی → کرسیاں' },
  { sg: 'دوست', pl: 'دوستان', en: 'Friend → Friends', ur: 'دوست → احباب/دوست' },
  { sg: 'دانش‌آموز', pl: 'دانش‌آموزان', en: 'Student → Students', ur: 'طالب علم → طلبہ' },
  { sg: 'برادر', pl: 'برادران', en: 'Brother → Brothers', ur: 'بھائی → بھائی (جمع)' },
  { sg: 'مرد', pl: 'مردان', en: 'Man → Men', ur: 'مرد → مرد حضرات' },
  { sg: 'آموزگار', pl: 'آموزگاران', en: 'Teacher → Teachers', ur: 'استاد → اساتذہ' },
  { sg: 'زن', pl: 'زنان', en: 'Woman → Women', ur: 'عورت → عورتیں' },
  { sg: 'مسافر', pl: 'مسافران', en: 'Traveler → Travelers', ur: 'مسافر → مسافرین' },
  { sg: 'کاغذ', pl: 'کاغذها', en: 'Paper → Papers', ur: 'کاغذ → کاغذات' },
  { sg: 'کوه', pl: 'کوه‌ها', en: 'Mountain → Mountains', ur: 'پہاڑ → پہاڑ (جمع)' },
]

export const QUESTION_WORD_DRILLS = [
  { sentence: 'کتابت ……… است؟ روی میز است.', answer: 'کجا', options: ['کجا', 'چند', 'چه وقت', 'چه کسی'], en: 'Where is your book? On the table.', ur: 'تمہاری کتاب کہاں ہے؟ میز پر۔' },
  { sentence: 'شما ……… ساله هستید؟ بیست ساله هستم.', answer: 'چند', options: ['کجا', 'چند', 'چه رنگی', 'چه کسی'], en: 'How old are you? I am 20.', ur: 'آپ کی عمر کتنی ہے؟ ۲۰ سال۔' },
  { sentence: 'امتحان ……… است؟ روز شنبه است.', answer: 'چه وقت', options: ['کجا', 'چند', 'چه وقت', 'چه رنگی'], en: 'When is the exam? On Saturday.', ur: 'امتحان کب ہے؟ ہفتے کے دن۔' },
  { sentence: 'کیفت ……… است؟ سیاه است.', answer: 'چه رنگی', options: ['کجا', 'چه وقت', 'چه رنگی', 'چه کسی'], en: 'What color is your bag? Black.', ur: 'تمہارا بیگ کس رنگ کا ہے؟ کالا۔' },
  { sentence: 'این آقا ……… است؟ پدرم است.', answer: 'چه کسی', options: ['کجا', 'چند', 'چه رنگی', 'چه کسی'], en: 'Who is this gentleman? My father.', ur: 'یہ صاحب کون ہیں؟ میرے والد۔' },
]

export const PREPOSITION_DRILLS = [
  { sentence: 'دیروز من ……… بازار رفتم.', answer: 'به', options: ['به', 'از', 'با', 'زیرِ'], en: 'Yesterday I went to the bazaar.', ur: 'کل میں بازار گیا۔' },
  { sentence: 'کتابم ……… میز است. (on)', answer: 'رویِ', options: ['رویِ', 'زیرِ', 'کنارِ', 'در'], en: 'My book is on the table.', ur: 'میری کتاب میز کے اوپر ہے۔' },
  { sentence: 'کفش‌هایم ……… تخت هستند. (under)', answer: 'زیرِ', options: ['رویِ', 'زیرِ', 'کنارِ', 'از'], en: 'My shoes are under the bed.', ur: 'میرے جوتے پلنگ کے نیچے ہیں۔' },
  { sentence: 'چراغ ……… پنجره است. (beside)', answer: 'کنارِ', options: ['رویِ', 'زیرِ', 'کنارِ', 'در'], en: 'The lamp is beside the window.', ur: 'لیمپ کھڑکی کے پاس ہے۔' },
  { sentence: 'مادرم ……… بازار آمد. (from)', answer: 'از', options: ['به', 'از', 'با', 'در'], en: 'My mother came from the bazaar.', ur: 'میری والدہ بازار سے آئیں۔' },
  { sentence: 'من ……… برادرم به مسجد رفتم.', answer: 'با', options: ['به', 'از', 'با', 'رویِ'], en: 'I went to the mosque with my brother.', ur: 'میں اپنے بھائی کے ساتھ مسجد گیا۔' },
  { sentence: 'آموزگار ……… اتاقِ درس است. (in)', answer: 'در', options: ['در', 'از', 'با', 'زیرِ'], en: 'The teacher is in the classroom.', ur: 'استاد کمرۂ جماعت میں ہیں۔' },
]

export const UNSCRAMBLE_DRILLS = [
  { words: ['است', 'کتابم', 'رویِ میز'], answer: 'کتابم رویِ میز است', en: 'My book is on the table.', ur: 'میری کتاب میز کے اوپر ہے۔' },
  { words: ['رفتیم', 'دیروز', 'ما', 'به بازار'], answer: 'ما دیروز به بازار رفتیم', en: 'Yesterday we went to the bazaar.', ur: 'ہم کل بازار گئے۔' },
  { words: ['پزشک', 'پدرم', 'است'], answer: 'پدرم پزشک است', en: 'My father is a doctor.', ur: 'میرے والد ڈاکٹر ہیں۔' },
  { words: ['نوشیدند', 'چای', 'آن‌ها'], answer: 'آن‌ها چای نوشیدند', en: 'They drank tea.', ur: 'انھوں نے چائے پی۔' },
  { words: ['است', 'کجا', 'کیفِ شما'], answer: 'کیفِ شما کجا است', en: 'Where is your bag?', ur: 'آپ کا بیگ کہاں ہے؟' },
  { words: ['خواندم', 'من', 'دیروز', 'یک کتابِ فارسی'], answer: 'من دیروز یک کتابِ فارسی خواندم', en: 'I read a Persian book yesterday.', ur: 'میں نے کل ایک فارسی کتاب پڑھی۔' },
  { words: ['چند', 'شما', 'دارید', 'برادر'], answer: 'شما چند برادر دارید', en: 'How many brothers do you have?', ur: 'آپ کے کتنے بھائی ہیں؟' },
  { words: ['خرید', 'دو کتاب', 'از بازار', 'برادرم'], answer: 'برادرم دو کتاب از بازار خرید', en: 'My brother bought two books from the market.', ur: 'میرے بھائی نے بازار سے دو کتابیں خریدیں۔' },
]
