export interface WeddingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  locationLabel: string;
  location: string;
  description?: string;
  mapUrl?: string;
  iconKey: 'music' | 'flame' | 'tent' | 'utensils' | 'heart';
}

export interface FamilyCategory {
  id: string;
  title: string;
  members: string[];
}

export interface PhoneContact {
  gujaratiDisplay: string;
  rawDigits: string;
  telHref: string;
}

export interface BusinessFirm {
  name: string;
  city: string;
}

const GUJARATI_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

/** Converts ASCII digits in a number or string into Gujarati numerals. */
export function toGujaratiDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => GUJARATI_DIGITS[Number(digit)] ?? digit);
}

/** Formats a two-digit countdown value using Gujarati numerals (e.g. "૦૯"). */
export function formatGujaratiTwoDigits(value: number): string {
  return toGujaratiDigits(String(Math.max(0, value)).padStart(2, '0'));
}

// Wedding target timestamp: 29 January 2027, 09:00 AM IST (+05:30)
export const WEDDING_TARGET_ISO = '2027-01-29T09:00:00+05:30';

export const TOP_MANTRAS: string[] = [
  '॥ શ્રી ગણેશાય નમઃ ॥',
  'શ્રી ચામુંડામા નમઃ',
  'સંવત ૨૦૮૩',
  'શાકે ૧૯૪૮',
];

export const SACRED_VERSE_LINES: string[] = [
  'રાખી તુજમાં વિશ્વાસ શુભ કાર્ય આરંભું છું,',
  'પાર પાડજે માં ચામુંડા તુજને વિનવું છું.',
];

export const COUPLE_INFO = {
  brideName: 'ચિ. શિવાનીબા',
  brideDegree: '(M.Sc, MLT)',
  connector: 'સંગે',
  groomName: 'ચિ. કરણસિંહ',
  groomDegree: '(ITI)',
  weddingDateHighlight: 'શુક્રવાર, તા. ૨૯/૦૧/૨૦૨૭',
  countdownCaption: '૨૯ જાન્યુઆરી ૨૦૨૭, સવારે ૯:૦૦ કલાકે',
};

export const FORMAL_INVITATION = {
  salutation: 'સ્નેહી સ્વજન શ્રી,',
  opening:
    'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ચામુંડા માતાજીની અસિમ કૃપાથી તેમજ રમાબાના આશીર્વાદથી અને સ્વજનોની લાગણીના સથવારે,',
  brideLinePrefix: 'પાલિતાણા નિવાસી ',
  brideParents: 'અ.સૌ. પારૂલબા તથા શ્રી રાજસિંહ માધુભાઈ બારડ',
  brideLineSuffix: 'ની સુપુત્રી',
  brideFullTitle: 'ચિ. શિવાનીબા (M.Sc, MLT)',
  marriageBridge: 'ના શુભ લગ્ન',
  groomLinePrefix: 'નવાગામ (બડેલી) નિવાસી ',
  groomParents: 'અ.સૌ. રમાબેન તથા શ્રી રમેશભાઈ રણછોડભાઈ રાઠોડ',
  groomLineSuffix: 'ના સુપુત્ર',
  groomFullTitle: 'ચિ. કરણસિંહ (ITI)',
  datePreText: 'સાથે ',
  dateBoldText: 'સંવત ૨૦૮૩ ના પોષ વદ ૮ ને શુક્રવાર તા. ૨૯/૦૧/૨૦૨૭',
  datePostText: ' ના શુભ દિને નિરધાર્યા છે.',
  closingBlessing:
    'તો આ શુભ પ્રસંગે પ્રભુતામાં પગલા પાડતા નવદંપતિને આશીર્વાદ આપવા પધારશોજી....',
};

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'geet-gunjan',
    title: '॥ ગીત ગુંજન ॥',
    date: 'તા. ૨૭/૦૧/૨૦૨૭, બુધવાર',
    time: 'રાત્રે ૮-૦૦ કલાકે',
    locationLabel: 'સ્થળ',
    location: 'આંગણિયામાં (નિવાસ સ્થાને)',
    iconKey: 'music',
  },
  {
    id: 'grah-shanti',
    title: '॥ ગ્રહ શાંતિ ॥',
    date: 'તા. ૨૮/૦૧/૨૦૨૭, ગુરુવાર',
    time: 'સવારે ૮-૦૦ કલાકે',
    locationLabel: 'સ્થળ',
    location: 'ઘરઆંગણે',
    iconKey: 'flame',
  },
  {
    id: 'mandap-muhurat',
    title: '॥ મંડપ મુહૂર્ત ॥',
    date: 'તા. ૨૮/૦૧/૨૦૨૭, ગુરુવાર',
    time: 'સવારે ૧૦-૦૦ કલાકે',
    locationLabel: 'સ્થળ',
    location: 'નિવાસ સ્થાને',
    iconKey: 'tent',
  },
  {
    id: 'bhojan-samarambh',
    title: '— ભોજન સમારંભ —',
    date: 'તા. ૨૮/૦૧/૨૦૨૭, ગુરુવાર',
    time: 'બપોરે ૧૨-૦૦ કલાકે',
    locationLabel: 'વિગત',
    location: '',
    description:
      'ચિ. શિવાનીબા ના શુભ લગ્ન પ્રસંગે યોજેલ ભોજન સમારંભમાં અમારા નિવાસ સ્થાને જમવા પધારવા અમારું ભાવભર્યું આમંત્રણ છે.',
    iconKey: 'utensils',
  },
  {
    id: 'hast-melap',
    title: '॥ હસ્ત મેળાપ ॥',
    date: 'તા. ૨૯/૦૧/૨૦૨૭, શુક્રવાર',
    time: 'સવારે ૯-૦૦ કલાકે',
    locationLabel: 'લગ્ન સ્થળ',
    location: 'નવાગામ (બડેલી)',
    mapUrl: 'https://maps.google.com/?q=Navagam+Badeli+Gujarat',
    iconKey: 'heart',
  },
];

