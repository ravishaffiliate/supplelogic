import { S, type DraftPost } from "./slugs";
import {
  SRC,
  answer,
  box,
  cite,
  dentalHub,
  post,
  sources,
  table,
  timeline,
} from "./html";

const CAT = ["Dental Health", "Gum Health"];

const GUM_BRIDGE = dentalHub(
  `Once bleeding subsides, supporting your gum microbiome can help prevent flare-ups. Learn how in ${post(S.t21, "what the oral microbiome is")} and ${post(S.t22, "how oral probiotics differ from gut probiotics")}.`,
  ["dentalprime", "prodentim", "dentolyn"]
);

export const GUM_POSTS: DraftPost[] = [
  // ─── #1 ───────────────────────────────────────────────────────────────
  {
    slug: S.t1,
    title: "Gingivitis vs. Periodontitis: Signs, Differences and What’s Reversible",
    meta_description:
      "Gingivitis is reversible gum inflammation; periodontitis is infection that destroys bone and can loosen teeth. Compare symptoms, treatment and timelines.",
    categories: CAT,
    keywords: [
      "gingivitis vs periodontitis",
      "is gingivitis reversible",
      "periodontitis symptoms",
      "gum disease stages",
      "periodontal pockets",
    ],
    featured_image_prompt:
      "Clean side-by-side diagram: healthy gum, gingivitis (red swollen gum) and periodontitis (bone loss, deep pocket)",
    sections: [
      {
        heading: "What is the difference between gingivitis and periodontitis?",
        html: `
${answer("Gingivitis is inflammation of the gums only — red, puffy gums that bleed when you brush — and it is reversible with good cleaning in about two weeks. Periodontitis is the advanced stage: the infection destroys the ligament and bone holding teeth, creating pockets and recession that home care cannot reverse.")}
<p>Gingivitis is extremely common and almost always comes first. Not everyone with gingivitis progresses to periodontitis, but periodontitis does not develop without gum inflammation first. That is why early bleeding is worth taking seriously.</p>`,
      },
      {
        heading: "Gingivitis vs. periodontitis at a glance",
        html: table(
          ["", "Gingivitis", "Periodontitis"],
          [
            ["What’s affected", "Gum tissue only", "Gums, ligament and jawbone"],
            ["Reversible?", "<strong>Yes</strong>", "<strong>No</strong> — can be stopped and managed, not undone"],
            ["Bleeding", "When brushing or flossing", "Often, sometimes spontaneous"],
            ["Pocket depth", "1–3 mm (normal)", "4 mm or more"],
            ["Bad breath", "Sometimes", "Common and persistent"],
            ["Loose or shifting teeth", "No", "Possible in later stages"],
            ["Pain", "Usually none", "Often none until advanced — that’s the danger"],
            ["Treatment", "Better brushing, interdental cleaning, professional cleaning", "Scaling and root planing, sometimes surgery, lifelong maintenance"],
            ["Cost / effort", "Low", "High and ongoing"],
          ]
        ),
      },
      {
        heading: "How gum disease progresses",
        html: `
<ol>
<li><strong>Plaque builds along the gumline.</strong> Within days, the gums respond with inflammation — gingivitis.</li>
<li><strong>Plaque hardens into tartar</strong> that a toothbrush can’t remove, giving bacteria a protected base.</li>
<li><strong>The gum detaches from the tooth,</strong> forming a pocket where oxygen-hating bacteria such as <em>Porphyromonas gingivalis</em> thrive.</li>
<li><strong>The body’s immune response, plus bacterial toxins, break down bone.</strong> This is periodontitis. Pockets deepen and gums recede (${post(S.t3, "receding gums")}).</li>
</ol>
<p>The ${cite("https://www.cdc.gov/oral-health/", "CDC")} estimates that about 42% of U.S. adults aged 30 and over have some form of periodontitis. Risk rises with smoking, diabetes, genetics and age.</p>`,
      },
      {
        heading: "Quick self-check",
        html: `
${box(
  "Signs it may be more than gingivitis",
  `<ul><li>Gums that bleed easily for more than two weeks despite daily flossing</li><li>Teeth that look longer, or new gaps between teeth</li><li>Persistent bad taste or breath that brushing doesn’t fix</li><li>Pus between teeth and gums</li><li>A change in how your teeth fit when you bite</li></ul><p>Any of these means it’s time for a dental exam with pocket measurements, not a home remedy.</p>`,
  "rose"
)}`,
      },
      {
        heading: "How to reverse gingivitis (and keep periodontitis stable)",
        html: `
<ul>
<li><strong>Brush twice daily for two minutes</strong>, angling the bristles 45° toward the gumline. An ${post(S.t16, "electric toothbrush")} removes more plaque for many people.</li>
<li><strong>Clean between teeth daily</strong> — floss, interdental brushes or a water flosser (${post(S.t19, "flossing vs. water flossing")}).</li>
<li><strong>Consider a stannous fluoride toothpaste</strong>, which has antibacterial action against gingivitis.</li>
<li><strong>Get a professional cleaning</strong> to remove tartar.</li>
<li><strong>Don’t smoke</strong>, and keep blood sugar controlled if you have diabetes.</li>
</ul>
<p>Expect gingivitis bleeding to improve within 7–14 days of consistent care — see the day-by-day ${post(S.t4, "bleeding-when-flossing timeline")}.</p>
${GUM_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrGum, SRC.cdcOral, SRC.pubmed("Eke 2018 periodontitis prevalence United States NHANES", "Eke PI et al. — periodontitis prevalence in U.S. adults (PubMed)"), SRC.mouthHealthy]),
      },
    ],
    faqs: [
      {
        question: "Can gingivitis turn into periodontitis?",
        answer:
          "Yes. Untreated gingivitis can progress to periodontitis, especially with smoking, diabetes or genetic risk. Not everyone progresses, but periodontitis always starts as gingivitis.",
      },
      {
        question: "How long does it take to reverse gingivitis?",
        answer:
          "With twice-daily brushing and daily interdental cleaning, bleeding usually improves within one to two weeks, and gums can look healthy within a few weeks.",
      },
      {
        question: "Can periodontitis be cured?",
        answer:
          "Lost bone and attachment don't grow back on their own, but periodontitis can be stopped and kept stable with deep cleaning and regular maintenance.",
      },
      {
        question: "Is periodontitis contagious?",
        answer:
          "The bacteria can pass through saliva, but whether disease develops depends mostly on your own plaque control, immune response and risk factors.",
      },
    ],
    internal_links: [
      { anchor_text: "Why your gums bleed when flossing", target_slug: S.t4 },
      { anchor_text: "Receding gums: can they grow back?", target_slug: S.t3 },
      { anchor_text: "How to reduce gum inflammation", target_slug: S.t5 },
      { anchor_text: "What is the oral microbiome?", target_slug: S.t21 },
    ],
    products: ["dentalprime", "prodentim", "dentolyn"],
  },

  // ─── #2 ───────────────────────────────────────────────────────────────
  {
    slug: S.t2,
    title: "Swollen Gums: 8 Common Causes and What to Do",
    meta_description:
      "Swollen gums are most often caused by plaque-driven gingivitis, but hormones, medications, infection and vitamin C deficiency can also be responsible. Self-check table inside.",
    categories: CAT,
    keywords: ["swollen gums", "swollen gums causes", "puffy gums", "gum swelling around one tooth", "pregnancy gingivitis"],
    featured_image_prompt: "Close-up illustration of mildly inflamed gumline next to healthy pink gum tissue",
    sections: [
      {
        heading: "Why are my gums swollen?",
        html: `
${answer("The most common cause of swollen gums is gingivitis — inflammation from plaque sitting at the gumline. Other causes include hormonal changes such as pregnancy, certain medications, food trapped under the gum, a dental abscess, and vitamin C deficiency. Swelling around one tooth with pain or pus needs a dentist promptly.")}`,
      },
      {
        heading: "Quick self-check: match the swelling to the cause",
        html: table(
          ["What you notice", "Likely cause", "What to do"],
          [
            ["Puffy, red gums that bleed when brushing, all around", "Gingivitis", "Improve brushing + daily flossing; expect change in 1–2 weeks"],
            ["One spot, tender, after eating popcorn or seeds", "Trapped food (periodontal irritation)", "Floss gently, rinse with warm salt water; see dentist if not better in 2–3 days"],
            ["One tooth, throbbing, pus or a pimple on the gum", "Abscess", "<strong>See a dentist promptly</strong>; seek urgent care if face swells or you have fever"],
            ["Swelling during pregnancy", "Pregnancy gingivitis (hormones)", "Extra-gentle, thorough cleaning; dental check-up is safe in pregnancy"],
            ["Gums slowly growing over teeth", "Medication-related overgrowth (e.g., phenytoin, cyclosporine, some calcium-channel blockers)", "Talk to your doctor and dentist — don’t stop medicine on your own"],
            ["Swollen, bleeding gums + easy bruising, fatigue", "Possible vitamin C deficiency", "See your doctor; eat fruit and vegetables daily"],
            ["Swelling around a back tooth coming through", "Pericoronitis (wisdom tooth)", "Salt-water rinses, keep clean; see dentist"],
            ["Swelling at a new crown, braces or denture edge", "Irritation / plaque trap", "Clean carefully around it; ask for an adjustment"],
          ]
        ),
      },
      {
        heading: "Home care that helps in the first week",
        html: `
<ul>
<li><strong>Keep cleaning — gently.</strong> It’s tempting to avoid sore gums, but plaque left behind keeps the swelling going. Use a soft brush.</li>
<li><strong>Warm salt-water rinse</strong> (half a teaspoon of salt in a cup of warm water), two or three times a day.</li>
<li><strong>Floss or use interdental brushes once a day.</strong> Some bleeding at first is normal (${post(S.t4, "here’s the timeline")}).</li>
<li><strong>Cut back on sugar and alcohol,</strong> and drink water.</li>
<li><strong>Don’t smoke.</strong> Smoking can actually hide gum bleeding, masking how inflamed things are.</li>
</ul>
${box("When swollen gums are urgent", "<p>Facial swelling, fever, difficulty swallowing or breathing, or swelling that spreads to the eye or neck can signal a spreading dental infection. Get same-day medical care.</p>", "rose")}`,
      },
      {
        heading: "Preventing swelling from coming back",
        html: `
<p>Most recurring swelling is recurring plaque. A two-minute, twice-daily routine, daily interdental cleaning, and cleanings every six months handle the majority of cases. Read ${post(S.t5, "how to reduce gum inflammation")} for a step-by-step plan, and ${post(S.t1, "gingivitis vs. periodontitis")} to know when swelling signals something deeper.</p>
${GUM_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrGum, SRC.mouthHealthy, SRC.ods]),
      },
    ],
    faqs: [
      { question: "How long do swollen gums take to go down?", answer: "Swelling from gingivitis usually improves within 7–14 days of consistent brushing and flossing. Swelling that lasts longer, or comes with pain or pus, needs a dental exam." },
      { question: "Can stress cause swollen gums?", answer: "Indirectly. Stress can weaken immune responses and often leads to skipped oral care, both of which make gum inflammation more likely." },
      { question: "Should I floss swollen gums?", answer: "Yes, gently. Removing the plaque that causes the swelling is what lets it settle. Some bleeding in the first days is expected." },
      { question: "Can swollen gums be a sign of something serious?", answer: "Occasionally. Swelling with fever, facial swelling, unexplained bruising or persistent ulcers should be checked by a dentist or doctor." },
    ],
    internal_links: [
      { anchor_text: "Gums bleeding when flossing: the 14-day timeline", target_slug: S.t4 },
      { anchor_text: "How to reduce gum inflammation", target_slug: S.t5 },
      { anchor_text: "Gingivitis vs. periodontitis", target_slug: S.t1 },
      { anchor_text: "What is the oral microbiome?", target_slug: S.t21 },
    ],
    products: ["dentalprime", "prodentim", "dentolyn"],
  },

  // ─── #3 ───────────────────────────────────────────────────────────────
  {
    slug: S.t3,
    title: "Receding Gums: Causes, Treatment and Can They Grow Back?",
    meta_description:
      "Receded gum tissue does not grow back on its own, but you can stop it getting worse. Learn the causes, warning signs and the treatments dentists use.",
    categories: CAT,
    keywords: ["receding gums", "can receding gums grow back", "gum recession causes", "gum graft", "brushing too hard"],
    featured_image_prompt: "Diagram showing normal gumline vs receded gumline exposing tooth root",
    sections: [
      {
        heading: "Can receding gums grow back?",
        html: `
${answer("No. Once gum tissue has receded, it does not grow back on its own — no toothpaste, oil or supplement regrows gums. What you can do is stop recession from progressing by fixing the cause, and a dentist or periodontist can cover exposed roots with a gum graft if needed.")}
<p>Be wary of any product that promises to “regrow gums.” That claim isn’t supported by evidence and isn’t legally allowed for supplements (${post(S.t23, "here’s why")}).</p>`,
      },
      {
        heading: "What causes gum recession",
        html: table(
          ["Cause", "How it happens", "Fix"],
          [
            ["Periodontitis", "Bacterial infection destroys bone; gum follows it down", "Professional periodontal treatment"],
            ["Brushing too hard", "Scrubbing with medium/hard bristles wears gum and root", "Soft brush, light pressure, pressure-sensor electric brush"],
            ["Thin gum tissue (genetics)", "Some people have naturally thin gums", "Monitoring; graft if progressing"],
            ["Clenching / grinding", "Forces on teeth stress supporting tissue", "Night guard"],
            ["Tobacco", "Reduces blood flow and healing", "Quit"],
            ["Orthodontic movement / misaligned teeth", "Roots pushed outside the bone", "Orthodontist and periodontist coordination"],
            ["Lip or tongue piercings", "Jewelry rubs the gum", "Remove the piercing"],
          ]
        ),
      },
      {
        heading: "Warning signs",
        html: `
<ul>
<li>Teeth that look longer than they used to</li>
<li>A notch you can feel near the gumline</li>
<li>New sensitivity to cold — exposed roots lack enamel (${post(S.t7, "sensitive teeth")})</li>
<li>Darker triangles appearing between teeth</li>
</ul>`,
      },
      {
        heading: "Treatments dentists use",
        html: `
<ul>
<li><strong>Scaling and root planing</strong> — deep cleaning below the gumline when periodontitis is the cause.</li>
<li><strong>Desensitizing treatments</strong> and bonding to cover sensitive, exposed roots.</li>
<li><strong>Gum grafts</strong> — tissue from the palate or a donor material is placed over exposed roots.</li>
<li><strong>Pinhole surgical technique</strong> — a less invasive way to reposition gum tissue in suitable cases.</li>
</ul>
${box("Stop it getting worse: a 4-point checklist", "<ol><li>Switch to a soft-bristle or pressure-sensing electric brush.</li><li>Hold the brush with your fingertips, not your fist.</li><li>Clean between teeth daily to control gum infection.</li><li>Get your pockets measured at each check-up so changes are caught early.</li></ol>")}
${GUM_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrGum, SRC.mouthHealthy, SRC.pubmed("gingival recession etiology toothbrushing", "PubMed: causes of gingival recession")]),
      },
    ],
    faqs: [
      { question: "Can you reverse receding gums naturally?", answer: "No. Natural remedies can help control gum inflammation, but they can't regrow lost gum tissue. Stopping the cause prevents further recession." },
      { question: "Is gum recession serious?", answer: "Mild recession is common and often stable. Progressive recession can expose roots to decay and sensitivity and, if caused by periodontitis, risk tooth loss." },
      { question: "Does an electric toothbrush cause gum recession?", answer: "Not when used correctly. Many have pressure sensors that actually help people who brush too hard." },
    ],
    internal_links: [
      { anchor_text: "Gingivitis vs. periodontitis", target_slug: S.t1 },
      { anchor_text: "Sensitive teeth: causes and relief", target_slug: S.t7 },
      { anchor_text: "Electric vs. manual toothbrush", target_slug: S.t16 },
      { anchor_text: "Are dental supplements FDA approved?", target_slug: S.t23 },
    ],
    products: ["dentalprime", "prodentim", "dentolyn"],
  },

  // ─── #4 ───────────────────────────────────────────────────────────────
  {
    slug: S.t4,
    title: "Gums Bleeding When Flossing? The 14-Day Recovery Timeline",
    meta_description:
      "Gums usually bleed when flossing because of gingivitis, and bleeding typically stops within 7–14 days of daily flossing. Day-by-day timeline and when to see a dentist.",
    categories: CAT,
    keywords: ["gums bleeding when flossing", "bleeding gums", "should I keep flossing if gums bleed", "how long until gums stop bleeding"],
    featured_image_prompt: "Hand flossing teeth with a simple 14-day calendar overlay",
    sections: [
      {
        heading: "Why do my gums bleed when I floss?",
        html: `
${answer("Gums usually bleed when flossing because plaque between your teeth has inflamed them — early gingivitis. Keep flossing gently every day: as the plaque is removed, the inflammation settles, and bleeding typically fades within 7–14 days. Bleeding that lasts beyond two weeks needs a dental check.")}
<p>It feels counterintuitive, but the bleeding is a sign the area needs <em>more</em> cleaning, not less. Healthy gums rarely bleed with normal flossing.</p>`,
      },
      {
        heading: "What to expect: day-by-day",
        html: timeline("Bleeding gums recovery timeline (with daily flossing)", [
          ["Day 1–3", "Bleeding peaks. Inflamed tissue is fragile, so a little blood is normal. Use gentle, C-shaped motions — don’t snap floss into the gum."],
          ["Day 4–6", "Tenderness eases. Bleeding often reduces to a few spots where plaque is heaviest."],
          ["Day 7", "Noticeably less bleeding in most areas. Gums look less puffy and red."],
          ["Day 10–14", "Bleeding should be minimal or gone in most places."],
          ["Day 14+", "<strong>Still bleeding? Book a dentist visit.</strong> Tartar below the gum, early periodontitis or another cause may need professional care."],
        ]),
      },
      {
        heading: "Other reasons gums bleed",
        html: table(
          ["Cause", "Clue"],
          [
            ["Gingivitis", "Bleeding in several spots, puffy gums; improves with flossing"],
            ["Brushing or flossing too hard", "Cuts or sore lines on the gum"],
            ["Periodontitis", "Bleeding that doesn’t settle, bad breath, receding gums"],
            ["Blood thinners (warfarin, aspirin, etc.)", "Bleeds easily everywhere; tell your dentist"],
            ["Pregnancy", "Hormone-related gum sensitivity"],
            ["Vitamin C or K deficiency", "Bruising, slow healing"],
            ["Blood disorders", "Unexplained bruising, nosebleeds — see a doctor"],
          ]
        ),
      },
      {
        heading: "How to floss without making it worse",
        html: `
<ol>
<li>Use about 45 cm (18 in) of floss, winding most around one finger.</li>
<li>Slide it between teeth with a gentle back-and-forth motion.</li>
<li>Curve it into a C against one tooth and slide just under the gumline.</li>
<li>Repeat on the neighboring tooth, then move to a clean section.</li>
</ol>
<p>If string floss is hard, interdental brushes or a water flosser are good alternatives — see ${post(S.t19, "flossing vs. water flossing")}.</p>
${box("When to see a dentist sooner", "<ul><li>Bleeding beyond two weeks of daily flossing</li><li>Bleeding without brushing or flossing</li><li>Loose teeth, pus, or receding gums</li><li>Unexplained bruising elsewhere on the body</li></ul>", "rose")}
${GUM_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrGum, SRC.mouthHealthy, SRC.pubmed("interdental cleaning gingivitis Cochrane", "Cochrane: home use of interdental cleaning devices")]),
      },
    ],
    faqs: [
      { question: "Should I stop flossing if my gums bleed?", answer: "No. Gentle daily flossing removes the plaque causing the inflammation. Stopping usually keeps the bleeding going." },
      { question: "How long until gums stop bleeding from flossing?", answer: "Most people see a clear improvement within a week and minimal bleeding by two weeks of daily flossing." },
      { question: "Is a little blood when flossing normal?", answer: "It's common, especially when you start flossing again, but healthy gums shouldn't bleed regularly. Persistent bleeding means inflammation." },
      { question: "Can mouthwash stop bleeding gums?", answer: "An antibacterial rinse can help, but it can't remove plaque between teeth. Flossing or interdental brushes do that." },
    ],
    internal_links: [
      { anchor_text: "Gingivitis vs. periodontitis", target_slug: S.t1 },
      { anchor_text: "Flossing vs. water flossing", target_slug: S.t19 },
      { anchor_text: "How to reduce gum inflammation", target_slug: S.t5 },
      { anchor_text: "Oral probiotics vs. regular probiotics", target_slug: S.t22 },
    ],
    products: ["dentalprime", "prodentim", "dentolyn"],
  },

  // ─── #5 ───────────────────────────────────────────────────────────────
  {
    slug: S.t5,
    title: "How to Reduce Gum Inflammation: A 2-Week Home Plan",
    meta_description:
      "Reduce gum inflammation by removing plaque daily, using a stannous fluoride toothpaste, cleaning between teeth and cutting sugar frequency. A practical 2-week plan.",
    categories: CAT,
    keywords: ["how to reduce gum inflammation", "gum inflammation home remedies", "inflamed gums treatment", "stannous fluoride gums", "salt water rinse gums"],
    featured_image_prompt: "Flat-lay of soft toothbrush, interdental brushes, floss and a glass of water",
    sections: [
      {
        heading: "How do you reduce gum inflammation fast?",
        html: `
${answer("Remove the plaque that drives it: brush twice a day for two minutes with a soft brush angled at the gumline, clean between teeth daily, and use a stannous fluoride toothpaste. Warm salt-water rinses ease soreness. Most plaque-related gum inflammation visibly improves within one to two weeks.")}`,
      },
      {
        heading: "The 2-week plan",
        html: `
${table(
  ["Step", "What to do", "Why"],
  [
    ["1. Brush at the gumline", "Soft bristles, 45° angle, small circles, 2 min twice daily", "Plaque at the gum margin is what inflames tissue"],
    ["2. Clean between teeth", "Floss, interdental brushes or water flosser, once daily", "Toothbrushes miss ~1/3 of tooth surfaces"],
    ["3. Switch toothpaste", "Stannous fluoride formula", "Antibacterial action against gingivitis plus cavity protection"],
    ["4. Rinse smart", "Warm salt water for comfort; antiseptic rinse short-term if your dentist advises", "Soothes; reduces bacterial load"],
    ["5. Cut sugar frequency", "Keep sweet foods to mealtimes", "Fewer acid and plaque-feeding episodes"],
    ["6. Clean your tongue", "Scraper or brush, once daily", "Reduces bacterial reservoir"],
    ["7. Book a cleaning", "If you have visible tartar", "Tartar can’t be brushed off"],
  ]
)}`,
      },
      {
        heading: "Do natural remedies work?",
        html: `
<ul>
<li><strong>Salt water:</strong> soothing and low-risk; it doesn’t remove plaque.</li>
<li><strong>Green tea:</strong> some small studies link regular drinking with better gum measures.</li>
<li><strong>Aloe vera gel and turmeric gels:</strong> small trials show some benefit as add-ons, not replacements.</li>
<li><strong>Oil pulling:</strong> limited evidence; see ${post(S.t20, "oil pulling")}.</li>
<li><strong>Omega-3s and vitamin C:</strong> deficiency worsens gum health; adequate intake supports healing.</li>
<li><strong>Oral probiotics:</strong> several trials of <em>L. reuteri</em> lozenges report less gum bleeding — see ${post(S.t22, "the strains studied")}.</li>
</ul>
${box("What not to do", "<ul><li>Don’t stop cleaning a sore area — plaque is the cause.</li><li>Don’t put aspirin on your gums; it can burn tissue.</li><li>Don’t use hydrogen peroxide at full strength.</li></ul>", "amber")}`,
      },
      {
        heading: "When home care is not enough",
        html: `
<p>If inflammation hasn’t improved after two weeks, or you notice receding gums or loose teeth, you may have periodontitis, which needs professional treatment (${post(S.t1, "here’s how to tell")}).</p>
${GUM_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrGum, SRC.pubmed("stannous fluoride dentifrice gingivitis", "PubMed: stannous fluoride toothpaste and gingivitis"), SRC.pubmed("Lactobacillus reuteri gingivitis", "PubMed: L. reuteri and gingivitis")]),
      },
    ],
    faqs: [
      { question: "What is the fastest way to calm inflamed gums?", answer: "Thorough plaque removal twice a day plus daily interdental cleaning. A warm salt-water rinse eases discomfort in the meantime." },
      { question: "Which toothpaste is best for gum inflammation?", answer: "Stannous fluoride toothpastes have good evidence for reducing gingivitis and bleeding, along with protecting against cavities." },
      { question: "Can vitamins help gum inflammation?", answer: "Correcting a deficiency, especially vitamin C, helps. Extra vitamins beyond adequate intake haven't been shown to treat gum disease." },
    ],
    internal_links: [
      { anchor_text: "Swollen gums: 8 common causes", target_slug: S.t2 },
      { anchor_text: "Gums bleeding when flossing", target_slug: S.t4 },
      { anchor_text: "Oil pulling: does it work?", target_slug: S.t20 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
    ],
    products: ["dentalprime", "prodentim", "dentolyn"],
  },
];
