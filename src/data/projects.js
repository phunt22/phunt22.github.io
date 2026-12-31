// Shared by the site and the static page generator, so this file stays CommonJS (like site.js).
// No object spread in either file: the production build would turn them into a mix of module types and fail.
// Order here is the order in the wheel. Longer writing lives in src/projects/writing/<id>.js.
//   art: picture width on laptop, phone page and phone wheel; ratio is height / width; round is the corner as a share of width
//   links: the first is the button, any others sit under it
const projects = [
    {
        id: 'bananza', title: 'Bananza', line: 'Multiplayer word game for the browser',
        bg: '#EAD255', text: '#171200', art: { laptop: 780, phone: 350, wheel: 350, ratio: .6296 },
        links: [['Play Bananza', 'https://playbananza.com/']],
    },
    {
        id: 'rev', title: 'REV Delivery', line: 'App for a scooter delivery startup near UW',
        bg: '#4B2D83', text: '#FFFFFF', art: { laptop: 440, phone: 280, wheel: 240, ratio: 2.158, round: .09 },
    },
    {
        id: 'ripple', title: 'Ripple', line: 'Second-hand marketplace for UW students',
        bg: '#0E6F87', text: '#FFFFFF', art: { laptop: 440, phone: 280, wheel: 240, ratio: 2.172, round: .1 },
    },
    {
        id: 'emojigen', title: 'EmojiGen', line: 'Open-source emoji generation',
        bg: '#D6ECFB', text: '#0E2333', art: { laptop: 780, phone: 350, wheel: 350, ratio: .75 },
        links: [['See the code', 'https://github.com/phunt22/emoji-gen'], ['Poster', '/assets/projects/EmojiGEN-Poster.pdf']],
    },
    {
        // Not "bingo": the game itself is served from /projects/bingo/.
        id: 'bingo-card', title: 'BINGO', line: 'A bingo card for the browser', added: '2026-12-20',
        bg: '#F6B9C6', text: '#2B0A12', art: { laptop: 540, phone: 310, wheel: 270, ratio: 1.056 },
        links: [['Play BINGO', '/projects/bingo/']],
    },
    {
        id: 'lebot', title: 'LeBot', line: 'Connect 4 agent with the personality of LeBron',
        bg: '#FDB927', text: '#2A1500', art: { laptop: 480, phone: 300, wheel: 260, ratio: 1 },
        links: [['Example game', '/assets/projects/phunt22_kinarowgame.pdf']],
    },
    {
        id: 'model-madness', title: 'Model Madness', line: 'Build a model to predict March Madness',
        bg: '#F4803A', text: '#171717', art: { laptop: 700, phone: 320, wheel: 320, ratio: .1015 },
        links: [['Visit the site', 'https://modelmadness.dev/']],
    },
    {
        id: 'alex-brandon', title: 'Alex Brandon', line: 'Portfolio for an environmental scientist',
        bg: '#DDE5DC', text: '#1C241D', art: { laptop: 780, phone: 350, wheel: 350, ratio: .625 },
        links: [['Visit the site', 'https://www.alexbrandon.co/']],
    },
    {
        id: 'shout', title: 'Shout', line: 'Anonymous reporting web app',
        bg: '#8CC4BE', text: '#14201F', art: { laptop: 700, phone: 350, wheel: 340, ratio: .749 },
        links: [['Video demo', 'https://youtu.be/74wTpJIU6AA']],
    },
    {
        id: 'meal-maker', title: 'Meal Maker', line: 'AI-powered meal suggestion app',
        bg: '#CFE3C4', text: '#16240F', art: { laptop: 700, phone: 350, wheel: 340, ratio: .75 },
        links: [['Video demo', 'https://youtu.be/ZBi613l0N6w']],
    },
    {
        id: 'snapchat-lenses', title: 'Snapchat Lenses', line: 'Six lenses, and my introduction to computer science',
        bg: '#FFFC00', text: '#141400', art: { laptop: 700, phone: 350, wheel: 340, ratio: .75 },
        links: [['My lenses', 'https://www.snapchat.com/add/whunt43']],
    },
    {
        id: 'ngram-model', title: 'ngram Model', line: 'Lightweight character prediction model',
        bg: '#E4E7EC', text: '#15181D', art: { laptop: 700, phone: 350, wheel: 340, ratio: .75 },
        links: [['Project report', '/assets/projects/nlp_final_report_formatted.pdf']],
    },
    {
        id: 'dr-bayes', title: 'Dr. Bayes', line: 'Interactive Bayesian inference visualization',
        bg: '#E9DDFB', text: '#24133F', art: { laptop: 720, phone: 340, wheel: 270, ratio: 1.111 },
        links: [['Try it', 'https://dr-bayes-41882b.pages.cs.washington.edu/'], ['Repository', 'https://gitlab.cs.washington.edu/cse442/25wi/fp/Dr.Bayes']],
    },
].map(p => Object.assign({ links: [], href: '/projects/' + p.id, image: '/assets/projects/art/' + p.id + '.webp' }, p));

module.exports = { projects };
