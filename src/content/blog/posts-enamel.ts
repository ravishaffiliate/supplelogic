import { S, type DraftPost } from "./slugs";
import {
  SRC,
  answer,
  box,
  dentalHub,
  post,
  sources,
  table,
} from "./html";

const CAT = ["Dental Health", "Enamel & Teeth"];

const ENAMEL_BRIDGE = dentalHub(
  `If you prefer fluoride-free options or want extra remineralization support, pair a nano-hydroxyapatite paste with ${post(S.t24, "xylitol")} and a balanced oral microbiome — see ${post(S.t10, "fluoride vs. fluoride-free toothpaste")}.`,
  ["provadent", "prodentim"]
);

export const ENAMEL_POSTS: DraftPost[] = [
  // ─── #6 ───────────────────────────────────────────────────────────────
  {
    slug: S.t6,
    title: "How to Rebuild Tooth Enamel: nHA, Stannous vs. Sodium Fluoride",
    meta_description:
      "Enamel can’t regrow, but early damage can be remineralized. Compare nano-hydroxyapatite, stannous fluoride and sodium fluoride, plus the habits that help.",
    categories: CAT,
    keywords: ["how to rebuild tooth enamel", "remineralize teeth", "nano hydroxyapatite", "stannous fluoride vs sodium fluoride", "enamel repair toothpaste"],
    featured_image_prompt: "Microscopic-style illustration of enamel crystals being remineralized, cream and emerald",
    sections: [
      {
        heading: "Can you rebuild tooth enamel?",
        html: `
${answer("Not fully. Enamel has no living cells, so once it is lost it can’t grow back. But early, microscopic mineral loss can be remineralized: fluoride, nano-hydroxyapatite (nHA), saliva and less frequent acid exposure push calcium and phosphate back into weakened enamel before it becomes a cavity.")}
<p>The practical goal is to tilt the daily balance between <em>demineralization</em> (acid attacks) and <em>remineralization</em> (repair) in favor of repair.</p>`,
      },
      {
        heading: "Remineralizing ingredients compared",
        html: `
${table(
  ["", "Nano-hydroxyapatite (nHA)", "Stannous fluoride", "Sodium fluoride"],
  [
    ["How it works", "Same mineral as enamel; fills micro-defects directly", "Forms fluorapatite; tin ions are antibacterial", "Forms more acid-resistant fluorapatite"],
    ["Cavity evidence", "Growing; trials show non-inferior to fluoride in some settings", "Strong", "Strongest, longest track record"],
    ["Sensitivity relief", "Good — seals open tubules", "Good", "Limited"],
    ["Gum benefit", "Limited data", "Yes — reduces gingivitis", "No specific benefit"],
    ["Downsides", "Pricier; fewer long-term studies", "Can cause surface staining", "Fluorosis risk if children swallow too much"],
    ["Best for", "Fluoride-avoiders, sensitivity, kids who swallow paste (ask dentist)", "Gum + enamel + sensitivity in one", "Everyday cavity prevention"],
    ["ADA position", "Not yet ADA-Seal standard", "ADA-accepted products available", "ADA-accepted products available"],
  ]
)}
<p>nHA has been used as an anti-cavity agent in Japan since the 1990s and has become a major search trend elsewhere. It is a legitimate option; the honest caveat is that fluoride still has more decades of large-scale evidence.</p>`,
      },
      {
        heading: "Daily habits that rebuild more than they lose",
        html: `
<ol>
<li><strong>Brush twice daily with a remineralizing paste</strong> — and spit, don’t rinse, so the active ingredient stays on teeth.</li>
<li><strong>Limit acid frequency</strong> — sodas, sports drinks, citrus and vinegar. See ${post(S.t9, "foods that damage enamel")}.</li>
<li><strong>Wait 30–60 minutes to brush after acidic food</strong>; rinse with water first.</li>
<li><strong>Chew xylitol gum after meals</strong> to boost saliva (${post(S.t24, "xylitol guide")}).</li>
<li><strong>Treat dry mouth</strong> — saliva is the body’s own remineralizing fluid (${post(S.t15, "dry mouth")}).</li>
<li><strong>Use a night guard</strong> if you grind.</li>
</ol>
${box("Signs enamel is wearing", `<ul><li>Sensitivity to cold, sweet or acidic foods</li><li>Yellowing as dentin shows through</li><li>Translucent or chipped edges on front teeth</li><li>Chalky white spots — early demineralization (${post(S.t8, "white spots on teeth")})</li></ul>`, "amber")}`,
      },
      {
        heading: "When you need a dentist",
        html: `
<p>Once enamel has broken into a cavity, or wear exposes dentin widely, remineralization can’t fix it. Fillings, bonding or crowns are needed. Early white spots, however, often respond to home care plus professional fluoride varnish.</p>
${ENAMEL_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrDecay, SRC.pubmed("nano-hydroxyapatite toothpaste caries randomized fluoride non-inferiority", "PubMed: nano-hydroxyapatite vs fluoride trials"), SRC.pubmed("stannous fluoride enamel erosion", "PubMed: stannous fluoride and enamel erosion"), SRC.adaSeal]),
      },
    ],
    faqs: [
      { question: "Can enamel grow back?", answer: "No. Enamel has no living cells. Early mineral loss can be remineralized, but lost enamel structure can't regrow." },
      { question: "Is nano-hydroxyapatite as good as fluoride?", answer: "Some clinical trials found nHA toothpaste non-inferior to fluoride for preventing early cavities, but fluoride has far more long-term evidence." },
      { question: "How long does it take to remineralize teeth?", answer: "Early white-spot lesions can improve over weeks to months of consistent care. Results depend on how frequent acid exposure is." },
      { question: "Should I rinse after brushing?", answer: "Spit, don't rinse. Leaving a thin layer of toothpaste lets fluoride or nHA keep working." },
    ],
    internal_links: [
      { anchor_text: "Fluoride vs. fluoride-free toothpaste", target_slug: S.t10 },
      { anchor_text: "White spots on teeth", target_slug: S.t8 },
      { anchor_text: "Foods that damage tooth enamel", target_slug: S.t9 },
      { anchor_text: "Xylitol for teeth", target_slug: S.t24 },
    ],
    products: ["provadent", "prodentim"],
  },

  // ─── #7 ───────────────────────────────────────────────────────────────
  {
    slug: S.t7,
    title: "Sensitive Teeth: Causes, Quick Relief and Long-Term Fixes",
    meta_description:
      "Tooth sensitivity happens when dentin is exposed by enamel wear or gum recession. Find the cause, which toothpaste ingredients help, and when to see a dentist.",
    categories: CAT,
    keywords: ["sensitive teeth", "tooth sensitivity causes", "sensitive teeth toothpaste", "potassium nitrate", "teeth sensitive to cold"],
    featured_image_prompt: "Ice cube near a tooth with nerve channels highlighted, simple medical illustration",
    sections: [
      {
        heading: "Why are my teeth suddenly sensitive?",
        html: `
${answer("Most sensitivity comes from exposed dentin — the layer under enamel full of tiny fluid-filled tubules leading to the nerve. Enamel wear, gum recession, hard brushing, acidic drinks, whitening and grinding expose it. A desensitizing toothpaste with potassium nitrate or stannous fluoride usually helps within two to four weeks.")}`,
      },
      {
        heading: "Self-check: what’s causing it?",
        html: table(
          ["Pattern", "Likely cause", "Action"],
          [
            ["Sharp zing with cold, several teeth, near gumline", "Exposed roots / dentin", "Desensitizing toothpaste; softer brushing"],
            ["After whitening", "Temporary tubule irritation", "Pause whitening; usually settles in days"],
            ["One tooth, lingering pain after hot/cold", "Cavity, crack or nerve irritation", "<strong>See a dentist</strong>"],
            ["Pain on biting", "Cracked tooth or high filling", "See a dentist"],
            ["Worse in the morning, jaw tired", "Grinding", "Night guard"],
            ["After acidic foods / drinks", "Erosion", `Cut acid frequency; see ${post(S.t9, "foods that damage enamel")}`],
          ]
        ),
      },
      {
        heading: "Ingredients that relieve sensitivity",
        html: `
<ul>
<li><strong>Potassium nitrate</strong> — calms the nerve’s response. Needs about two weeks of twice-daily use.</li>
<li><strong>Stannous fluoride</strong> — plugs open tubules and also helps gums.</li>
<li><strong>Arginine + calcium carbonate</strong> — forms a plug over tubules.</li>
<li><strong>Nano-hydroxyapatite</strong> — seals tubules with enamel-like mineral (${post(S.t6, "compare nHA vs. fluoride")}).</li>
</ul>
<p>Tip: after brushing at night, dab a little desensitizing paste on sensitive spots and leave it there.</p>`,
      },
      {
        heading: "Long-term fixes",
        html: `
<ul>
<li>Switch to a soft brush and light pressure (${post(S.t16, "electric brushes with pressure sensors")} help).</li>
<li>Drink acidic drinks with meals, through a straw, and don’t brush for 30–60 minutes after.</li>
<li>Ask your dentist about fluoride varnish, bonding over exposed roots, or a gum graft for recession (${post(S.t3, "receding gums")}).</li>
</ul>
${ENAMEL_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.mouthHealthy, SRC.pubmed("dentin hypersensitivity potassium nitrate dentifrice", "PubMed: dentin hypersensitivity toothpaste trials")]),
      },
    ],
    faqs: [
      { question: "How long does sensitive toothpaste take to work?", answer: "Usually two to four weeks of twice-daily use. Stopping often lets sensitivity return." },
      { question: "Can sensitive teeth go away on their own?", answer: "Sensitivity after whitening often does. Sensitivity from exposed roots or erosion usually needs a change in habits or toothpaste." },
      { question: "Is tooth sensitivity a sign of a cavity?", answer: "It can be, especially if it's one tooth and the pain lingers. Get any persistent, single-tooth sensitivity checked." },
    ],
    internal_links: [
      { anchor_text: "How to rebuild tooth enamel", target_slug: S.t6 },
      { anchor_text: "Receding gums", target_slug: S.t3 },
      { anchor_text: "Foods that damage tooth enamel", target_slug: S.t9 },
      { anchor_text: "Fluoride vs. fluoride-free toothpaste", target_slug: S.t10 },
    ],
    products: ["provadent", "prodentim"],
  },

  // ─── #8 ───────────────────────────────────────────────────────────────
  {
    slug: S.t8,
    title: "White Spots on Teeth: Causes and How to Get Rid of Them",
    meta_description:
      "White spots on teeth are usually early demineralization, fluorosis or enamel hypoplasia. Learn which one you have, what remineralizes, and what dentists can do.",
    categories: CAT,
    keywords: ["white spots on teeth", "white spots after braces", "fluorosis", "demineralization", "how to remove white spots on teeth"],
    featured_image_prompt: "Close-up illustration of a tooth with chalky white spot lesions near the gumline",
    sections: [
      {
        heading: "What causes white spots on teeth?",
        html: `
${answer("White spots are usually early demineralization — enamel losing minerals to plaque acid, common after braces. Other causes are dental fluorosis from too much fluoride during childhood and enamel hypoplasia from developmental defects. Early demineralization spots can often be remineralized; fluorosis and hypoplasia need cosmetic treatment if they bother you.")}`,
      },
      {
        heading: "Which type do you have?",
        html: table(
          ["Type", "Looks like", "Can it improve at home?", "Treatment options"],
          [
            ["Demineralization (early caries)", "Chalky, matte spots near gumline or around old bracket sites", "Often, with remineralizing paste and less sugar", "Fluoride varnish, nHA, resin infiltration"],
            ["Fluorosis", "Symmetrical faint white streaks or flecks on several teeth", "No (cosmetic, not disease)", "Microabrasion, whitening, resin infiltration, veneers"],
            ["Enamel hypoplasia", "Pits or opaque patches, sometimes one tooth", "No", "Bonding, sealants, crowns if weak"],
            ["Dehydration", "Temporary whitish patches on waking", "Yes — fades within hours", "None needed"],
          ]
        ),
      },
      {
        heading: "Timeline: what to expect from remineralization",
        html: `
<ul>
<li><strong>Weeks 1–4:</strong> spots may look slightly more noticeable as surrounding enamel cleans up — keep going.</li>
<li><strong>Months 1–3:</strong> early lesions often harden and become less chalky.</li>
<li><strong>Month 3+:</strong> remaining spots are usually stable; ask about resin infiltration or microabrasion if appearance matters.</li>
</ul>
${box("Don’t whiten first", "Whitening can make demineralization spots temporarily more visible. Remineralize first, then discuss cosmetic options.", "amber")}
<p>Learn the ingredients that rebuild early lesions in ${post(S.t6, "how to rebuild tooth enamel")}, and cut acid exposure using ${post(S.t9, "this food list")}.</p>
${ENAMEL_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrDecay, SRC.pubmed("white spot lesions orthodontic remineralization", "PubMed: white spot lesions after orthodontic treatment"), SRC.cdcOral]),
      },
    ],
    faqs: [
      { question: "Are white spots on teeth cavities?", answer: "Chalky white spots can be the earliest stage of decay, before a hole forms. At this stage they can often be remineralized." },
      { question: "Do white spots from braces go away?", answer: "They often fade partly over months with remineralizing care. Remaining spots can be treated with resin infiltration or microabrasion." },
      { question: "Can whitening remove white spots?", answer: "Whitening may blend them in over time, but can make them more visible at first. Remineralize before whitening." },
    ],
    internal_links: [
      { anchor_text: "How to rebuild tooth enamel", target_slug: S.t6 },
      { anchor_text: "Foods that damage tooth enamel", target_slug: S.t9 },
      { anchor_text: "Fluoride vs. fluoride-free toothpaste", target_slug: S.t10 },
      { anchor_text: "Flossing vs. water flossing with braces", target_slug: S.t19 },
    ],
    products: ["provadent", "prodentim"],
  },

  // ─── #9 ───────────────────────────────────────────────────────────────
  {
    slug: S.t9,
    title: "Foods That Damage Tooth Enamel (and Smarter Swaps)",
    meta_description:
      "Sodas, sports drinks, citrus, sour candy and frequent snacking cause the most enamel damage. See the worst offenders, why frequency matters, and easy swaps.",
    categories: CAT,
    keywords: ["foods that damage tooth enamel", "acidic foods teeth", "worst drinks for teeth", "enamel erosion", "foods good for teeth"],
    featured_image_prompt: "Lineup of soda, sports drink, lemon and sour candy beside water, cheese and nuts",
    sections: [
      {
        heading: "Which foods damage tooth enamel the most?",
        html: `
${answer("The biggest enamel damagers are acidic drinks — soda (including diet), sports and energy drinks, fruit juice — plus sour candy, citrus, and anything sticky and sugary that you snack on often. How often you consume them matters more than how much, because each exposure starts a new 20–30 minute acid attack.")}`,
      },
      {
        heading: "Worst offenders and smarter swaps",
        html: table(
          ["Food / drink", "Why it’s hard on enamel", "Swap or tip"],
          [
            ["Soda (regular and diet)", "Phosphoric/citric acid; diet still erodes", "Sparkling water; drink soda with meals via straw"],
            ["Sports & energy drinks", "Very acidic plus sugar", "Water for workouts under an hour"],
            ["Fruit juice & smoothies", "Acid + concentrated sugar, sipped slowly", "Whole fruit; finish quickly, rinse with water"],
            ["Sour candy", "Among the most acidic foods", "Xylitol mints"],
            ["Lemon water / vinegar shots", "Direct acid bath", "Drink through a straw, then rinse"],
            ["Dried fruit & sticky snacks", "Sugar clings to grooves", "Nuts, cheese"],
            ["Crackers & chips", "Starches break into sugars and lodge in teeth", "Pair with meals; rinse after"],
            ["Wine", "Acidic; red stains, white erodes", "With food, alternate with water"],
          ]
        ),
      },
      {
        heading: "Foods that help protect enamel",
        html: `
<ul>
<li><strong>Cheese and plain yogurt</strong> — calcium and phosphate; cheese raises mouth pH.</li>
<li><strong>Crunchy vegetables</strong> — stimulate saliva.</li>
<li><strong>Nuts</strong> — low sugar, minerals.</li>
<li><strong>Water, especially fluoridated tap water.</strong></li>
<li><strong>Xylitol gum after meals</strong> (${post(S.t24, "how much")}).</li>
</ul>
${box("The 30-minute rule", "After anything acidic, rinse with water and wait 30–60 minutes before brushing. Brushing softened enamel right away can wear it faster.")}
<p>Already seeing wear? Read ${post(S.t6, "how to rebuild enamel")} and ${post(S.t7, "how to ease sensitivity")}.</p>
${ENAMEL_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrDecay, SRC.mouthHealthy, SRC.pubmed("dental erosion beverages pH", "PubMed: beverage acidity and dental erosion")]),
      },
    ],
    faqs: [
      { question: "Is diet soda bad for your teeth?", answer: "Yes for enamel. Diet soda has no sugar but is still acidic enough to erode enamel with frequent sipping." },
      { question: "Is lemon water bad for teeth?", answer: "Daily lemon water can erode enamel over time. Drink it with a straw, don't sip all day, and rinse with plain water afterwards." },
      { question: "What should I eat after sugary food?", answer: "Cheese, water or xylitol gum help neutralize acid and boost saliva." },
    ],
    internal_links: [
      { anchor_text: "How to rebuild tooth enamel", target_slug: S.t6 },
      { anchor_text: "Sensitive teeth", target_slug: S.t7 },
      { anchor_text: "Xylitol for teeth", target_slug: S.t24 },
      { anchor_text: "White spots on teeth", target_slug: S.t8 },
    ],
    products: ["provadent", "prodentim"],
  },

  // ─── #10 ──────────────────────────────────────────────────────────────
  {
    slug: S.t10,
    title: "Fluoride vs. Fluoride-Free Toothpaste: Which Is Better?",
    meta_description:
      "Fluoride toothpaste has the strongest cavity evidence; nano-hydroxyapatite is the best-studied fluoride-free alternative. Compare cost, safety and who each suits.",
    categories: CAT,
    keywords: ["fluoride vs fluoride free toothpaste", "is fluoride free toothpaste good", "hydroxyapatite toothpaste", "stannous fluoride", "fluoride safety"],
    featured_image_prompt: "Two toothpaste tubes, one labeled fluoride and one labeled hydroxyapatite, minimalist",
    sections: [
      {
        heading: "Is fluoride-free toothpaste as good as fluoride?",
        html: `
${answer("For preventing cavities, fluoride toothpaste has the strongest evidence and is what the ADA recommends. Most fluoride-free pastes don’t prevent decay. The exception is nano-hydroxyapatite (nHA), which has shown results comparable to fluoride in some trials. If you avoid fluoride, choose nHA rather than a paste with no active ingredient.")}`,
      },
      {
        heading: "Fluoride vs. fluoride-free: comparison",
        html: table(
          ["", "Sodium fluoride", "Stannous fluoride", "Nano-hydroxyapatite", "Plain “natural” paste"],
          [
            ["Cavity prevention", "Strong", "Strong", "Promising / moderate", "Weak — cleaning only"],
            ["Sensitivity", "Limited", "Good", "Good", "None"],
            ["Gum benefit", "No", "Yes", "Limited data", "No"],
            ["Safe if swallowed (small amounts)", "Use pea-size; supervise kids", "Same", "Yes — biocompatible", "Yes"],
            ["Cost", "$", "$–$$", "$$–$$$", "$–$$"],
            ["Best for", "Most people", "Gums + sensitivity", "Fluoride-avoiders, sensitivity", "Not recommended alone"],
            ["Downside", "Fluorosis risk in young kids who swallow paste", "Possible staining", "Less long-term data, cost", "No remineralizing agent"],
          ]
        ),
      },
      {
        heading: "Is fluoride safe?",
        html: `
<p>At toothpaste levels used correctly — a pea-sized amount for adults, a rice-grain smear for children under three — fluoride is considered safe by the ADA, CDC and WHO. The main documented risk of excess fluoride in childhood is dental fluorosis (${post(S.t8, "white streaks")}). Debate about community water fluoridation is separate from using fluoride toothpaste and spitting it out.</p>`,
      },
      {
        heading: "Which should you choose?",
        html: `
<ul>
<li><strong>High cavity risk</strong> (dry mouth, braces, frequent snacking): fluoride, possibly prescription-strength.</li>
<li><strong>Bleeding gums + sensitivity:</strong> stannous fluoride.</li>
<li><strong>Prefer to avoid fluoride:</strong> nano-hydroxyapatite, plus strict sugar control and ${post(S.t24, "xylitol")}.</li>
<li><strong>Young children who swallow paste:</strong> ask your dentist — options include tiny fluoride amounts or nHA.</li>
</ul>
${box("Get the most from any toothpaste", "<ol><li>Brush two minutes, twice daily.</li><li>Spit, don’t rinse.</li><li>Don’t eat or drink for 30 minutes after night brushing.</li></ol>")}
${ENAMEL_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.adaSeal, SRC.cdcOral, SRC.nidcrDecay, SRC.pubmed("nano-hydroxyapatite fluoride toothpaste randomized caries", "PubMed: nHA vs fluoride toothpaste trials")]),
      },
    ],
    faqs: [
      { question: "Do dentists recommend fluoride-free toothpaste?", answer: "Most recommend fluoride toothpaste. Many accept nano-hydroxyapatite as a reasonable alternative for patients who avoid fluoride." },
      { question: "Is hydroxyapatite better than fluoride?", answer: "Not proven better. Some trials show it's comparable for early cavity prevention and good for sensitivity, but fluoride has more evidence." },
      { question: "Is stannous fluoride better than sodium fluoride?", answer: "Both prevent cavities. Stannous fluoride also reduces gingivitis and sensitivity but can stain; sodium fluoride doesn't stain." },
      { question: "Can kids use fluoride toothpaste?", answer: "Yes, in tiny amounts: a rice-grain smear under age 3 and a pea-sized amount from 3 to 6, with supervision." },
    ],
    internal_links: [
      { anchor_text: "How to rebuild tooth enamel", target_slug: S.t6 },
      { anchor_text: "Xylitol for teeth", target_slug: S.t24 },
      { anchor_text: "White spots on teeth", target_slug: S.t8 },
      { anchor_text: "Are dental supplements FDA approved?", target_slug: S.t23 },
    ],
    products: ["provadent", "prodentim"],
  },
];