export const EVENTS_NOTE_BANNER = '(વાસણ પ્રથા બંધ છે.)';

export const TAHUKO_VERSE = {
  title: 'ટહુકો :',
  lines: [
    'નયન મળ્યા... હૃદય મળ્યા... હસ્તમેળાપ ના ચોઘડિયા મળ્યા....',
    'સૌથી વિશેષ આપના આશીર્વાદ મળશે, હરખના તેડા ને હૈયાની પ્રીત,',
    'મારા માસીના લગ્નમાં જરૂર ને જરૂર થી આવજો ....',
  ],
  author: '— રિવ્યાંશીબા',
};

export const FAMILY_DIRECTORY: FamilyCategory[] = [
  {
    id: 'abhilashi',
    title: '॥ આપના આગમન ના અભિલાષી ॥',
    members: [
      'શ્રી છત્રપાલસિંહ રાજસિંહ બારડ',
      'શ્રી પૃથ્વીરાજસિંહ વિરમસિંહ બારડ',
      'શ્રી પૂર્વરાજસિંહ સુરસિંહ બારડ',
      'શ્રી ગજેન્દ્રસિંહ પ્રતાપસિંહ બારડ',
      'શ્રી નરેન્દ્રસિંહ પ્રવિણસિંહ બારડ',
      'શ્રી યુવરાજસિંહ પ્રવિણસિંહ બારડ',
      'શ્રી જય દિનેશભાઈ બારડ',
      'શ્રી યશ પંકજભાઈ બારડ',
      'સ્વ. મોન્ટુ જીતેન્દ્રસિંહ બારડ',
      'શ્રી ધર્મેશ જીતેન્દ્રસિંહ બારડ',
      'શ્રી સાગર ભાવેશભાઈ બારડ',
      'શ્રી ધ્રુવ ભાવેશભાઈ બારડ',
      'શ્રી મયુરસિંહ જીતેન્દ્રસિંહ બારડ',
      'શ્રી જયદેવસિંહ નિલેષભાઈ બારડ',
    ],
  },
  {
    id: 'ashish',
    title: '॥ આશિષની અભિવર્ષા ॥',
    members: [
      'સ્વ. વાલજીભાઈ અરજણભાઈ બારડ',
      'સ્વ. કાન્તાબા વાલજીભાઈ બારડ',
      'સ્વ. લધુભાઈ વાલજીભાઈ બારડ',
      'સ્વ. ગોદાવરીબા લધુભાઈ  બારડ',
      'સ્વ. નટુભાઈ વાલજીભાઈ બારડ',
      'સ્વ. જસુબા નટુભાઈ બારડ',
      'સ્વ. નાગજીભાઈ વાલજીભાઈ બારડ',
      'ગં.સ્વ. જસુબા નાગજીભાઈ બારડ',
      'સ્વ. માધુભાઈ વાલજીભાઈ બારડ',
      'ગં.સ્વ. રમાબા માધુભાઈ બારડ',
      'સ્વ. પ્રતાપભાઈ લધુભાઈ  બારડ',
      'સ્વ. પ્રવિણભાઈ લધુભાઈ  બારડ',
      'સ્વ. દિનેશભાઈ નટુભાઈ બારડ',
    ],
  },
  {
    id: 'snehadhin',
    title: '॥ લિ. સ્નેહાધિન ॥',
    members: [
      'શ્રી પંકજભાઈ નટુભાઈ બારડ',
      'શ્રી જીતેન્દ્રસિંહ નટુભાઈ બારડ',
      'શ્રી ભાવેશભાઈ નટુભાઈ બારડ',
      'શ્રી વિરમસિંહ માધુભાઈ બારડ',
      'શ્રી સુરસિંહ માધુભાઈ બારડ',
      'શ્રી જીતેન્દ્રસિંહ નાગજીભાઈ બારડ',
      'શ્રી નિલેષભાઈ નાગજીભાઈ બારડ',
    ],
  },
  {
    id: 'mosal',
    title: '॥ મોસાળ પક્ષ ॥',
    members: [
      'શ્રી મોહનભાઈ કેશવભાઈ રાઠોડ',
      'શ્રી પંકજભાઈ મોહનભાઈ રાઠોડ',
      'શ્રી કિશનભાઈ પંકજભાઈ રાઠોડ',
      'શ્રી જયભાઈ પંકજભાઈ રાઠોડ',
    ],
  },
  {
    id: 'bhanej',
    title: '॥ ભાણેજ પક્ષ ॥',
    members: [
      'શ્રી જયરાજસિંહ વસંતકુમાર મોરી',
      'શ્રી હરપાલસિંહ ભરતસિંહ યાદવ',
      'શ્રી અર્જુનસિંહ ભરતસિંહ યાદવ',
    ],
  },
  {
    id: 'ben-banevi',
    title: '॥ બેન - બનેવી ॥',
    members: [
      'અ.સૌ. હિરલબા સુરજસિંહ ગોહિલ',
      'દિયાબા, રિયાબા, નિયતીબા',
    ],
  },
];

