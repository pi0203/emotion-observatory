import type { Messages } from "./messages.ko";

/**
 * English wording for the app. Stage C of docs/I18N_PLAN.md.
 *
 * STATUS: reviewed. Written new for English readers, not translated line by line;
 * the safety and principle sentences keep the Korean meaning. The owner read it
 * side by side with the Korean (the review sheet of 2026-10-19, which also held
 * the content in data/*.en.json) and opened English on 2026-10-19 ("열어줘").
 * Setting `reviewStatus` back to "draft" closes /en in production again.
 *
 * Same format as the Korean file: `{name}` is a parameter, `\n` a line break,
 * `<b>...</b>` emphasis. English needs no particle placeholders, so a message
 * may use fewer parameters than its Korean twin, never others.
 *
 * Words in `emotion.escapes` and `coach.escapes` are stored in records as the
 * user picked them, so an English record keeps these English words.
 */
export const reviewStatus: "draft" | "reviewed" = "reviewed";

/**
 * Wording that exists only in English, outside the shared Messages shape, so
 * the Korean file needs no matching key and the Korean screen cannot show it.
 * `tagline` sits under the app name (owner's choice, candidate A, 2026-10-11);
 * where it is drawn is decided when English is switched on (docs/I18N_PLAN.md).
 */
export const enOnly = {
  tagline: "A place to look closely at emotions we are still learning to understand.",
  /**
   * Drawn on the English crisis card right after the 119/112 line, because an
   * English reader may not be in Korea and the card lists Korean numbers only.
   * Owner's approval: 2026-10-19 ("넣어줘"). The first sentence and "call" (for
   * "contact") came from the review the same day (docs/EN_REVIEW_2026_10_19.md).
   * Korean has no such line.
   */
  outsideKorea: "All numbers on this card are for South Korea. If you are outside Korea, call your local emergency number.",
  /** In the footer, where the Korean one has 이용약관 · 개인정보 처리방침; both lead to the Korean pages (2026-11-10). */
  termsLink: "Terms",
  privacyLink: "Privacy",
  /**
   * After every English-screen link that opens a page in Korean (the homepage
   * menu's Reading, Threads and Map, the homepage itself, the brain map, the
   * terms and the policy): `short` is drawn small, `label` is read by screen
   * readers in its place. The links also carry hrefLang="ko" (2026-11-10).
   * The word list link says "(in Korean)" in its own words, so it has no mark.
   */
  koreanMark: { short: "KO", label: " (in Korean)" },
  /**
   * DRAFT, not reviewed by the owner (2026-11-10). The English of three things
   * that were on the Korean landing only: the practitioner fold, the brain map
   * line (its words are `about.atlasLead` and `about.atlasLink`, written
   * 2026-11-05 and also not reviewed) and the link to the word list. Each is
   * listed in docs/EN_REVIEW.md as 「검토 전」, and each block on the screen ends
   * with `draftNote` until the owner has read it. Same meaning as the Korean
   * (koOnly.practitioner), with nothing added except where a page is in Korean.
   */
  draftNote: "Draft, not yet reviewed by the maker.",
  practitioner: {
    summary: "For those using this in counseling or clinical training",
    lines: [
      "This is a self-observation tool for adults to use on their own. If you use it in counseling, please have the client choose and write on their own device. It was not made for someone else to fill in entries on the client’s behalf or to be used as assessment material.",
      "Nothing written here is sent anywhere off this device. If it was used on a shared device at an institution, please go to “Past entries” afterward and press “Delete all entries on this device.”",
      "When two or more people use it together, one device per person is recommended. When people choose together on one screen, it is easy to end up choosing based on the other person’s reaction rather than their own feeling.",
    ],
    mailBefore: "If any part of the word list, the wording or the safety information needs improving, please write to ",
    mailAfter: ". Please do not include client information or case details.",
    /** The word list page is in Korean only, so the link says so. */
    wordsLink: "See the word list (in Korean) →",
  },
} as const;

/**
 * English sentences waiting for the owner. English cannot be marked "reviewed"
 * while anything is listed in `keys` (tests/crisis-card.test.tsx).
 * `crisis.emergency` was reviewed with the rest on 2026-10-19, and the
 * outside-Korea sentence moved to `enOnly.outsideKorea` when the owner approved it.
 */
export const pendingReview = {
  keys: [] as readonly string[],
} as const;

