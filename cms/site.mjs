// Suan Zen's part of the kit: which texts SPINE lists, where each one shows, and which are locked and why.
//
// SPINE changes English and Thai. This website also has Chinese, which SPINE cannot change yet, so a text that states a
// fact (a price, an age, a time, a day, a place, how many items, a dish) is locked: changed in two languages of three, the
// Chinese page would go on saying the old one. So is how booking works. Ordinary headings, labels and buttons are open, and the
// list says beside each that the Chinese page keeps its own words.
// Not listed: words only a screen reader says, and the texts of sections the website no longer shows.
import { contentSite } from './kit/content.mjs';

const C = 'src/content/';
const FACT = 'A fact that also stands on the Chinese page, which SPINE cannot change yet. Ask O2, and all three languages change together.';
const MENU = 'The menu itself, which also stands on the Chinese page. Ask O2, and all three languages change together.';
const BOOKING = 'How booking or the menu works, which the Chinese page says too. Ask O2, and all three languages change together.';
const NAME = 'The restaurant’s own name for the course.';
const FOOD = 'What the kitchen promises about allergies. The restaurant confirms any change with O2 first.';
const LEGAL = 'Privacy, cookie and copyright wording is changed by O2, together with what the website really does.';

const COURSES = { 'zen-kids': 'Zen Kids', 'zen-ichi': 'Zen Ichi', 'zen-ni': 'Zen Ni', 'zen-san': 'Zen San', 'zen-boss': 'Zen Boss', 'zen-yon': 'Zen Yon', 'zen-sweet': 'Zen Sweet' };
const both = (p) => ({ en: `/en/${p}`, th: `/th/${p}` });
const HOME = both('');

const ZH = '. English and Thai only: the Chinese page keeps its own words';
/** How many letters fit: the menu, buttons, links and the heads of the comparison. Longer words push the page apart, or (the
 *  heads of the comparison, on a phone) push the second course off the screen. */
const SHORT = [[/^dict\.nav\./, 14], [/^adviser\.compare\.(course|items|food|choice|price)$/, 16], [/^dict\.cta\.|^adviser\.(finder\.(open|back|again|view|compare)|course\.(open|copy|copied|reserve|all)|compare\.pick)$|^dict\.(ala\.askOnLine|visit\.mapHint|a11y\.toTop)$/, 30]];
/** [key, what it is, lock?, more?] for one part of the website. scope: where on the page the preview looks for it. */
const part = (tab, section, where, at, rows) => rows.map(([key, label, lock, more]) => {
  const short = SHORT.find(([re]) => re.test(key))?.[1];
  return { key, tab, section, where: where + (rows.some((r) => !r[2]) ? ZH : ''), label, paths: HOME, ...at, ...more, ...(short ? { short } : {}), ...(lock ? { lock } : {}) };
});

