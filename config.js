/* =========================================================
   TUMCHI MAHITI FAKT YA EKACH FILE MADHE BADLA
   (Change only this file: your name, skills, work, links)
   ========================================================= */
window.CONFIG = {
  name: "Priya Kanthe",
  role: "Marathi & Hindi AI Language Specialist",
  tagline: "I help AI companies build better Marathi and Hindi language models through careful evaluation, annotation and data collection.",
  location: "Mumbai, India · remote, works with clients worldwide",
  available: "Available for new projects",

  // Text on the 3D laptop screen (2 short lines + button)
  screen: ["Marathi & Hindi", "AI data, done right.", "Hire me"],
  // Letters on the floating 3D tiles
  letters: ["म", "अ", "ह", "क", "श्र"],

  // Big numbers under the top section (keep them true!)
  stats: [
    { num: "3", label: "AI training projects completed" },
    { num: "2", label: "Languages: Marathi native, Hindi professional" },
    { num: "2025", label: "Working on AI data since" },
    { num: "B.Sc. IT", label: "University of Mumbai, 2026" }
  ],

  about:
    "I'm a B.Sc. IT graduate and a native Marathi speaker with professional Hindi. I have worked as a Marathi LLM Trainer and on AI data collection, audio evaluation and annotation projects. I review content for accuracy, grammar, fluency and naturalness, follow detailed guidelines closely, and deliver consistent, on-time work.",

  // pct = how full the bar is (0-100)
  languages: [
    { name: "Marathi", level: "Native", pct: 100 },
    { name: "Hindi", level: "Professional", pct: 85 },
    { name: "Hinglish", level: "Fluent", pct: 85 },
    { name: "English", level: "Intermediate", pct: 60 }
  ],

  skills: [
    "LLM response evaluation", "Translation evaluation", "Audio evaluation", "Data annotation",
    "AI data collection", "Language quality review", "Internet research", "MS Excel & Word", "Basic Python"
  ],

  servicesTitle: "How I can help your AI project",
  services: [
    { title: "LLM response evaluation", text: "Rate and compare AI answers in Marathi or Hindi, with written error notes and corrected versions.", price: "from $10/hour" },
    { title: "Translation review", text: "Check English ↔ Marathi/Hindi translations for meaning, grammar and natural tone.", price: "from $10/hour" },
    { title: "Audio & speech tasks", text: "Evaluate, transcribe or record Marathi and Hindi speech data for AI training.", price: "from $8/hour" },
    { title: "Simple websites", text: "Business websites and landing pages in English or Marathi, mobile-friendly.", price: "from $50" },
    { title: "Data annotation", text: "Label and quality-check text and audio data following your project guidelines.", price: "from $8/hour" }
  ],

  // A sample of how you review an AI answer
  sample: {
    title: "How I review an AI answer",
    note: "Sample made for this portfolio.",
    prompt: "Write a short New Year greeting in Marathi for a shop's customers.",
    before: "आमच्या सर्व ग्राहकांना नविन वर्षाच्या हार्दिक शुभेछा! तुम्ही आमच्यावर ठेवलेला विश्वास साठी धन्यवाद. आम्ही येणाऱ्या वर्षात सुद्धा तुमची सेवा करत राहू.",
    after: "आमच्या सर्व ग्राहकांना नवीन वर्षाच्या हार्दिक शुभेच्छा! तुम्ही आमच्यावर ठेवलेल्या विश्वासाबद्दल मनःपूर्वक धन्यवाद. येणाऱ्या वर्षातही आम्ही तुमच्या सेवेत तत्पर राहू.",
    scoreBefore: 3, scoreAfter: 7, scoreMax: 7,
    fixes: [
      { wrong: "नविन", right: "नवीन", why: "Spelling: needs the long ई." },
      { wrong: "शुभेछा", right: "शुभेच्छा", why: "Spelling: the conjunct च्छ is missing." },
      { wrong: "ठेवलेला विश्वास साठी", right: "ठेवलेल्या विश्वासाबद्दल मनःपूर्वक", why: "Grammar: wrong case form; बद्दल is the natural word for thanking." },
      { wrong: "आम्ही येणाऱ्या वर्षात सुद्धा तुमची सेवा करत राहू", right: "येणाऱ्या वर्षातही आम्ही तुमच्या सेवेत तत्पर राहू", why: "Naturalness: reads like a translation; rewritten in a polite business tone." }
    ]
  },

  websitesTitle: "Website samples",
  websitesNote: "Demo websites for fictional businesses, made as portfolio samples.",
  websites: [
    { title: "Godva Mithai", type: "Marathi business website", look: "mithai", link: "samples/mithai/index.html",
      text: "A fully Marathi website for a traditional sweet shop: menu with prices, festival offer, shop timings and an order form." },
    { title: "Sunrise Flow Yoga", type: "Landing page", look: "yoga", link: "samples/yoga/index.html",
      text: "A landing page for an online yoga class: weekly schedule, pricing plans, FAQ and a free-trial sign-up form." }
  ],

  workTitle: "Experience",
  experience: [
    { year: "2026", title: "LLM Trainer (Marathi)", org: "Welo Data · Remote",
      points: ["Evaluated and compared AI-generated Marathi responses.", "Found grammar, spelling, formatting and naturalness errors.", "Wrote error analyses with corrected versions and justifications.", "Rated outputs against detailed rubrics: legal, exam, real estate and business content."] },
    { year: "2025", title: "AI Data Collection & Annotation", org: "Freelance · Remote",
      points: ["AI data collection, audio evaluation and annotation tasks.", "Reviewed Marathi and Hindi content for grammar, fluency and accuracy."] },
    { year: "2025", title: "AI Data Collection Contributor", org: "CrowdGen · Remote",
      points: ["Multilingual audio and speech tasks for AI training datasets.", "Quality checks and annotation support."] }
  ],

  stepsTitle: "How we work together",
  steps: [
    { title: "Share", text: "You send the task, guidelines and deadline." },
    { title: "Sample", text: "I complete a small sample so you can check quality." },
    { title: "Deliver", text: "I finish the full task on time, following your rubric." },
    { title: "Improve", text: "I apply your feedback to keep quality consistent." }
  ],

  contactTitle: "Need Marathi or Hindi language data?",
  contactText: "Tell me about your project. I usually reply within 24 hours.",

  // Links. Leave "" to hide a button.
  links: {
    upwork: "",
    github: "https://github.com/priyakanthe01-prog",
    linkedin: ""
  },
  email: "priyakanthe01@gmail.com"
};
