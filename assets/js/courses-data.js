/* =========================================================
   English Effect — PTE ar IELTS packages (DATA ONLY)
   ---------------------------------------------------------
   DAM BODLATE: nicher package er `fee` number bodlao (comma chara, jemon 9000).
   PTE/IELTS page er card, module.html, "From ৳…", "৪টা মডিউল…" line ar
   enroll dropdown shob nijei update hobe. Code (packages.js) e hat dite hobe na.

   - groups: ki ki practise hoy. Task er nam pte.html / ielts.html e jemon, hubohu.
     Notun task banaba na.
   - package.practise: kon group gula ei package e ache (groups er key).
   - package.module: URL e jay -> module.html?exam=pte&module=writing
     enroll hash hobe exam-module -> enroll.html#pte-writing
   - duration / classes: asol tottho pele ekhane boshao.
   ========================================================= */
var PACKAGES = {
  currency: "৳",
  exams: {

    pte: {
      name: "PTE Academic", short: "PTE", page: "pte.html",
      moduleNote: "",
      groups: {
        speaking:  { title: "Speaking", desc: "মাইক্রোফোনে কথা বলার task।",
                     items: ["Read Aloud", "Repeat Sentence", "Describe Image", "Re-tell Lecture", "Answer Short Question"] },
        writing:   { title: "Writing", desc: "টাইপ করে লেখার task।",
                     items: ["Summarize Written Text", "Write Essay"] },
        reading:   { title: "Reading", desc: "স্ক্রিনে পড়া, শব্দ বসানো আর প্যারাগ্রাফ সাজানো।",
                     items: ["Fill in the Blanks", "Multiple Choice", "Re-order Paragraphs"] },
        listening: { title: "Listening", desc: "অডিও শুনে লেখা, বেছে নেওয়া আর ভুল শব্দ ধরা।",
                     items: ["Summarize Spoken Text", "Write from Dictation", "Highlight Incorrect Words", "Select Missing Word"] },
        mock:      { title: "Mock tests & feedback", desc: "পুরো পরীক্ষার মতো করে প্র্যাকটিস, তারপর কোথায় নম্বর কমছে সেটা ধরে ধরে ঠিক করা।",
                     items: [] }
      },
      // PTE er 5 ta course (Nov 2026). regular = age er dam (kete dekhay), fee = ekhon koto.
      // offer: dam komanor shorto (na thakle ""). facts: side card er tottho. features: ki ki pabe.
      compare: false,
      packages: [
        { module: "one-to-one", name: "1:1 Premium Mentorship", kind: "private",
          desc: "ব্যাচের ভিড়ে সময় নষ্ট না করে সরাসরি Ali Jaker স্যারের সাথে ওয়ান-টু-ওয়ান ক্লাস, আপনার সুবিধাজনক সময়ে।",
          practise: ["speaking", "writing", "reading", "listening", "mock"],
          duration: "আপনার সুবিধাজনক সময়ে", classes: "১২টি ক্লাস, প্রতিটি ১.৫ ঘণ্টা",
          batch: "শুধু আপনি (১:১), আসন সীমিত", start: "আপনার সুবিধাজনক সময়ে", payment: "bKash / Bank",
          regular: 20000, fee: 16999, offer: "",
          features: [
            "১২টি Intensive ক্লাস, প্রতিটি ১.৫ ঘণ্টা (সম্পূর্ণ ওয়ান-টু-ওয়ান)",
            "Customized Learning: আপনার দুর্বলতা অনুযায়ী স্পেশাল স্টাডি প্ল্যান",
            "Alfa PTE Premium: ১ মাসের প্রিমিয়াম সাবস্ক্রিপশন ফ্রি",
            "এক্সক্লুসিভ PDF শিট ও দরকারি রিডিং ম্যাটেরিয়ালস",
            "Real Exam Approach ও Hacks, শুধু থিওরি নয়",
            "প্রতি ক্লাসের পর লাইভ ফিডব্যাক"
          ] },
        { module: "full", name: "PTE Special Full Course", kind: "full",
          desc: "১.৫ মাসের একটি কোর্সেই শেষ করুন আপনার PTE জার্নি। ছোট ব্যাচে প্রতিটা task এর শর্ট কাট, স্ট্র্যাটেজি আর ফিডব্যাক।",
          practise: ["speaking", "writing", "reading", "listening", "mock"],
          duration: "১.৫ মাস", classes: "১২টি ক্লাস, প্রতিটি ১.৫ ঘণ্টা",
          batch: "প্রতি ব্যাচে ৫-৭ জন", start: "প্রতি মাসের ৬ ও ১৮ তারিখ", payment: "bKash Personal (Send Money)",
          regular: 12000, fee: 9000, offer: "",
          features: [
            "১২টি ক্লাস, প্রতিটি ১.৫ ঘণ্টা",
            "ইনডিভিজুয়াল ফিডব্যাক",
            "শর্ট কাট ও নোট টেইকিং স্ট্র্যাটেজি",
            "গুরুত্বপূর্ণ Grammar",
            "স্টাডি ম্যাটেরিয়ালস",
            "ক্লাস রেকর্ড",
            "ডেডিকেটেড হোয়াটসঅ্যাপ গ্রুপ",
            "১ মাসের প্রিমিয়াম পোর্টাল একদম ফ্রি",
            "মক টেস্ট এনালাইসিস",
            "প্রতি ব্যাচে মাত্র ৫-৭ জন"
          ] },
        { module: "writing", name: "PTE Only Writing", kind: "module",
          desc: "৫টি ক্লাসে Write Essay, SST, SWT আর WFD এর প্রোভেন স্ট্রাকচার ও স্ট্র্যাটেজি।",
          practise: ["writing"],
          duration: "৫টি ক্লাস", classes: "৫টি ক্লাস, প্রতিটি ১.৫ ঘণ্টা",
          // TODO: porer batch er tarikh pele start e boshao (Batch 12 chilo 29 Nov, 9:30 PM)
          batch: "প্রতি ব্যাচে ৮-১০ জন", start: "পরের ব্যাচের তারিখ WhatsApp এ জানুন", payment: "bKash Personal (Send Money)",
          regular: 3000, fee: 2500, offer: "ভিডিওতে 'English Effect' কমেন্ট করলেই ৳500 ফ্ল্যাট ডিসকাউন্ট",
          features: [
            "Write Essay এর ৪টা প্রোভেন Structure",
            "Idea Generation Strategy",
            "SST এর প্রোভেন Structure",
            "30 Grammatical Rules ও 200 Vocabularies",
            "SWT এর শর্ট কাট",
            "WFD এর Strategy ও Note Taking টেকনিক",
            "Time Management",
            "মক এনালাইসিস",
            "ক্লাস রেকর্ড ও ডেডিকেটেড হোয়াটসঅ্যাপ গ্রুপ",
            "প্রতি ব্যাচে মাত্র ৮-১০ জন"
          ] },
        { module: "reading", name: "PTE Reading", kind: "module",
          desc: "৫টি ক্লাসেই আপনার PTE Reading স্কোরে ভারসাম্য আনুন ইনশাআল্লাহ।",
          practise: ["reading"],
          duration: "৫টি ক্লাস", classes: "৫টি ক্লাস",
          batch: "প্রতি ব্যাচে ৮-১০ জন", start: "প্রতি মাসের ৮ ও ২০ তারিখ", payment: "bKash Personal (Send Money)",
          regular: 3000, fee: 2500, offer: "ভিডিওতে 'English Effect' কমেন্ট করলেই ৳500 ফ্ল্যাট ডিসকাউন্ট",
          features: [
            "Fill in the Blanks এর Proper Strategy",
            "25-30 Fill in the Blanks এনালাইসিস",
            "30 Grammatical Rules",
            "Understanding Content Strategy",
            "200 Vocabularies ও 180 Collocations List",
            "Re-order Paragraph Easy Method",
            "SWT এর শর্ট কাট ও HIW এর স্ট্র্যাটেজি",
            "Time Management",
            "মক এনালাইসিস",
            "ক্লাস রেকর্ড ও ডেডিকেটেড হোয়াটসঅ্যাপ গ্রুপ",
            "প্রতি ব্যাচে ৮-১০ জন"
          ] },
        { module: "crash", name: "2-Day PTE Crash Course", kind: "module",
          desc: "২ দিনে ৫ ঘণ্টার ক্র্যাশ কোর্স: প্রোভেন স্ট্র্যাটেজি, স্ট্রাকচার আর প্রিমিয়াম PDF।",
          practise: ["speaking", "writing", "reading", "listening"],
          duration: "২ দিন (মোট ৫ ঘণ্টা)", classes: "শুক্রবার সকাল ৯-১২টা, শনিবার রাত ৯-১১টা",
          batch: "রেজিস্ট্রেশন বৃহস্পতিবার সন্ধ্যা ৬টা পর্যন্ত", start: "প্রতি সপ্তাহের শুক্র ও শনিবার", payment: "bKash Personal (Send Money)",
          regular: 2500, fee: 1500, offer: "ভিডিওতে 'English Effect' কমেন্ট করলেই ৳1000 ফ্ল্যাট ডিসকাউন্ট",
          features: [
            "সকল প্রোভেন স্ট্র্যাটেজি ও স্ট্রাকচার",
            "প্রিমিয়াম পিডিএফ",
            "ক্লাস রেকর্ড",
            "ডেডিকেটেড হোয়াটসঅ্যাপ গ্রুপ",
            "কম্ফোর্টেবল টাইম: শুক্রবার সকাল ৯-১২টা, শনিবার রাত ৯-১১টা"
          ] }
      ]
    },

    ielts: {
      name: "IELTS", short: "IELTS", page: "ielts.html",
      moduleNote: "",
      groups: {
        listening: { title: "Listening", desc: "চার অংশে ৪০টি প্রশ্ন। কথোপকথন আর লেকচার শুনে উত্তর।",
                     items: ["Form completion", "Maps", "Multiple choice"] },
        reading:   { title: "Reading", desc: "তিনটি passage এ ৪০টি প্রশ্ন। Academic আর General Training এর লেখা আলাদা।",
                     items: ["True / False / Not Given", "Matching headings", "Summary completion"] },
        writing:   { title: "Writing", desc: "Task 1 এ Academic হলে graph বা chart, General হলে চিঠি। Task 2 তে essay।",
                     items: ["Task 1", "Task 2 essay", "Band descriptors"] },
        speaking:  { title: "Speaking", desc: "পরীক্ষকের সাথে মুখোমুখি তিন অংশের কথোপকথন।",
                     items: ["Part 1 intro", "Part 2 cue card", "Part 3 discussion"] }
      },
      packages: [
        { module: "one-to-one", name: "One-to-One", kind: "private",
          desc: "পুরো IELTS কোর্স, প্রাইভেট ক্লাসে শুধু আপনার জন্য।",
          practise: ["listening", "reading", "writing", "speaking"],
          duration: "Ask on WhatsApp", classes: "Ask on WhatsApp", fee: 16000 },
        { module: "full", name: "Full Course", kind: "full",
          desc: "পুরো IELTS কোর্স, গ্রুপ লাইভ ক্লাসে। চার মডিউলের কৌশল বাংলায় বুঝে প্র্যাকটিস।",
          practise: ["listening", "reading", "writing", "speaking"],
          duration: "Ask on WhatsApp", classes: "Ask on WhatsApp", fee: 9000 },
        { module: "listening", name: "Listening", kind: "module",
          desc: "চার অংশে ৪০টি প্রশ্ন। কথোপকথন আর লেকচার শুনে উত্তর।", practise: ["listening"],
          duration: "Ask on WhatsApp", classes: "Ask on WhatsApp", fee: 3000 },
        { module: "reading", name: "Reading", kind: "module",
          desc: "তিনটি passage এ ৪০টি প্রশ্ন। Academic আর General Training এর লেখা আলাদা।", practise: ["reading"],
          duration: "Ask on WhatsApp", classes: "Ask on WhatsApp", fee: 3000 },
        { module: "writing", name: "Writing", kind: "module",
          desc: "Task 1 এ Academic হলে graph বা chart, General হলে চিঠি। Task 2 তে essay।", practise: ["writing"],
          duration: "Ask on WhatsApp", classes: "Ask on WhatsApp", fee: 3000 },
        { module: "speaking", name: "Speaking", kind: "module",
          desc: "পরীক্ষকের সাথে মুখোমুখি তিন অংশের কথোপকথন।", practise: ["speaking"],
          duration: "Ask on WhatsApp", classes: "Ask on WhatsApp", fee: 3000 }
      ]
    }
  },

  // enroll dropdown e PTE/IELTS er pore ei option gula thake (hash -> option)
  otherCourses: [
    { id: "spoken", name: "Spoken English" },
    { id: "kids", name: "Kids English" },
    { id: "mock-ielts", name: "IELTS Mock Test Pass (30 days)" },
    { id: "mock-pte", name: "PTE Mock Test Pass (30 days)" }
  ]
};