const HOMEPAGE = [
  ...part('Home', 'Top of the page', 'Menu page, the first words', { scope: '.advisor__head', link: '#courses' }, [
    ['adviser.label', 'Small line above the heading (the page’s main title for Google)', FACT],
    ['adviser.heading', 'Heading'],
    ['adviser.intro', 'Introduction', FACT],
  ]),
  ...part('Home', 'Who each course is for', 'Menu page, the three steps under the introduction', { scope: '.family', link: '#courses' }, [
    ['adviser.family.younger', 'First step'], ['adviser.family.teen', 'Second step'], ['adviser.family.adult', 'Third step'],
  ]),
  ...part('Home', 'Help me choose', 'Menu page, the questions behind the button', { scope: '.finder', link: '#courses' }, [
    ['adviser.finder.open', 'Button that opens the questions'],
  ]),
  // the answers are looked for among the questions only: the recommended course below them says some of the same words
  ...part('Home', 'Help me choose', 'Menu page, the questions behind the button', { scope: '.finder__q', link: '#courses' }, [
    ['finder.who.legend', 'First question'],
    ['finder.who.answers.younger.label', 'First question, answer 1'], ['finder.who.answers.younger.hint', 'First question, under answer 1', FACT],
    ['finder.who.answers.teen.label', 'First question, answer 2'], ['finder.who.answers.teen.hint', 'First question, under answer 2', FACT],
    ['finder.who.answers.adult.label', 'First question, answer 3'],
    ['finder.who.note', 'First question, the note', FACT],
    ['finder.enjoy.legend', 'Second question'],
    ['finder.enjoy.answers.beef.label', 'Second question, answer 1'], ['finder.enjoy.answers.sea.label', 'Second question, answer 2'],
    ['finder.enjoy.answers.unsure.label', 'Second question, answer 3'], ['finder.enjoy.answers.unsure.hint', 'Second question, under answer 3', FACT],
    ['finder.length.legend', 'Third question'],
    ['finder.length.answers.twelve.label', 'Third question, answer 1', FACT], ['finder.length.answers.sixteen.label', 'Third question, answer 2', FACT], ['finder.length.answers.seventeen.label', 'Third question, answer 3', FACT],
    ['finder.length.note', 'Third question, the note', FACT],
  ]),
  ...part('Home', 'Help me choose', 'Menu page, the questions behind the button', { scope: '.finder', link: '#courses' }, [
    ['adviser.finder.back', 'Back button'], ['adviser.finder.again', 'Start again button'],
    ['adviser.finder.result', 'Above the recommended course'], ['adviser.finder.also', 'Above the second suggestion'],
    ['adviser.finder.view', 'Link to the course ({course} becomes its name)'],
    ['adviser.finder.compare', 'Button to the comparison'], ['adviser.finder.compareNote', 'What the comparison shows', FACT],
  ]),
  ...part('Home', 'The courses', 'Menu page, the list of courses', { scope: '.menu', link: '#courses' }, [
    ['adviser.course.open', 'Link to a course’s own page ({course} becomes its name)'],
    ['dict.coursesSection.footnote', 'Note under the list', BOOKING],
  ]),
  ...part('Home', 'Comparison', 'Menu page, the four adult courses in a table', { scope: '.compare', link: '#compare' }, [
    ['adviser.compare.heading', 'Heading', FACT], ['adviser.compare.pick', 'Before the buttons (phone)'],
    ['adviser.compare.course', 'Table: first column'], ['adviser.compare.items', 'Table: how many items'], ['adviser.compare.food', 'Table: what it is mostly made of'],
    ['adviser.compare.choice', 'Table: what the guest chooses'], ['adviser.compare.price', 'Table: price'],
  ]),
  ...part('Home', 'À la carte', 'Menu page, under the comparison', { scope: '#alacarte', link: '#alacarte' }, [
    ['dict.ala.label', 'Small line above the heading'], ['dict.ala.heading', 'Heading'], ['dict.ala.body', 'First paragraph', FACT], ['dict.ala.pending', 'Second paragraph', BOOKING],
    ['dict.ala.served', 'Before the days it is served'], ['ala.served', 'The days it is served', FACT], ['dict.ala.askOnLine', 'Button to LINE'],
  ]),
  ...part('Contact & orders', 'Visit', 'Menu page, the last part', { scope: '#visit', link: '#visit' }, [
    ['dict.visit.label', 'Small line above the heading'], ['dict.visit.heading', 'Heading', FACT],
    ['dict.visit.hoursLabel', 'Before the opening hours'], ['dict.visit.everyday', 'The days of the first hours', FACT], ['dict.visit.lateNights', 'The days of the late hours', FACT],
    ['dict.visit.seatingsLabel', 'Before the seating times'], ['dict.visit.parkingLabel', 'Before the parking'], ['dict.visit.parkingValue', 'Parking', FACT],
    ['dict.visit.mapHint', 'Link under the map', null, { scope: '.visit__open' }],
  ]),
  ...part('Contact & orders', 'Reserve', 'The panel the Reserve button opens, on every page', { scope: '.res', link: '#visit' }, [
    ['dict.reserve.label', 'Small line at the top', null, { scope: '.res__head' }], ['dict.reserve.panelHeading', 'Heading', null, { scope: '.res h2' }], ['dict.reserve.panelBody', 'Introduction', BOOKING],
    ['adviser.course.desktopNote', 'Above the message to copy (opened from a course)', BOOKING], ['adviser.course.copy', 'Button that copies the message'], ['adviser.course.copied', 'The same button once copied'],
    ['dict.reserve.scanLabel', 'Beside the QR code'], ['dict.reserve.orCall', 'Before the phone number'],
    ['dict.reserve.seatingsNote', 'Before the seating times'], ['dict.reserve.chooseCourse', 'Before the course names'],
    ['dict.reserve.dietaryHeading', 'Before the allergy note'], ['restaurant.reservation.dietaryNote', 'Allergy note', FOOD],
    ['dict.reserve.lead', 'Last line', BOOKING],
  ]),
  ...part('Shared', 'Top of every page', 'Every page', { scope: '.hdr, .sheet' }, [
    ['dict.nav.menu', 'Menu link'], ['dict.nav.visit', 'Visit link'], ['dict.nav.reserve', 'Reserve button'],
  ]),
  ...part('Shared', 'Buttons and links', 'Menu page, the phone menu, the Reserve panel and the foot of every page', {}, [
    ['dict.cta.reserveLine', 'Button to LINE'], ['dict.cta.call', 'Link that calls the restaurant'], ['dict.cta.directions', 'Link to the map'],
    ['dict.visit.addressLabel', 'Before the address'], ['dict.visit.contactLabel', 'Before the phone and LINE'],
    ['restaurant.address.oneLine.value', 'Address', FACT],
  ]),
  ...part('Shared', 'Foot of every page', 'Every page', { scope: '.foot' }, [
    ['restaurant.name', 'The restaurant’s name', NAME.replace(' for the course', '')], ['dict.footer.tagline', 'Under the name', FACT], ['dict.footer.followUs', 'Before the social links'], ['dict.footer.rights', 'Copyright line', LEGAL], ['dict.a11y.toTop', 'Link back to the top'],
  ]),
  ...part('Shared', 'Every course', 'Each course, on the menu page and on its own page', { scope: '.menu, .coursepage', paths: both('courses/zen-kids/') }, [
    ['adviser.course.bestFor', 'Before who it is best for'], ['adviser.course.who', 'Above who it is for'], ['adviser.course.why', 'Above why choose it ({course} becomes its name)', null, { paths: both('courses/zen-ni/') }],
    ['adviser.course.reserve', 'Reserve button ({course} becomes its name)', null, { scope: '.menu, .coursepage, .finder, .res h2' }], ['adviser.course.all', 'Link back to all courses'],
  ]),
  ...part('SEO', 'Menu page', 'What Google and a shared link show', { kind: 'seo' }, [
    ['dict.meta.title', 'Title', FACT, { type: 'title' }], ['dict.meta.description', 'Description', FACT, { type: 'description' }],
  ]),
];