export const en: Messages = {
  meta: {
    title: "Emotion Observatory",
    description: "A self-observation tool for slowly telling apart what you notice in your body, the situation, and what it meant to you.",
    shareImageAlt: "Emotion Observatory: a closer look at what you are experiencing now. A self-observation tool, not a test that guesses your emotions.",
  },
  shell: {
    skipToContent: "Skip to content",
    siteNav: "Homepage menu",
    owner: "Eunchan Joe",
    /** DRAFT, not reviewed by the owner (2026-11-17). Listed in docs/EN_REVIEW.md as 검토 전; followed by `enOnly.draftNote` in the footer. */
    aiNote: "The text on these screens was written with AI (Claude), and the maker checks it.",
    otherLanguage: "한국어",
    ground: "Background",
    groundNow: "Background: {name}",
    groundNames: { blue: "Blue", sage: "Sage", blush: "Blush", lilac: "Lilac" },
  },
  common: {
    appName: "Emotion Observatory",
    next: "Next",
    skip: "Skip",
    stop: "Stop",
    stepBack: "← Back one step",
    stepBackShort: "← Back",
    progress: "Step {step}",
    unsure: "Not sure",
    notChosen: "Nothing chosen",
    leftEmpty: "Left blank",
    backToStart: "Back to the start",
    ownWordsPlaceholder: "In my own words",
    provisionalNote: "A starter set of words · Only what you choose is kept",
    helpLink: "Where to get help",
    helpShort: "Help",
    /** The same line at the foot of the records list and of a record (2026-11-05); opens the help card. */
    helpLine: "Where to reach out when it’s hard",
    /** DRAFT, not reviewed by the owner (2026-11-12). Listed in docs/EN_REVIEW.md as 검토 전; the line is followed by `enOnly.draftNote`. */
    resultHelp: "If things are very hard right now, you don’t have to get through it alone. In Korea: Suicide Prevention Counseling Line {num109}, Mental Health Crisis Counseling Line {num1577} (24 hours). For young people, {num1388}.",
    close: "Close",
    saveFailed: "This browser is not saving this entry. Its storage may be full, or the browser may be blocking it. You can go on, but if you close this screen, this entry will not be kept. You can free up space on the past entries screen by exporting older entries to a file and then deleting them.",
    quoted: "“{value}”",
    listSeparator: ", ",
  },
  landing: {
    split: {
      word: "I feel stuck",
      tired: "Stuck because I’m worn out",
      tiredNeed: "When rest is what’s needed",
      stuck: "Stuck because the words won’t come",
      stuckNeed: "When sorting out what to say is what’s needed",
      line: "It’s fine not to know whether it feels good or bad. The spots you mark can be looked at again later.",
    },
    // same meaning as the Korean (owner kept the proposed wording, 2026-10-30)
    title: "Before you name it, keep what you feel just as it is.",
    lede: "This is not a test to get right. It takes about a minute.",
    start: "Record now",
    resume: "Continue an entry in progress",
    records: "Past entries",
    storageNote: "Entries are saved only in this browser and are not encrypted. Anyone using the same device and browser can see them, so take care on a shared device. Clearing the browser’s data removes them too.",
    storageManage: "See or delete entries",
    draftConfirm: {
      title: "You have an entry in progress",
      body: "Starting again deletes the entry in progress. You can continue it, delete it and start again, or leave it and go back.",
      resume: "Continue it",
      discard: "Delete it and start again",
      cancel: "Cancel",
    },
  },
  crisis: {
    title: "Emergency help and crisis lines",
    /** Reviewed by the owner with the rest of the English, 2026-10-19. Changed with the Korean on 2026-11-17 (「또는 누군가 다칠 것 같다면」): DRAFT again, listed in docs/EN_REVIEW.md as 검토 전, and the English card ends with `enOnly.draftNote`. */
    emergency: "If you are physically hurt or in danger right now, or someone may get hurt, call <b>119</b> (ambulance) or <b>112</b> (police) right away.",
    intro: "If you need someone to talk to, there are counseling lines in South Korea open 24 hours.",
    lifeline109: "Suicide Prevention Counseling Line (Korea) (24 hours)",
    num109: "109",
    mental1577: "Mental Health Crisis Counseling Line (Korea) (24 hours)",
    num1577: "1577-0199",
    youth1388: "Youth Counseling Line (ages 9 to 24)",
    num1388: "1388",
    /** The Korean numbers, exactly as in the Korean card (owner, 2026-10-13). No US lines. */
    href109: "tel:109",
    href1577: "tel:1577-0199",
    href1388: "tel:1388",
    num119: "119",
    num112: "112",
    href119: "tel:119",
    href112: "tel:112",
  },
  nextStep: {
    title: "Not in crisis, but hard to carry alone",
    center: "Your local mental health welfare center (정신건강복지센터) offers free counseling and screening for depression, anxiety and stress. There is one in every city, county and district, open weekdays 9:00 to 18:00. If you don’t know which one is yours, call 1577-0199 (Korea); it connects you to a center near where your phone is.",
    voucher: "With a referral from a mental health welfare center or a university counseling center, you can get up to eight sessions of professional counseling through the national counseling voucher (ask 129 in Korea). How much you pay depends on your income.",
    person: "Going to a person first, instead of writing here, is also a good choice.",
    checked: "Numbers and programs checked on the Ministry of Health and Welfare website on 2026-11-10.",
  },
  about: {
    title: "About this tool",
    what: "A self-observation tool for looking at what you are experiencing in parts: the body, the situation, what mattered, and the words for it. The quick look has two steps: tap once, then pick words that feel close. The slow look has six steps, from the body to the words.",
    stage: "This is a concept prototype: a trial version made to show an idea before research or expert review.",
    not: "It is not a medical tool or a crisis service, and it does not score or judge emotions. <b>It has not yet been shown to help people tell emotions apart better or to benefit mental health.</b>",
    refsSummary: "Six studies consulted",
    refsIntro: "How far research supports the ideas behind this app. Each study is listed with what it found and where it falls short.",
    found: "What it found",
    limit: "Limits",
    refsClosing: "<b>No study has tested this app itself yet.</b> Using it now and then for 10 to 30 seconds is far less than what people did in any study above. These studies only show where the ideas behind the app stand.",
    refsChecked: "Last checked {year}-{month}-{day}. For each study we looked again at its publication status and any correction or retraction notice on Crossref.",
    checkedOn: "Checked {year}-{month}-{day}",
    doiLink: "Source",
    // 검토 전 (not reviewed): shown on the English screen since 2026-11-10 with enOnly.draftNote after it; listed in docs/EN_REVIEW.md
    atlasLead: "Material on how the body and brain relate to emotion, including what textbooks and studies say and where they disagree, is being collected on the maker’s homepage (in Korean, a work in progress).",
    atlasLink: "Brain map",
    refs: {
      vedernikova: {
        cite: "Vedernikova, Kuppens, & Erbas (2021). From knowledge to differentiation. Frontiers in Psychology.",
        kind: "Randomized controlled trial · full text read",
        found: "120 adults spent about 15 minutes a day for 5 days reading what 12 emotions mean and the situations they arise in. Unlike a comparison group that learned geography, they told negative emotions apart more finely, and this held a month later.",
        limit: "It was measured by rating made-up situations, with the same emotions that were taught. Results on other measures such as depression were not consistent.",
      },
      widdershoven: {
        cite: "Widdershoven et al. (2019). Effect of self-monitoring through experience sampling on emotion differentiation in depression. Journal of Affective Disorders, 244.",
        kind: "Randomized trial · author manuscript read",
        found: "Among 79 people in treatment for depression, those who logged their feelings 10 times a day for 6 weeks told negative emotions apart more finely than those who did not.",
        limit: "They logged about 150 times on average and met a researcher every week. Which part of this made the difference is unknown.",
      },
      hoemann: {
        cite: "Hoemann, Barrett, & Quigley (2021). Emotional granularity increases with intensive ambulatory assessment. Frontiers in Psychology, 12.",
        kind: "No comparison group · full text read",
        found: "After 50 healthy adults logged nearly 9 times a day for about 2 weeks, they told both positive and negative emotions apart more finely.",
        limit: "With no comparison group, it is unknown whether the logging caused this. The authors also noted that paying more attention to negative experiences might increase rumination.",
      },
      fugate: {
        cite: "Fugate et al. (2026). The effects of teaching emotion words on emotional granularity, emotion regulation/dysregulation, and satisfaction with life. bioRxiv.",
        kind: "Preprint, not yet peer reviewed · full text read",
        found: "95 people learned the meaning and use of one emotion word a day for 14 days, with no clear change in telling emotions apart. It is the study closest to how this app offers words.",
        limit: "There was no step for trying the learned words on their own experience. It has not been peer reviewed yet.",
      },
      dejonckheere: {
        cite: "Dejonckheere et al. (2019). Complex affect dynamics add limited information to the prediction of psychological well-being. Nature Human Behaviour, 3(5).",
        kind: "Reanalysis of existing data from 1,777 people · preprint read",
        found: "Much of the link between telling emotions apart and depression overlapped with average mood. Once average mood was taken into account, it explained only a little more.",
        limit: "The data come from one point in time, so they say nothing about cause and effect. It means any effect of this app has to be looked at alongside average mood.",
      },
      thompson: {
        cite: "Thompson, Springstein, & Boden (2021). Gaining clarity about emotion differentiation. Social and Personality Psychology Compass, 15.",
        kind: "Review · full text read",
        found: "Common ways of measuring how finely people tell emotions apart can count feeling several emotions at once as telling them apart poorly.",
        limit: "This app treats picking several words together as natural. That is why the research measures cannot be carried over to this app as they are.",
      },
    },
    previewSummary: "What will I be asked? A preview",
    previewIntro: "You can see the screens before you start. You can press Stop on any of them, and you do not have to pick anything if nothing fits.",
    previewQuick: "Quick look, 2 steps",
    previewDeep: "Slow look, 6 steps",
    faqSummary: "Common questions",
    faq: {
      ai: {
        q: "Does AI analyze my emotions?",
        a: "No. The closing summary follows fixed rules and only restates what you chose. What you write is not sent to an AI, and no AI infers your emotions. That AI tools helped build this app is a separate matter.",
      },
      judge: {
        q: "Does it tell me what I am feeling?",
        a: "No. The app does not decide what your “real emotion” is, and it gives no score. The words are only a starting point; you pick the name or write your own.",
      },
      storage: {
        q: "Where are my entries saved?",
        // the Safari sentences were added 2026-11-01. Owner's approval of the English: 2026-11-01 ("OK") (docs/TERMS.md)
        a: "Only in the browser you are using. What you write is not sent to a server. Clearing your browser data removes your entries, and the storage is not encrypted. On the past entries screen, you can export them to a file (locked with a passphrase if you like) or delete them all. Safari may delete your entries if you don’t use this site for more than 7 days (only days you use Safari count). To keep them, export a file now and then. Voice recordings can be removed the same way.",
      },
      maker: {
        q: "Can the maker see my entries?",
        a: "No. The app sends what you write nowhere, so the maker cannot see it either. It uses no visitor analytics, ads, or tracking cookies. That said, the hosting company (Vercel) handles access logs (IP address, browser type, time), as any website’s host does; those logs contain nothing you wrote in the app.",
      },
      often: {
        q: "How often should I use it?",
        a: "There is no set number. Days without it are fine too. Research does not yet know how often it would need to be used to help.",
      },
      worse: {
        q: "What if it gets more tangled or uncomfortable?",
        a: "You can press Stop at any time. Going over things again and again can sometimes make things harder. At the last step you can also note that it felt more uncomfortable.",
      },
      body: {
        q: "What if I notice nothing in my body?",
        a: "That is fine too. You can skip the step.",
      },
      effect: {
        q: "Does it work?",
        a: "That is not known yet. Some studies found that people told emotions apart more finely after practice, but whether that helps in life, or whether this app does the same, has not been shown.",
      },
    },
  },
  whyThis: {
    summary: "Why look at an emotion more closely?",
    enough: "Often “I feel good” or “I feel bad” is enough. There is no need to look closely every time.",
    distinguish: "Sometimes, though, telling apart experiences that seem alike can help you choose what you need right now. Feeling stuck can call for rest one time, and for sorting out what you want to say another time.",
    research: "Several studies have reported that how finely people tell their emotions apart (emotional granularity) is related to emotion regulation and everyday functioning. But <b>granularity does not guarantee health, and it is not a measure of mental health.</b> Most of these studies are correlational, and none of them tested this app.",
    principle: "The aim is not to analyze in as much detail as possible, but to tell things apart <b>only as far as it helps you decide what to do now</b>.",
  },
  whyWords: {
    summary: "Is there one right name for an emotion?",
    shaped: "How we put emotions into words is shaped not only by what we feel in the body and by the situation, but also by our life experience, our language, our relationships, and our culture. The same experience can be divided and named a little differently by different people and communities.",
    notJudging: "So this app does not try to find your “real emotion.” Instead, it looks with you for words that help you understand what you are experiencing now. The words here are a <b>starting point</b>, not a complete list, and <b>writing in your own words is an ordinary choice, not an exception</b>.",
    principle: "What holds fairly widely across languages are broad directions such as <b>unpleasant–pleasant</b> and <b>low energy–high energy</b>. How the space within them is divided into words can differ between languages and cultures. So this app looks at the direction with you, and <b>you choose the name.</b>",
    deeperSummary: "A little more: what it means to say emotions are socially made",
    deeperReal: "Saying that emotions are socially constructed does not mean they are fake. In one scientific view, changes in the body and brain are real, and the emotion concepts people share and learn give those experiences meaning and function.",
    deeperMoney: "One comparison: the value of money cannot be explained by the physical properties of paper alone, yet it really works in our lives.",
    deeperOpen: "But this is <b>one theoretical position</b>, and how universal emotions are, and how much they are shaped by culture, is <b>still being studied</b>.",
  },
  affectPad: {
    top: "Energy rising",
    bottom: "Low energy",
    left: "Unpleasant",
    right: "Pleasant",
    ariaLabel: "Choose the spot closest to what you are experiencing now, between unpleasant and pleasant, and between low energy and high energy. You can also move it with the arrow keys.",
  },
  affectBands: {
    quickValence: ["Mostly unpleasant", "A little unpleasant", "In between", "A little pleasant", "Mostly pleasant"],
    quickActivation: ["Low energy", "A little low energy", "In between", "Energy rising", "Energy rising strongly"],
    valence: ["Very unpleasant", "Unpleasant", "In between", "Pleasant", "Very pleasant"],
    activation: ["Low energy", "A little low energy", "In between", "High energy", "Very high energy"],
  },
  contextSource: {
    event: "An actual event",
    memory: "A memory",
    anticipation: "Something coming up",
    thought: "A thought",
  },
  entry: {
    title: "Would you like to look\na little closer at this experience?",
    lede: "There is no hurry.\nIf it is better not to think more about it right now, you do not have to record anything.",
    observe: "I’d like to look a little closer",
    unsure: "I’m not sure",
    stop: "I’d rather stop thinking about it for now",
    resumeTitle: "You have an entry in progress",
    resumeBody: "Your earlier progress is loaded from this device.",
    resume: "Continue",
  },
  entryMini: {
    eyebrow: "A short check-in",
    title: "How is your body\nright now?",
    lede: "And would it help to think about this right now?",
    yes: "I think looking a little closer would help",
    unsure: "I’m not sure",
    no: "I don’t think it would help right now",
  },
  quickAffect: {
    basis: "As of this moment",
    step: "Quick look",
    title: "Where does your overall feeling sit right now?",
    hint: "No need to pick an exact point. Tap once wherever feels about right.",
    unknown: "Not sure yet",
  },
  words: {
    more: "Show more similar words",
    similar: "Similar words",
    mine: "My own words",
    meaningLabel: "What feeling does “{label}” carry for you right now?",
    optional: "(optional)",
    meaningPlaceholder: "You can leave this empty",
    notListed: "If a word that is not here fits better",
    add: "Add",
    startingPoint: "This is a starting point, not a complete list. Writing your own word is just as ordinary a choice.",
    beforeTitle: "If you put this feeling in your own words?",
    beforeHint: "You don’t have to write anything. The word list is there if you want to see it.",
    reveal: "Show words",
    // Waiting for the owner's approval of the English (added 2026-11-01). Not drawn on the English screen,
    // since the English vocabulary has no dictionary expressions. Kept out of `pendingReview.keys`, which
    // must stay empty while English is open (tests/crisis-card.test.tsx).
    alsoSaidAs: "Also said as",
    expressionSource: "Expressions listed in the Standard Korean Language Dictionary.",
  },
  quickCandidates: {
    basis: "Based on where you just tapped",
    step: "Possible words",
    title: "Words that might come close to what you are experiencing.",
    hint: "This is not a verdict on your emotion. You can pick several, or none if nothing fits.",
    pause: "You can leave it at this for now.",
    decline: {
      "none-close": "No word comes close",
      unsure: "Not sure",
    },
    declined: {
      "none-close": "Recorded that no word comes close. You can finish here, or take more time.",
      unsure: "Recorded that you are not sure. You can finish here, or take more time.",
    },
    finish: "Finish here",
    coach: "Look at the differences between words",
    deep: "Take a slower look",
    coachNote: "A short practice with an example situation. The words you picked stay as they are. Examples exist for only some words.",
    context: {
      label: "What happened",
      hint: "Just the event is enough. What it meant can come later, or not at all.",
    },
  },
  coach: {
    step: "Practice with an example",
    notice: "<b>This is word practice with an example situation.</b> It does not record your own experience or what you feel now, and it does not change the words you picked earlier.",
    leave: "Stop the practice and go to the summary",
    exampleZone: "Example situation",
    mineZone: "My choices",
    noSetTitle: "There is no example to compare yet.",
    noSetHint: "No example has been written for the words you picked yet.",
    appraisalHint: "What stands out in the same example can differ from person to person, and with the relationship and the situation. There is no right answer to find.",
    appraisalPickNote: "You can pick several, or none.",
    ownAppraisalLabel: "Something else you noticed in this example, in your own words",
    ownAppraisalPlaceholder: "e.g. The wait for an answer was long",
    wordsTitle: "Are there words that might fit this example?",
    wordsHint: "These words have no order and no right answer. They are not the only way to describe this example either, so writing a different word is an equally good choice.",
    recap: "What you noticed · {observations}",
    wordsGroup: "Words that might fit this example",
    ownWordLabel: "In my own words",
    ownWordPlaceholder: "e.g. Like the air going out of it",
    wordsPickNote: "You can pick several, or none.",
    noteEyebrow: "Practice with an example · A short note",
    noteTitle: "Words are not an answer key.\nThey are tools for looking.",
    noteAside: "Note",
    resultZone: "Practice result",
    observationsFromExample: "What you noticed in the example",
    observationsUnknown: "What you picked at this step",
    expressionsFromExample: "Words that might fit the example",
    expressionsUnknown: "Words picked at this step",
    footnoteFromExample: "This is the result of the example practice. It does not change the words you picked earlier and is not used in your summary.",
    footnoteUnknown: "It is not possible to tell whether this entry was saved as example practice. It does not change the words you picked earlier and is not used in your summary.",
    backToSummary: "Back to the summary",
    escapes: {
      several: "Several fit",
      none: "None of these",
      unsure: "Not sure",
    },
    appraisalEscapes: {
      none: "None of these.",
      unsure: "I’m not sure.",
    },
  },
  quickSummary: {
    eyebrow: "Quick look",
    title: "Here is what you looked at.",
    affect: "Overall feeling",
    words: "Words that came close",
    granularity: "Words looked at more closely",
    contrast: "Differences in the example situation",
    footnote: "This is not a verdict on your emotion. It is a small clue for putting what you are experiencing into words.",
    deep: "Take a slower look",
    support: "So what might you need now?",
  },
  body: {
    basis: "Only what you notice in your body right now",
    step: "Body",
    title: "First, what do you notice in your body?",
    pause: "If paying attention to your body is uncomfortable, you can stop here. What you have recorded so far is kept.",
    hint: "Before looking for a name for the emotion, start with what you can notice in your body right now. No need to change how you are sitting. What you notice in this moment is enough.",
    more: "Show other body sensations",
    customLabel: "If there is something else, you can write it",
    customPlaceholder: "e.g. Cold hands",
  },
  affect: {
    basis: "As of this moment",
    step: "Overall feeling",
    title: "Now that you have looked a little closer, where does your overall feeling sit?",
    hint: "The spot you marked in the quick look is already placed. You can leave it or move it.",
    hintFresh: "Tap once on the spot closest to how it is right now. If you are not sure, you can skip this.",
  },
  context: {
    basis: "Just the one thing that came to mind",
    step: "Situation",
    title: "What happened?",
    hint: "A few plain facts are enough.",
    placeholder: "Write what comes to mind",
    privacyHint: "You can write “a friend” or “my manager” instead of someone’s name. The entry stays on this device, and if you export it, the file contains it exactly as written.",
    sourceQuestion: "Which is this closest to?",
  },
  // the voice note (2026-11-16): new keys only, not yet reviewed with the owner
  voice: {
    open: "Record a voice note",
    notice: "Your voice stays in this browser and is never sent anywhere. Anyone using this device can play it. You can use everything without recording, and you can delete it any time.",
    start: "Start recording",
    writeOnly: "I’ll just write",
    recording: "Recording",
    stop: "Stop",
    limit: "Saved up to 3 minutes.",
    unavailable: "The microphone isn’t available, so nothing was recorded. Writing works just as well.",
    delete: "Delete this recording",
  },
  meaning: {
    basis: "As of the moment it happened",
    step: "What mattered",
    title: "What seemed to matter in that moment?",
    hint: "There is no right answer. You can pick what comes close, or say you are not sure.",
  },
  emotion: {
    basis: "Based on what you have written so far",
    step: "Words that come close",
    title: "Is there a word that comes close to what you have written so far?",
    hint: "These words are not right answers. They are tentative options for putting the experience into words.",
    escapes: {
      several: "Several fit",
      unsure: "Not sure",
    },
  },
  outcome: {
    basis: "Compared with when you started",
    step: "Did it help",
    title: "Compared with the start, is the experience a little clearer now?",
    hint: "If it has become more tangled or more uncomfortable, you can say so.",
    clarity: {
      much_clearer: "Much clearer",
      clearer: "A little clearer",
      same: "About the same",
      more_complex: "More tangled",
      more_distressed: "More uncomfortable",
    },
    usefulnessQuestion: "Was this entry helpful just now?",
    usefulness: {
      helpful: "Helpful",
      unsure: "Not sure",
      unhelpful: "Not helpful",
    },
    notePlaceholder: "Anything to add, in one line (optional)",
    /** DRAFT, not reviewed by the owner (2026-11-19). Listed in docs/EN_REVIEW.md as 검토 전; the line is followed by `enOnly.draftNote`. */
    pickBelowToo: "Please choose one answer below as well. You can also skip this step.",
    /** DRAFT, not reviewed by the owner (2026-11-19). Listed in docs/EN_REVIEW.md as 검토 전; the line is followed by `enOnly.draftNote`. */
    pickAboveToo: "Please choose one answer above as well. You can also skip this step.",
  },
  summary: {
    eyebrow: "In this entry",
    title: "Here is what you looked at.",
    quickAffect: "First quick look",
    body: "Body",
    affect: "Overall feeling",
    context: "Situation",
    concerns: "What mattered",
    words: "Words that came close",
    footnote: "This was not about finding a right answer about your emotion. You left a few clues for putting what you are experiencing now into words.",
    support: "So what might you need now?",
  },
  synthesisSection: {
    title: "Here is one way to put\nwhat you have noticed together",
    observed: "What you noted",
    meaning: "Connections you could think about",
    unknown: "What is still hard to tell",
    questions: "Questions to think about next",
    fitQuestion: "How well does this fit what you are experiencing?",
    fit: {
      close: "Fits well",
      partly: "Fits partly",
      unsure: "I’m not sure",
    },
    correctionPlaceholder: "Write the experience again in your own words",
    correct: "Rewrite in my own words",
    keep: "Keep this in the entry",
    cancel: "Cancel",
  },
  synthesis: {
    lead: "Putting together what you chose, it could be summed up like this.",
    caveat: "This is not an interpretation or a diagnosis. It only joins what you chose and points out how those pieces relate. If it does not fit, you can rewrite it below.",
    notEnough: "There is not enough in this entry yet to connect things.",
    observed: {
      quickAffect: "In the quick look, you marked the overall feeling as {text}.",
      body: "In your body, you noted {list}.",
      deepAffect: "You marked the overall feeling as {text}.",
      context: "For the situation, you wrote “{event},” and marked it as closest to {source}.",
      concerns: "For what mattered at the time, you chose {list}.",
      emotion: "For words close to what you are experiencing, you chose {list}.",
      quickEmotion: "For words that came close, you chose {list}.",
      declined: {
        "none-close": "Among the words offered, you marked that none came close.",
        unsure: "Among the words offered, you marked that you were not sure.",
      },
      affectBeforeAfter: "In the first quick look it was {quick}, and after looking a little closer you marked it as {deep}.",
    },
    meaning: {
      concernOverlap: "The words you chose and what you said mattered both point toward “{tags}.” In a way, you pointed to the same place twice.",
      wordsShifted: "At a quick look you chose {quick}, and after looking closely you chose {deep}. You put the same moment into words two different ways.",
      severalKinds: "You chose {words}, words that do not fall into one group. It may be an experience with several strands at once.",
      notHappeningNow: "You marked that this entry is about {source}, not something happening right now.",
    },
    unknown: {
      noContext: "This entry does not say what happened.",
      noConcern: "It does not yet say what mattered in that moment.",
      contextDependent: "{list} can be experienced differently depending on the situation. This entry alone does not show which way it was this time.",
      affectUnknown: "You marked that you were not sure about the overall feeling.",
    },
    questions: {
      concern: "What mattered most in that moment?",
      context: "If you wrote what happened in one line, what would it be?",
      compare: "Between {first} and {second}, which came a little closer?",
      changed: "What might have changed between the quick look and now?",
      body: "What did you notice in your body at the time?",
      sameWord: "Would you use the word {word} in a similar situation too?",
      fallback: "Did looking at this help just now?",
    },
  },
  need: {
    step: "What you need now",
    title: "What feels most needed right now?",
    hint: "The app does not decide this. You can pick one and switch any time if another one makes you curious.",
    routeDeep: "Take a slower look",
    routeCoach: "Look at the differences between similar words",
    routeNone: "There is no example practice for the words you picked yet. You can try another option.",
    exit: "You can leave it as it is. If you stop here, the entry is still kept.",
    varies: "Even with the same experience, what you need can change from time to time.",
    variesGood: "If the experience feels comfortable or deeply moving, staying with it may suit you better than solving something.",
    backToSummary: "← Back to the summary",
    finish: "Finish here",
  },
  /**
   * DRAFT, not reviewed by the owner (2026-11-19). The whole block is listed in docs/EN_REVIEW.md as 검토 전;
   * the area ends with `enOnly.draftNote`. English has no plain and polite endings, so the English screen
   * shows no 말투 switch: `tone`, `casual` and `polite` are never drawn, and `said.polite` repeats `said.casual`.
   * No closing quotation mark is followed by a comma or a full stop, so nothing is added inside the
   * person's own words.
   */
  sayIt: {
    hint: "The words from this entry are filled in to start with. You can change them or clear them.",
    fact: "What happened",
    feel: "How I felt",
    want: "What I wanted",
    factPlaceholder: "What happened, in one line. Leaving it empty is fine.",
    feelPlaceholder: "A word close to how it felt. Leaving it empty is fine.",
    wantPlaceholder: "What I hoped for, or what mattered to me. Leaving it empty is fine.",
    fromRecord: "From “{name}” in this entry",
    typed: "Written here",
    saidName: "Put together",
    saidEmpty: "Only the lines with something in them are put together here.",
    tone: "Tone",
    casual: "Plain",
    polite: "Polite",
    said: {
      casual: {
        fact: "“{fact}” is what happened.",
        feelThen: "At the time, “{feel}” was close to how I felt, and",
        feelLast: "At the time, “{feel}” was close to how I felt.",
        want: "“{want}” was what mattered to me.",
      },
      polite: {
        fact: "“{fact}” is what happened.",
        feelThen: "At the time, “{feel}” was close to how I felt, and",
        feelLast: "At the time, “{feel}” was close to how I felt.",
        want: "“{want}” was what mattered to me.",
      },
    },
    notSent: "This sentence is not sent anywhere. Whether to send it, and to whom, is yours to decide.",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "It could not be copied. You can select the sentence and copy it yourself.",
    hold: "Not saying it for now",
    held: "That’s fine. What you wrote here is not kept.",
  },
  talkToSomeone: {
    question: "Are you thinking of telling someone about this?",
    hint: "You do not have to answer. Any answer is fine, and you can change it later.",
    answers: {
      yes: "Yes",
      no: "No",
      "not-yet": "Not yet",
    },
    saved: "Your answer is kept with this entry.",
    recordLabel: "Thinking of telling someone",
  },
  underlyingFeeling: {
    question: "Was a different feeling there first, underneath this one?",
    hint: "You do not have to answer. Any answer is fine.",
    answers: {
      yes: "There was",
      no: "There was not",
      unsure: "I don’t know",
    },
    noteLabel: "What was it like?",
    saved: "Your answer is kept with this entry.",
    recordLabel: "A feeling there first, underneath",
    noteRecordLabel: "That feeling",
  },
  records: {
    eyebrow: "Past entries",
    title: "What you wrote before",
    empty: "There are no entries yet.",
    namesNotYet: "No name yet",
    needLine: "What you needed · {label}",
    responsesLine: "What you planned to try · {labels}",
    backToStart: "← Back to the start",
    days: {
      title: "The last 14 days",
      today: "Today",
      goTo: "Go to the entries from {date}",
    },
    /** 기록 옮기기와 지우기, folded into one line (2026-11-05). */
    manage: "Manage entries",
    /** 내 지도 under the strip (2026-11-05): one point per record with a spot, nothing counted. */
    map: {
      title: "My map",
      open: "Open the entry from {when}",
    },
    depth: {
      quick: "Quick look",
      "quick+deep": "Quick look + slow look",
      deep: "Slow look",
    },
    when: "{year}-{month}-{day}  {hour}:{minute}",
    day: "{month}/{day}",
    /** DRAFT, not reviewed by the owner (2026-11-15). Listed in docs/EN_REVIEW.md as 검토 전; the line is followed by `enOnly.draftNote`. */
    withCounselor: "You’ve saved a few entries. If similar days keep coming, or the entries feel heavy to look at alone, you can export them to a file and go over them with {counselor}.",
    withCounselorWord: "a counselor",
  },
  recordTransfer: {
    title: "Move or delete entries",
    intro: "Use this to move entries to another device or keep a copy, without logging in. All of this happens only inside the browser on this device.",
    exportNote: "Without a passphrase, the exported file holds what you wrote as it is and is not encrypted.",
    exportShareNote: "Anyone you send the file to can read everything in it. If your entries mention other people, please give it a second thought.",
    exportScope: "Exports {count} entries, both finished and stopped. An entry still in progress is not included.",
    export: "Export to a file",
    exportEmpty: "There are no entries to export.",
    exported: "Downloaded {name}.",
    import: "Import from a file",
    importFileLabel: "Choose an entries file to import",
    importSummary: "This file has {total} entries. {duplicates} of them are already on this device, and {invalid} items are not in entry format.",
    importRule: "Entries already here stay as they are. Only {add} new entries will be added.",
    importNothingNew: "There are no new entries to add. Nothing was changed.",
    importConfirm: "Import",
    importCancel: "Cancel",
    imported: "Imported {added} entries. Skipped {duplicates} already here and {invalid} items not in entry format.",
    importCancelled: "Import canceled. Nothing was changed.",
    errors: {
      "too-large": "The file is too large. Files up to 5 MB can be imported. Nothing was saved.",
      "not-json": "The file could not be read. It may be damaged, or it is not a JSON file. Nothing was saved.",
      "unknown-format": "This is not an entries file exported from Emotion Observatory. Nothing was saved.",
      "unsupported-version": "This entries file is from a version this app cannot read yet. Nothing was saved.",
      "no-records": "The file has no list of entries. Nothing was saved.",
      unreadable: "Something went wrong while opening the file. Nothing was saved.",
    },
    lock: {
      legend: "Lock with a passphrase (optional)",
      hint: "With a passphrase, the exported file is locked, and only someone who knows the passphrase can open it. If you leave it empty, the file is exported unlocked, like a regular export.",
      passphrase: "Passphrase (8 characters or more)",
      confirm: "Passphrase again",
      warning: "If you forget the passphrase, no one can open this file, not even the app’s maker. The passphrase is not stored anywhere.",
      tooShort: "The passphrase needs at least 8 characters.",
      mismatch: "The two passphrases differ.",
      exportLocked: "Lock and export",
      locking: "Locking the file…",
      exported: "Downloaded the locked file {name}.",
      failed: "Could not lock the file. Nothing was downloaded.",
      unlockQuestion: "This entries file is locked with a passphrase. Enter the passphrase that was set when it was exported.",
      unlockLabel: "File passphrase",
      unlock: "Open",
      unlocking: "Opening the file…",
      unlockCancel: "Cancel",
      errors: {
        "wrong-passphrase": "The passphrase is wrong or the file is damaged. Nothing was saved.",
        damaged: "The locked file is not in the expected shape. Nothing was saved.",
        "unsupported-version": "This locked file is from a version this app cannot open yet. Nothing was saved.",
      },
    },
    deleteAll: "Delete all entries on this device",
    deleteAllConfirmTitle: "Delete all entries on this device?",
    deleteAllConfirmBody: "This deletes all entries from this device: finished, stopped, and in progress. Deleted entries cannot be brought back. Before deleting, you can save a copy with “Export to a file” above.",
    deleteAllConfirm: "Delete all",
    deleteAllCancel: "Cancel",
    deletedAll: "All entries on this device have been deleted.",
  },
  recordDetail: {
    /** The one button that shows the source labels and how far the record went (2026-11-05). */
    sourcesShow: "See where each line came from",
    sourcesHide: "Hide where each line came from",
    /** Under a line, when the record just before had the same one (2026-11-05). Side by side only: no comparing word. */
    previous: "Last time ({date}): {value}",
    depth: "How far you went",
    quickAffect: "Quick look",
    deepAffect: "After the slow look",
    personalMeaning: "“{label}” meant",
    context: "Situation",
    quickContext: "What happened then",
    need: "What you needed",
    responses: "What you chose to try",
    body: "Body",
    concerns: "What mattered",
    source: {
      pressed: "You tapped this",
      wrote: "You wrote this",
      skipped: "You skipped this",
      picked: "Picked from the list",
      pickedAfterReveal: "Picked after Show words",
      sentence: "The app put your spot into words",
      depth: "Worked out by the app",
    },
    addedOn: "Added {date}",
    names: {
      title: "Names",
      add: "+ Give it a name today",
      fieldLabel: "A name for it today",
      save: "Add",
      cancel: "Cancel",
      hint: "A name you give now is added below with today’s date. The words you picked at the time stay as they were.",
    },
    legend: {
      title: "Where each line came from",
      mine: "What you picked or wrote",
      app: "What the app worked out or rephrased",
      later: "What you added later",
    },
    followUpTitle: "How did it go afterward",
    triedQuestion: "Did you actually try what you picked?",
    helpedQuestion: "Did it help, even a little?",
    followUpCaveat: "This is not an evaluation. “No” is just as much an answer as “Yes.” Your answer is not used to recommend anything or to give a score.",
    backToList: "← Back to the list",
    deleteOne: "Delete this entry",
    deleteOneConfirmTitle: "Delete this entry?",
    deleteOneConfirmBody: "This deletes this entry from this device. Deleted entries cannot be brought back.",
    deleteOneConfirm: "Delete",
    deleteOneCancel: "Cancel",
    toStart: "Back to the start",
    tried: {
      yes: "I tried it",
      partly: "I tried some of it",
      no: "No",
    },
    helped: {
      yes: "It helped",
      somewhat: "A little",
      no: "No",
      unsure: "I’m not sure",
    },
  },
  worsened: {
    eyebrow: "Finishing here",
    title: "You noted that you feel\nmore uncomfortable",
    lede: "You do not need to look any further. It is fine to finish here this time.",
    finish: "Finish here",
    kept: "You can see or delete this entry under “See past entries.”",
    showHelp: "See where to get help",
  },
  stopped: {
    eyebrow: "Stopping here",
    title: "You don’t have to\nlook any further right now.",
    lede: "Stepping back from an experience is a choice too. This entry stays on this device as a stopped entry, not a finished one.",
    home: "Back to the start",
    delete: "Delete this entry",
  },
  stopModal: {
    eyebrow: "A moment to check in",
    title: "Is thinking more about this\nhelping right now?",
    body: "What you have noticed so far may be enough.",
    keepGoing: "Keep looking",
    stop: "Stop here",
  },
};
