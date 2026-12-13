(function () {
  'use strict';
  var YT = 'https://youtube.com/@bhuv1nation?si=a0fhy65wFQA2UdaK';
  var IG = 'https://www.instagram.com/bhuv1nation/';
  var FORM = 'https://formspree.io/f/xbdnjvaw';
  var EMAIL = 'bhuv1nation@gmail.com';

  var CATS = {
    'inspires': { slug: 'inspires', en: ['Inspires', 'Stories of extraordinary people, unsung heroes, sacrifices and inspiring lives.', 'Stories of extraordinary people.'], kn: ['ಇನ್ಸ್‌ಪೈರ್ಸ್', 'ಅಸಾಧಾರಣ ವ್ಯಕ್ತಿಗಳು, ಅಜ್ಞಾತ ವೀರರು, ತ್ಯಾಗ ಮತ್ತು ಸ್ಫೂರ್ತಿದಾಯಕ ಬದುಕಿನ ಕಥೆಗಳು.', 'ಅಸಾಧಾರಣ ವ್ಯಕ್ತಿಗಳ ಕಥೆಗಳು.'], bg: 'radial-gradient(circle at 30% 20%,#7a5a2a,#1a1a1c 70%)' },
    'decoded': { slug: 'decoded', en: ['Decoded', 'Explaining social issues, public systems, economics, infrastructure and everyday realities.', 'Explaining the systems around us.'], kn: ['ಡಿಕೋಡೆಡ್', 'ಸಾಮಾಜಿಕ ಸಮಸ್ಯೆಗಳು, ಸಾರ್ವಜನಿಕ ವ್ಯವಸ್ಥೆಗಳು, ಅರ್ಥಶಾಸ್ತ್ರ ಮತ್ತು ದಿನನಿತ್ಯದ ವಾಸ್ತವಗಳ ವಿವರಣೆ.', 'ನಮ್ಮ ಸುತ್ತಲಿನ ವ್ಯವಸ್ಥೆಗಳ ವಿವರಣೆ.'], bg: 'radial-gradient(circle at 70% 20%,#2c4a5e,#141416 70%)' },
    'behind-the-scenes': { slug: 'behind-the-scenes', en: ['Behind The Scenes', 'Exploring the people and processes working behind our everyday lives.', 'The people behind everyday life.'], kn: ['ಬಿಹೈಂಡ್ ದ ಸೀನ್ಸ್', 'ನಮ್ಮ ದೈನಂದಿನ ಬದುಕಿನ ಹಿಂದೆ ಕೆಲಸ ಮಾಡುವ ಜನ ಮತ್ತು ಪ್ರಕ್ರಿಯೆಗಳ ಅನ್ವೇಷಣೆ.', 'ದೈನಂದಿನ ಬದುಕಿನ ಹಿಂದಿನ ಜನ.'], bg: 'radial-gradient(circle at 50% 10%,#8a4b1f,#151517 70%)' },
    'explores': { slug: 'explores', en: ['Explores', 'Unexplored places, history, discoveries and untold stories of Karnataka and beyond.', 'Discover places, history and more.'], kn: ['ಎಕ್ಸ್‌ಪ್ಲೋರ್ಸ್', 'ಕರ್ನಾಟಕ ಮತ್ತು ಅದರಾಚೆಗಿನ ಅನ್ವೇಷಿಸದ ಸ್ಥಳಗಳು, ಇತಿಹಾಸ, ಆವಿಷ್ಕಾರಗಳು ಮತ್ತು ಹೇಳದ ಕಥೆಗಳು.', 'ಸ್ಥಳಗಳು, ಇತಿಹಾಸ ಮತ್ತು ಇನ್ನಷ್ಟು.'], bg: 'radial-gradient(circle at 20% 80%,#3f5a3a,#141416 70%)' }
  };
  var ORDER = ['inspires', 'decoded', 'behind-the-scenes', 'explores'];

  var T = {
    en: {
      home: 'Home', stories: 'Stories', promote: 'Promotions', about: 'About', contact: 'Contact', submit: 'Submit a Story',
      search: 'Search', searchPh: 'Search stories, places, people…', noRes: 'Nothing found.',
      hTag: 'Independent documentary media · Karnataka',
      h1a: 'Look beyond.', h1b: 'Question everything.', h1c: 'Understand the truth.',
      hSub: 'An independent storytelling platform. Untold stories, inspiring people, social realities and unexplored places.',
      explore: 'Explore Our Stories', scroll: 'Scroll to explore',
      catsT: 'Explore our categories', latest: 'Latest documentaries', featured: 'Featured story', viewAll: 'View all',
      watch: 'Watch now', watchFilm: 'Watch the film', empty: 'No stories here yet.', all: 'All',
      bandT: 'Have a story? Tell Bhuv1Nation.', bandP: 'Know someone inspiring? An untold story? A place worth exploring? Let us know.',
      subscribe: 'Subscribe to our YouTube channel', follow: 'Follow us', grow: "Let's grow together",
      story: 'The story', facts: 'Key facts', refs: 'References', photos: 'Photographs', related: 'Related stories',
      share: 'Share', copy: 'Copy link', copied: 'Link copied', play: 'Play video',
      pStories: 'Stories', pStoriesP: 'Every documentary, in one place.',
      aboutEy: 'About Bhuv1Nation', aboutH: 'Stories the mainstream often misses.',
      aboutP1: 'Bhuv1Nation is an independent storytelling and documentary platform from Karnataka. We go where the cameras usually do not: to the people, places and systems that shape everyday life.',
      aboutP2: 'We believe a good story can inspire, inform and hold up a mirror. Every film starts with a question and ends with understanding.',
      mission: 'Our mission', quote: 'Look beyond. Question everything. Understand the truth.',
      founder: 'The founder',
      founderP: 'Bhuvan started Bhuv1Nation to tell the stories he kept noticing were missing: the sweepers who keep a city alive, the traditions that survive quietly, the systems nobody explains. This site is the home for that work.',
      pillars: 'What we make',
      cTitle: 'Contact & collaboration', cSub: 'Partnerships, press, ideas or a story we should tell.',
      collabH: 'Collaborate', collabP: 'Brands, institutions and fellow creators.',
      sH: 'Submit a story', sP: 'An inspiring person, an untold story, a place worth exploring.',
      name: 'Name', email: 'Email', org: 'Organisation (optional)', msg: 'Message', send: 'Send message',
      sTitle: 'Story title', sWho: 'Who or where is it about?', sLoc: 'Location', sDesc: 'Tell us the story', sContact: 'Phone or other contact (optional)', sSend: 'Submit story',
      sending: 'Sending…', sent: 'Thank you. We have received it.', fail: 'Could not send. Please email us directly at ' + EMAIL,
      promoH: 'Partner with Bhuv1Nation', promoSub: 'Put your brand inside stories people actually watch, trust and share.',
      offerT: 'What we offer',
      pr1t: 'Documentary sponsorship', pr1d: 'Support a full-length film. Your brand is credited up front, with no interference in the story.',
      pr2t: 'Branded story', pr2d: 'A story made with your brand at its centre, told in our documentary style and shot to cinema standards.',
      pr3t: 'YouTube and Instagram', pr3d: 'Integrations, shout-outs, reels and community posts across our channels.',
      pr4t: 'Events and campaigns', pr4d: 'On-ground coverage of launches, festivals, social drives and local initiatives.',
      howT: 'How it works', st1t: 'Brief', st1d: 'Tell us about your brand, your goal and your timeline.', st2t: 'Concept', st2d: 'We propose a story or format that fits both your goal and our audience.', st3t: 'Publish and report', st3d: 'We produce, publish and share the results with you.',
      stdT: 'Our standards', stdP: 'We stay editorially independent. We only partner with brands that fit our stories, and every sponsored piece is clearly disclosed to viewers.',
      promoFormH: 'Start a promotion enquiry', promoFormP: 'Tell us what you have in mind. We reply by email.',
      fBrand: 'Brand or organisation', fType: 'What are you interested in?', fBudget: 'Budget range (optional)',
      t1: 'Documentary sponsorship', t2: 'Branded story', t3: 'YouTube / Instagram promotion', t4: 'Event or campaign coverage', t5: 'Something else',
      pSend: 'Send enquiry',
      rights: '© 2026 Bhuv1Nation. All rights reserved.', privacy: 'Privacy Policy', terms: 'Terms of Service',
      fAbout: 'An independent storytelling and documentary platform from Karnataka.', fExplore: 'Explore', fConnect: 'Connect'
    },
    kn: {
      home: 'ಮುಖಪುಟ', stories: 'ಕಥೆಗಳು', promote: 'ಪ್ರಚಾರ', about: 'ನಮ್ಮ ಬಗ್ಗೆ', contact: 'ಸಂಪರ್ಕ', submit: 'ಕಥೆ ಕಳುಹಿಸಿ',
      search: 'ಹುಡುಕಿ', searchPh: 'ಕಥೆಗಳು, ಸ್ಥಳಗಳು, ವ್ಯಕ್ತಿಗಳನ್ನು ಹುಡುಕಿ…', noRes: 'ಏನೂ ಸಿಗಲಿಲ್ಲ.',
      hTag: 'ಸ್ವತಂತ್ರ ಡಾಕ್ಯುಮೆಂಟರಿ ಮಾಧ್ಯಮ · ಕರ್ನಾಟಕ',
      h1a: 'ಆಚೆ ನೋಡಿ.', h1b: 'ಎಲ್ಲವನ್ನೂ ಪ್ರಶ್ನಿಸಿ.', h1c: 'ಸತ್ಯವನ್ನು ಅರಿಯಿರಿ.',
      hSub: 'ಸ್ವತಂತ್ರ ಕಥಾ ವೇದಿಕೆ. ಹೇಳದ ಕಥೆಗಳು, ಸ್ಫೂರ್ತಿದಾಯಕ ಜನ, ಸಾಮಾಜಿಕ ವಾಸ್ತವಗಳು ಮತ್ತು ಅನ್ವೇಷಿಸದ ಸ್ಥಳಗಳು.',
      explore: 'ನಮ್ಮ ಕಥೆಗಳನ್ನು ನೋಡಿ', scroll: 'ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
      catsT: 'ನಮ್ಮ ವಿಭಾಗಗಳು', latest: 'ಇತ್ತೀಚಿನ ಡಾಕ್ಯುಮೆಂಟರಿಗಳು', featured: 'ವಿಶೇಷ ಕಥೆ', viewAll: 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ',
      watch: 'ಈಗ ನೋಡಿ', watchFilm: 'ಚಿತ್ರ ನೋಡಿ', empty: 'ಇಲ್ಲಿ ಇನ್ನೂ ಕಥೆಗಳಿಲ್ಲ.', all: 'ಎಲ್ಲಾ',
      bandT: 'ನಿಮ್ಮ ಬಳಿ ಕಥೆ ಇದೆಯೇ? Bhuv1Nation ಗೆ ಹೇಳಿ.', bandP: 'ಸ್ಫೂರ್ತಿದಾಯಕ ವ್ಯಕ್ತಿ, ಹೇಳದ ಕಥೆ ಅಥವಾ ನೋಡಲೇಬೇಕಾದ ಸ್ಥಳ ಗೊತ್ತೇ? ನಮಗೆ ತಿಳಿಸಿ.',
      subscribe: 'ನಮ್ಮ YouTube ಚಾನೆಲ್ ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ', follow: 'ಫಾಲೋ ಮಾಡಿ', grow: 'ಒಟ್ಟಾಗಿ ಬೆಳೆಯೋಣ',
      story: 'ಕಥೆ', facts: 'ಪ್ರಮುಖ ಅಂಶಗಳು', refs: 'ಆಧಾರಗಳು', photos: 'ಛಾಯಾಚಿತ್ರಗಳು', related: 'ಸಂಬಂಧಿತ ಕಥೆಗಳು',
      share: 'ಹಂಚಿಕೊಳ್ಳಿ', copy: 'ಲಿಂಕ್ ನಕಲಿಸಿ', copied: 'ಲಿಂಕ್ ನಕಲಾಯಿತು', play: 'ವೀಡಿಯೊ ಪ್ಲೇ ಮಾಡಿ',
      pStories: 'ಕಥೆಗಳು', pStoriesP: 'ಎಲ್ಲಾ ಡಾಕ್ಯುಮೆಂಟರಿಗಳು ಒಂದೇ ಕಡೆ.',
      aboutEy: 'Bhuv1Nation ಬಗ್ಗೆ', aboutH: 'ಮುಖ್ಯವಾಹಿನಿ ಕಡೆಗಣಿಸುವ ಕಥೆಗಳು.',
      aboutP1: 'Bhuv1Nation ಕರ್ನಾಟಕದ ಸ್ವತಂತ್ರ ಕಥಾ ಮತ್ತು ಡಾಕ್ಯುಮೆಂಟರಿ ವೇದಿಕೆ. ಕ್ಯಾಮೆರಾಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಹೋಗದ ಕಡೆ, ದೈನಂದಿನ ಬದುಕನ್ನು ರೂಪಿಸುವ ಜನ, ಸ್ಥಳ ಮತ್ತು ವ್ಯವಸ್ಥೆಗಳ ಬಳಿ ನಾವು ಹೋಗುತ್ತೇವೆ.',
      aboutP2: 'ಒಳ್ಳೆಯ ಕಥೆ ಸ್ಫೂರ್ತಿ ನೀಡುತ್ತದೆ, ತಿಳಿವಳಿಕೆ ನೀಡುತ್ತದೆ ಮತ್ತು ಕನ್ನಡಿ ಹಿಡಿಯುತ್ತದೆ ಎಂದು ನಾವು ನಂಬುತ್ತೇವೆ. ಪ್ರತಿ ಚಿತ್ರ ಒಂದು ಪ್ರಶ್ನೆಯಿಂದ ಶುರುವಾಗಿ ಅರಿವಿನಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.',
      mission: 'ನಮ್ಮ ಧ್ಯೇಯ', quote: 'ಆಚೆ ನೋಡಿ. ಎಲ್ಲವನ್ನೂ ಪ್ರಶ್ನಿಸಿ. ಸತ್ಯವನ್ನು ಅರಿಯಿರಿ.',
      founder: 'ಸಂಸ್ಥಾಪಕ',
      founderP: 'ಭುವನ್ ಅವರು ಕಾಣೆಯಾಗಿದ್ದ ಕಥೆಗಳನ್ನು ಹೇಳಲು Bhuv1Nation ಆರಂಭಿಸಿದರು: ನಗರವನ್ನು ಜೀವಂತವಾಗಿಡುವ ಪೌರಕಾರ್ಮಿಕರು, ಮೌನವಾಗಿ ಉಳಿದಿರುವ ಸಂಪ್ರದಾಯಗಳು, ಯಾರೂ ವಿವರಿಸದ ವ್ಯವಸ್ಥೆಗಳು. ಆ ಕೆಲಸದ ಮನೆ ಈ ತಾಣ.',
      pillars: 'ನಾವು ಮಾಡುವುದು',
      cTitle: 'ಸಂಪರ್ಕ ಮತ್ತು ಸಹಯೋಗ', cSub: 'ಪಾಲುದಾರಿಕೆ, ಮಾಧ್ಯಮ, ಸಲಹೆ ಅಥವಾ ನಾವು ಹೇಳಬೇಕಾದ ಕಥೆ.',
      collabH: 'ಸಹಯೋಗ', collabP: 'ಬ್ರಾಂಡ್‌ಗಳು, ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಸಹ ಕ್ರಿಯೇಟರ್‌ಗಳು.',
      sH: 'ಕಥೆ ಕಳುಹಿಸಿ', sP: 'ಸ್ಫೂರ್ತಿದಾಯಕ ವ್ಯಕ್ತಿ, ಹೇಳದ ಕಥೆ, ನೋಡಲೇಬೇಕಾದ ಸ್ಥಳ.',
      name: 'ಹೆಸರು', email: 'ಇಮೇಲ್', org: 'ಸಂಸ್ಥೆ (ಐಚ್ಛಿಕ)', msg: 'ಸಂದೇಶ', send: 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
      sTitle: 'ಕಥೆಯ ಶೀರ್ಷಿಕೆ', sWho: 'ಯಾರ ಬಗ್ಗೆ / ಎಲ್ಲಿಯದು?', sLoc: 'ಸ್ಥಳ', sDesc: 'ಕಥೆಯನ್ನು ತಿಳಿಸಿ', sContact: 'ಫೋನ್ ಅಥವಾ ಇತರ ಸಂಪರ್ಕ (ಐಚ್ಛಿಕ)', sSend: 'ಕಥೆ ಕಳುಹಿಸಿ',
      sending: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…', sent: 'ಧನ್ಯವಾದಗಳು. ನಮಗೆ ತಲುಪಿದೆ.', fail: 'ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ' + EMAIL + ' ಗೆ ಇಮೇಲ್ ಮಾಡಿ',
      promoH: 'Bhuv1Nation ಜೊತೆ ಪಾಲುದಾರರಾಗಿ', promoSub: 'ಜನ ನಿಜವಾಗಿ ನೋಡುವ, ನಂಬುವ ಮತ್ತು ಹಂಚಿಕೊಳ್ಳುವ ಕಥೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಬ್ರಾಂಡ್ ಇರಲಿ.',
      offerT: 'ನಾವು ನೀಡುವುದು',
      pr1t: 'ಡಾಕ್ಯುಮೆಂಟರಿ ಪ್ರಾಯೋಜಕತ್ವ', pr1d: 'ಪೂರ್ಣ ಉದ್ದದ ಚಿತ್ರಕ್ಕೆ ಬೆಂಬಲ ನೀಡಿ. ನಿಮ್ಮ ಬ್ರಾಂಡ್‌ಗೆ ಆರಂಭದಲ್ಲೇ ಮನ್ನಣೆ, ಕಥೆಯಲ್ಲಿ ಯಾವುದೇ ಹಸ್ತಕ್ಷೇಪವಿಲ್ಲ.',
      pr2t: 'ಬ್ರಾಂಡೆಡ್ ಕಥೆ', pr2d: 'ನಿಮ್ಮ ಬ್ರಾಂಡ್ ಕೇಂದ್ರವಾಗಿರುವ ಕಥೆ, ನಮ್ಮ ಡಾಕ್ಯುಮೆಂಟರಿ ಶೈಲಿಯಲ್ಲಿ, ಸಿನಿಮಾ ಗುಣಮಟ್ಟದಲ್ಲಿ.',
      pr3t: 'YouTube ಮತ್ತು Instagram', pr3d: 'ನಮ್ಮ ಚಾನೆಲ್‌ಗಳಲ್ಲಿ ಇಂಟಿಗ್ರೇಷನ್, ಶೌಟ್‌ಔಟ್, ರೀಲ್ಸ್ ಮತ್ತು ಕಮ್ಯೂನಿಟಿ ಪೋಸ್ಟ್‌ಗಳು.',
      pr4t: 'ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ಅಭಿಯಾನ', pr4d: 'ಬಿಡುಗಡೆ, ಉತ್ಸವ, ಸಾಮಾಜಿಕ ಅಭಿಯಾನ ಮತ್ತು ಸ್ಥಳೀಯ ಉಪಕ್ರಮಗಳ ನೇರ ಕವರೇಜ್.',
      howT: 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ', st1t: 'ಬ್ರೀಫ್', st1d: 'ನಿಮ್ಮ ಬ್ರಾಂಡ್, ಗುರಿ ಮತ್ತು ಸಮಯದ ಬಗ್ಗೆ ತಿಳಿಸಿ.', st2t: 'ಕಲ್ಪನೆ', st2d: 'ನಿಮ್ಮ ಗುರಿ ಮತ್ತು ನಮ್ಮ ವೀಕ್ಷಕರಿಗೆ ಹೊಂದುವ ಕಥೆ ಅಥವಾ ಸ್ವರೂಪವನ್ನು ನಾವು ಸೂಚಿಸುತ್ತೇವೆ.', st3t: 'ಪ್ರಕಟಣೆ ಮತ್ತು ವರದಿ', st3d: 'ನಾವು ತಯಾರಿಸಿ, ಪ್ರಕಟಿಸಿ, ಫಲಿತಾಂಶಗಳನ್ನು ನಿಮ್ಮೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳುತ್ತೇವೆ.',
      stdT: 'ನಮ್ಮ ಮಾನದಂಡಗಳು', stdP: 'ನಾವು ಸಂಪಾದಕೀಯವಾಗಿ ಸ್ವತಂತ್ರರು. ನಮ್ಮ ಕಥೆಗಳಿಗೆ ಹೊಂದುವ ಬ್ರಾಂಡ್‌ಗಳ ಜೊತೆ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ, ಮತ್ತು ಪ್ರತಿಯೊಂದು ಪ್ರಾಯೋಜಿತ ವಿಷಯವನ್ನು ವೀಕ್ಷಕರಿಗೆ ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಲಾಗುತ್ತದೆ.',
      promoFormH: 'ಪ್ರಚಾರ ವಿಚಾರಣೆ ಆರಂಭಿಸಿ', promoFormP: 'ನಿಮ್ಮ ಯೋಜನೆಯನ್ನು ತಿಳಿಸಿ. ನಾವು ಇಮೇಲ್ ಮೂಲಕ ಉತ್ತರಿಸುತ್ತೇವೆ.',
      fBrand: 'ಬ್ರಾಂಡ್ ಅಥವಾ ಸಂಸ್ಥೆ', fType: 'ನಿಮಗೆ ಏನು ಬೇಕು?', fBudget: 'ಬಜೆಟ್ ವ್ಯಾಪ್ತಿ (ಐಚ್ಛಿಕ)',
      t1: 'ಡಾಕ್ಯುಮೆಂಟರಿ ಪ್ರಾಯೋಜಕತ್ವ', t2: 'ಬ್ರಾಂಡೆಡ್ ಕಥೆ', t3: 'YouTube / Instagram ಪ್ರಚಾರ', t4: 'ಕಾರ್ಯಕ್ರಮ ಅಥವಾ ಅಭಿಯಾನ ಕವರೇಜ್', t5: 'ಬೇರೆ ಏನಾದರೂ',
      pSend: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      rights: '© 2026 Bhuv1Nation. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.', privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ', terms: 'ಸೇವಾ ನಿಯಮಗಳು',
      fAbout: 'ಕರ್ನಾಟಕದ ಸ್ವತಂತ್ರ ಕಥಾ ಮತ್ತು ಡಾಕ್ಯುಮೆಂಟರಿ ವೇದಿಕೆ.', fExplore: 'ಅನ್ವೇಷಿಸಿ', fConnect: 'ಸಂಪರ್ಕಿಸಿ'
    }
  };

  var lang = 'en';
  try { lang = localStorage.getItem('b1n-lang') || ((navigator.language || '').indexOf('kn') === 0 ? 'kn' : 'en'); } catch (e) {}
  var t = function (k) { return (T[lang] && T[lang][k]) || T.en[k] || k; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pick = function (v, f) { return lang === 'kn' && v[f + '_kn'] ? v[f + '_kn'] : v[f]; };
  var catName = function (k) { return CATS[k] ? CATS[k][lang][0] : k; };
  var thumb = function (v, q) { return v.thumbnail || ('https://i.ytimg.com/vi/' + v.youtube_id + '/' + (q || 'maxresdefault') + '.jpg'); };
  var thumbFallback = "this.onerror=null;this.src=this.src.replace('maxresdefault','hqdefault')";
  var qs = new URLSearchParams(location.search);

  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c2 .6 9.4.6 9.4.6s7.4 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.5V8.5l6.3 3.5-6.3 3.5Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };

  var page = document.body.getAttribute('data-page') || 'home';
  var videos = [];

  function header() {
    var link = function (href, key, id) { return '<a href="' + href + '" class="nl' + (page === id ? ' on' : '') + '">' + t(key) + '</a>'; };
    return '<header class="site" id="hdr"><div class="wrap wide nav">' +
      '<a class="logo" href="index.html" aria-label="Bhuv1Nation"><img src="assets/avatar.jpg" alt=""><span class="nm">BHUV<b>1</b>NATION</span></a>' +
      '<nav class="links" id="links">' + link('index.html', 'home', 'home') +
      '<div class="dd"><a href="stories.html" class="nl' + (page === 'stories' ? ' on' : '') + '">' + t('stories') + '<span class="caret"></span></a><div class="dd-menu">' +
      ORDER.map(function (k) { return '<a href="stories.html?c=' + k + '" class="nl' + (qs.get('c') === k && page === 'stories' ? ' on' : '') + '">' + esc(CATS[k][lang][0]) + '</a>'; }).join('') + '</div></div>' +
      link('promotions.html', 'promote', 'promotions') + link('about.html', 'about', 'about') + link('contact.html', 'contact', 'contact') +
      '<div class="menu-foot"><a href="' + YT + '" target="_blank" rel="noopener">YouTube</a><a href="' + IG + '" target="_blank" rel="noopener">Instagram</a><a href="mailto:' + EMAIL + '">' + EMAIL + '</a></div></nav>' +
      '<div class="tools"><button class="ib" id="sBtn" aria-label="' + t('search') + '">' + ICON.search + '</button>' +
      '<div class="lang" role="group" aria-label="Language"><button data-l="en" class="' + (lang === 'en' ? 'on' : '') + '">EN</button><button data-l="kn" class="' + (lang === 'kn' ? 'on' : '') + '">ಕನ್ನಡ</button></div>' +
      '<a class="ib" href="' + YT + '" target="_blank" rel="noopener" aria-label="YouTube">' + ICON.yt + '</a>' +
      '<a class="ib" href="' + IG + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.ig + '</a>' +
      '<button class="ib burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="links"><i></i><i></i><i></i></button></div></div></header>' +
      '<div class="search" id="search" role="dialog" aria-label="' + t('search') + '"><button class="close" id="sClose" aria-label="Close">×</button><div class="wrap"><input id="sInput" type="search" placeholder="' + esc(t('searchPh')) + '" autocomplete="off"><div class="res" id="sRes"></div></div></div>';
  }

  function footer() {
    return '<section class="strip"><div class="wrap wide"><a href="' + YT + '" target="_blank" rel="noopener"><span class="yt-dot">' + ICON.play + '</span>' + t('subscribe') + '</a><span class="gold">' + t('grow') + ' ♥</span></div></section>' +
      '<footer class="site"><div class="wrap wide"><div class="fgrid"><div><a class="logo" href="index.html"><img src="assets/avatar.jpg" alt=""><span class="nm">BHUV<b>1</b>NATION</span></a><p>' + t('fAbout') + '</p></div>' +
      '<div><h4>' + t('fExplore') + '</h4>' + ORDER.map(function (k) { return '<a href="stories.html?c=' + k + '">' + esc(CATS[k][lang][0]) + '</a>'; }).join('') + '</div>' +
      '<div><h4>Bhuv1Nation</h4><a href="promotions.html">' + t('promote') + '</a><a href="about.html">' + t('about') + '</a><a href="contact.html">' + t('contact') + '</a><a href="contact.html#submit">' + t('submit') + '</a></div>' +
      '<div><h4>' + t('fConnect') + '</h4><a href="' + YT + '" target="_blank" rel="noopener">YouTube</a><a href="' + IG + '" target="_blank" rel="noopener">Instagram</a><a href="mailto:' + EMAIL + '">' + EMAIL + '</a></div></div>' +
      '<div class="fbot"><span>' + t('rights') + '</span><span>' + t('privacy') + ' · ' + t('terms') + '</span></div></div></footer>';
  }

  function card(v) {
    return '<a class="card reveal" href="watch.html?v=' + encodeURIComponent(v.slug) + '"><div class="thumb"><img loading="lazy" src="' + esc(thumb(v)) + '" onerror="' + thumbFallback + '" alt="' + esc(pick(v, 'title')) + '"><div class="play"><span>' + ICON.play + '</span></div>' + (v.duration ? '<div class="dur">' + esc(v.duration) + '</div>' : '') + '</div>' +
      '<span class="tag">Bhuv1Nation ' + esc(catName(v.category)) + '</span><h3>' + esc(pick(v, 'title')) + '</h3><p>' + esc(pick(v, 'description')) + '</p></a>';
  }

  function sorted() { return videos.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }); }

  function renderHome() {
    var el = document.getElementById('cats');
    el.innerHTML = ORDER.map(function (k) {
      var c = CATS[k], first = videos.filter(function (v) { return v.category === k; })[0];
      var bg = first ? 'background-image:url(' + thumb(first, 'hqdefault') + '),' + c.bg : 'background:' + c.bg;
      return '<a class="cat reveal" href="stories.html?c=' + k + '"><div class="bg" style="' + bg + '"></div><div class="t"><h3>Bhuv1Nation<br><em>' + esc(c[lang][0]) + '</em></h3><p>' + esc(c[lang][2]) + '</p><span class="arr">→</span></div></a>';
    }).join('');
    var list = sorted();
    var f = list.filter(function (v) { return v.featured; })[0] || list[0];
    var ft = document.getElementById('feature');
    if (f) ft.innerHTML = '<a class="reveal" href="watch.html?v=' + encodeURIComponent(f.slug) + '"><div class="thumb"><img src="' + esc(thumb(f)) + '" onerror="' + thumbFallback + '" alt=""><div class="play"><span>' + ICON.play + '</span></div></div></a>' +
      '<div class="reveal"><span class="tag" style="margin-top:0">Bhuv1Nation ' + esc(catName(f.category)) + '</span><h3>' + esc(pick(f, 'title')) + '</h3><p>' + esc(pick(f, 'description')) + '</p><a class="btn" href="watch.html?v=' + encodeURIComponent(f.slug) + '">' + t('watch') + ' →</a></div>';
    document.getElementById('latest').innerHTML = list.filter(function (v) { return v !== f; }).slice(0, 6).map(card).join('') || '';
  }

  function renderStories() {
    var c = qs.get('c');
    var cat = CATS[c];
    document.getElementById('ptitle').textContent = cat ? 'Bhuv1Nation ' + cat[lang][0] : t('pStories');
    document.getElementById('psub').textContent = cat ? cat[lang][1] : t('pStoriesP');
    document.title = (cat ? cat.en[0] : 'Stories') + ' — Bhuv1Nation';
    document.getElementById('chips').innerHTML = '<a class="chip' + (!cat ? ' on' : '') + '" href="stories.html">' + t('all') + '</a>' +
      ORDER.map(function (k) { return '<a class="chip' + (c === k ? ' on' : '') + '" href="stories.html?c=' + k + '">' + esc(CATS[k][lang][0]) + '</a>'; }).join('');
    var list = sorted().filter(function (v) { return !cat || v.category === c; });
    document.getElementById('list').innerHTML = list.map(card).join('') || '<p class="empty">' + t('empty') + '</p>';
  }

  function renderVideo() {
    var v = videos.filter(function (x) { return x.slug === qs.get('v'); })[0];
    var root = document.getElementById('video');
    if (!v) { root.innerHTML = '<div class="wrap" style="padding:160px 28px"><p class="empty">' + t('empty') + '</p><a class="btn" href="stories.html">' + t('stories') + '</a></div>'; return; }
    document.title = v.title + ' — Bhuv1Nation';
    var paras = String(pick(v, 'story') || '').split(/\n\s*\n/).filter(Boolean);
    var facts = v.facts || [], refs = v.references || [], photos = v.photos || [];
    var related = sorted().filter(function (x) { return x.slug !== v.slug; }).sort(function (a, b) { return (b.category === v.category) - (a.category === v.category); }).slice(0, 3);
    var url = location.href;
    root.innerHTML = '<section class="vhero"><div class="wrap"><div class="player" id="player"><div class="cover" id="cover" role="button" tabindex="0" aria-label="' + t('play') + '" style="background-image:url(' + esc(thumb(v)) + ')"><div class="play"><span>' + ICON.play + '</span></div></div></div></div></section>' +
      '<div class="wrap vbody"><article><a class="eyebrow" href="stories.html?c=' + esc(v.category) + '">Bhuv1Nation ' + esc(catName(v.category)) + '</a><h1>' + esc(pick(v, 'title')) + '</h1>' +
      '<div class="meta"><span>' + esc(v.date) + '</span>' + (v.duration ? '<span>' + esc(v.duration) + '</span>' : '') + '</div><p class="lede">' + esc(pick(v, 'description')) + '</p>' +
      (paras.length ? '<div class="story"><h2>' + t('story') + '</h2>' + paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' : '') +
      (photos.length ? '<h2 style="font-size:30px;margin:38px 0 16px">' + t('photos') + '</h2><div class="photos">' + photos.map(function (p) { return '<figure><img loading="lazy" src="' + esc(p.image || p) + '" alt="' + esc(p.caption || '') + '">' + (p.caption ? '<figcaption>' + esc(p.caption) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div>' : '') + '</article>' +
      '<aside class="side">' + (facts.length ? '<div class="box"><h2>' + t('facts') + '</h2><ul class="facts">' + facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' : '') +
      (refs.length ? '<div class="box refs"><h2>' + t('refs') + '</h2>' + refs.map(function (r) { return '<a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.label || r.url) + ' ↗</a>'; }).join('') + '</div>' : '') +
      '<div class="box"><h2>' + t('share') + '</h2><div class="share"><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(v.title + ' ' + url) + '">WhatsApp</a><button class="btn ghost" id="copy">' + t('copy') + '</button></div></div></aside></div>' +
      (related.length ? '<section class="s" style="padding-top:0"><div class="wrap"><div class="s-head"><h2>' + t('related') + '</h2></div><div class="grid">' + related.map(card).join('') + '</div></div></section>' : '');
    function play() { document.getElementById('player').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.youtube_id) + '?autoplay=1&rel=0" title="' + esc(v.title) + '" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; }
    var cv = document.getElementById('cover');
    cv.addEventListener('click', play);
    cv.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
    document.getElementById('copy').addEventListener('click', function () { navigator.clipboard && navigator.clipboard.writeText(url); this.textContent = t('copied'); });
  }

  function wireForms() {
    document.querySelectorAll('form[data-kind]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var note = f.querySelector('.note');
        if (f.querySelector('.hp input').value) return;
        note.className = 'note'; note.textContent = t('sending');
        var d = new FormData(f); d.delete('_gotcha'); d.append('_form', f.getAttribute('data-kind')); d.append('_subject', 'Bhuv1Nation: ' + f.getAttribute('data-kind'));
        fetch(FORM, { method: 'POST', body: d, headers: { Accept: 'application/json' } }).then(function (r) {
          if (!r.ok) throw 0; note.className = 'note ok'; note.textContent = t('sent'); f.reset();
        }).catch(function () { note.className = 'note err'; note.textContent = t('fail'); });
      });
    });
  }

  function wireChrome() {
    var h = document.getElementById('hdr');
    var onS = function () { h.classList.toggle('solid', window.scrollY > 40); }; onS(); window.addEventListener('scroll', onS, { passive: true });
    var links = document.getElementById('links'), burger = document.getElementById('burger');
    links.querySelectorAll('.nl').forEach(function (a, i) { a.style.setProperty('--i', i); });
    var setMenu = function (on) { links.classList.toggle('open', on); document.body.classList.toggle('menu-open', on); burger.setAttribute('aria-expanded', on); };
    burger.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    window.addEventListener('resize', function () { if (innerWidth > 1100) setMenu(false); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { try { localStorage.setItem('b1n-lang', b.getAttribute('data-l')); } catch (e) {} location.reload(); }); });
    var s = document.getElementById('search'), inp = document.getElementById('sInput'), res = document.getElementById('sRes');
    var open = function () { s.classList.add('open'); inp.focus(); }, close = function () { s.classList.remove('open'); };
    document.getElementById('sBtn').addEventListener('click', open);
    document.getElementById('sClose').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); setMenu(false); } if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); open(); } });
    inp.addEventListener('input', function () {
      var q = inp.value.trim().toLowerCase();
      if (!q) { res.innerHTML = ''; return; }
      var hits = videos.filter(function (v) { return [v.title, v.title_kn, v.description, v.description_kn, v.story, v.category].join(' ').toLowerCase().indexOf(q) > -1; });
      res.innerHTML = hits.map(function (v) { return '<a class="sr" href="watch.html?v=' + encodeURIComponent(v.slug) + '"><img src="' + esc(thumb(v, 'hqdefault')) + '" alt=""><div><small>' + esc(catName(v.category)) + '</small><h3>' + esc(pick(v, 'title')) + '</h3></div></a>'; }).join('') || '<p class="empty">' + t('noRes') + '</p>';
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .1 });
      var obs = function () { document.querySelectorAll('.reveal:not(.in)').forEach(function (n) { io.observe(n); }); }; obs(); window.__reveal = obs;
    } else document.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('in'); });
  }

  function init() {
    document.documentElement.lang = lang;
    document.getElementById('hdr-slot').innerHTML = header();
    document.getElementById('ftr-slot').innerHTML = footer();
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) { n.placeholder = t(n.getAttribute('data-i18n-ph')); });
    wireForms();
    fetch('data/videos.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) { videos = d.videos || []; }).catch(function () { videos = []; })
      .then(function () {
        if (page === 'home') renderHome(); else if (page === 'stories') renderStories(); else if (page === 'video') renderVideo();
        wireChrome();
      });
  }
  init();
})();