/** Each course: its own words, then its dishes, all of them facts. The dishes are written once, in English, for every language. */
const DISH = { alike: true };
const course = (id, texts) => {
  const at = { scope: `#course-${id}, .coursepage`, paths: both(`courses/${id}/`), link: `#course-${id}` }, keys = [...texts.keys()].filter((k) => k.startsWith(`courses.${id}.`) || k.startsWith(`advice.${id}.`));
  const say = (k) => {
    const [, , what, a, b, c] = k.split('.');
    if (what === 'name') return ['Name', NAME]; if (what === 'tag') return ['Beside the name', FACT]; if (what === 'desc') return ['Description', FACT];
    if (what === 'bestFor') return [`Best for, line ${Number(a) + 1}`, FACT]; if (what === 'who') return ['Who it is for', FACT]; if (what === 'why') return ['Why choose it', FACT];
    if (what === 'compare') return [a === 'food' ? 'In the comparison: mostly' : 'In the comparison: choices', FACT, { scope: '.compare', paths: HOME, link: '#compare' }];
    if (what === 'listLabel') return ['Above the dishes', FACT]; if (what === 'gallery') return [`Under photograph ${Number(a) + 1}`, MENU, { ...DISH, paths: HOME }];
    if (what === 'dishes') return [`Dish ${Number(a) + 1}`, MENU, DISH]; if (what === 'menus') return [b === 'label' ? `Menu ${Number(a) + 1}, its name` : `Menu ${Number(a) + 1}, piece ${Number(c) + 1}`, MENU, DISH];
    return null;   // unit, forWho: not on the page as they stand
  };
  const order = ['name', 'tag', 'desc', 'bestFor', 'who', 'why', 'compare', 'listLabel', 'gallery', 'dishes', 'menus'];
  return keys.map((k) => [k, say(k)]).filter(([, s]) => s).sort(([a], [b]) => order.indexOf(a.split('.')[2]) - order.indexOf(b.split('.')[2]))
    .flatMap(([k, [label, lock, more]]) => part('Courses', COURSES[id], `${COURSES[id]}, on the menu page and on its own page`, at, [[k, label, lock, more]]));
};
const PRIVACY = { title: 'Title', description: 'What Google shows', label: 'Small line at the top', intro: 'Introduction', updated: 'Date of the last change', gaTitle: 'Heading about cookies', contact: 'Who to ask', settings: 'Cookie settings button' };
const privacy = (texts) => [...texts.keys()].filter((k) => k.startsWith('privacy.')).flatMap((k) => {
  const [, a, i, x] = k.split('.');
  return part('Other pages', 'Privacy', 'The privacy page', { paths: both('privacy/') }, [[k, PRIVACY[a] ?? `${a === 'ga' ? 'Cookies' : 'This website'}, part ${Number(i) + 1}, ${x === 'h' ? 'heading' : 'text'}`, LEGAL]]);
});

let last = null;
export const site = contentSite({
  name: 'Suan Zen Omakase',
  url: 'https://suanzenomakase.com/',
  schema: 'suanzen.content/1',
  // the words this restaurant never uses, from the head of src/content/dictionary.ts
  forbid: [
    { re: /\b(culinary journey|indulge\w*|elevat(e|es|ed|ing)|tradition meets innovation)\b/i, say: 'a word this website never uses' },
    { re: /ดื่มด่ำ|สัมผัส|ยกระดับ|รังสรรค์|เหนือระดับ|ที่สุดแห่ง/, say: 'a word this website never uses' },
  ],
  modules: [[C + 'dictionary.ts', 'dict', 'dict'], [C + 'advisor.ts', 'advisorCopy', 'adviser'], [C + 'advisor.ts', 'finder', 'finder'], [C + 'advisor.ts', 'advice', 'advice'], [C + 'alacarte.ts', 'alaCarte', 'ala'], [C + 'courses.ts', 'courses', 'courses'], [C + 'restaurant.ts', 'restaurant', 'restaurant'], [C + 'privacy.ts', 'privacy', 'privacy']],
  pages: [{ id: 'home', en: '/en/', th: '/th/' }, ...Object.keys(COURSES).map((id) => ({ id, ...both(`courses/${id}/`) })), { id: 'privacy', ...both('privacy/') }],
  list: (texts) => (texts ? (last = [...HOMEPAGE, ...Object.keys(COURSES).flatMap((id) => course(id, texts)), ...privacy(texts)]) : last),
});