export const VENUE_AND_CONTACT = {
  sectionTitle: '॥ શુભ સ્થળ અને સંપર્ક ॥',
  hostLabel: 'નિમંત્રક',
  hostName: 'શ્રી રાજસિંહ માધુભાઈ બારડ',
  hostAlias: '(જગાભાઈ રાજપુત)',
  hostEstate: '"સુર્યરાજ" — "રાજ ચામુંડા"',
  addressLabel: 'સરનામું',
  addressText:
    'બહારપરા, ઘેટી રોડ, પરિમલ સોસાયટીની બાજુમાં, શિવાજી સોસાયટી, પાલિતાણા, જી. ભાવનગર',
  mapsUrl:
    'https://maps.google.com/?q=Shivaji+Society+Gheti+Road+Palitana+Bhavnagar',
  mapsButtonLabel: 'નકશામાં જુઓ (Google Maps)',
  contactsLabel: 'સંપર્ક નંબર',
  phones: [
    {
      gujaratiDisplay: '૮૦૦૦૧૬૨૬૯૯',
      rawDigits: '8000162699',
      telHref: 'tel:+918000162699',
    },
    {
      gujaratiDisplay: '૯૩૨૭૮૩૪૨૮૨',
      rawDigits: '9327834282',
      telHref: 'tel:+919327834282',
    },
    {
      gujaratiDisplay: '૯૩૨૪૩૩૧૩૧૭',
      rawDigits: '9324331317',
      telHref: 'tel:+919324331317',
    },
  ] as PhoneContact[],
  firmTitle: '॥ ફર્મ ॥',
  firms: [
    { name: '"સુર્યરાજ પાન પાર્લર"', city: 'પાલિતાણા' },
    { name: '"કાઠિયાવાડી પાન પાર્લર"', city: 'અમદાવાદ' },
  ] as BusinessFirm[],
};

export const FOOTER_CONTENT = {
  respectfulNote: 'નોંધ: વાસણ પ્રથા બંધ છે.',
  closingMessage: 'આપના સ્નેહ અને આશીર્વાદની પ્રતીક્ષામાં — બારડ પરિવાર',
};

export const NAV_ITEMS = [
  { id: 'mangal-prarambh', label: 'મંગલ પ્રારંભ' },
  { id: 'nimantran', label: 'નિમંત્રણ' },
  { id: 'prasango', label: 'પ્રસંગો' },
  { id: 'tahuko', label: 'ટહુકો' },
  { id: 'parivar', label: 'પરિવાર' },
  { id: 'sampark', label: 'સ્થળ-સંપર્ક' },
];
