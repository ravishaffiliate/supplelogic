import { S, type DraftPost } from "./slugs";
import {
  SRC,
  answer,
  box,
  bridge,
  category,
  cite,
  dentalHub,
  post,
  review,
  sources,
  table,
} from "./html";

const CAT = ["Dental Health", "Oral Supplements"];

export const SUPPLEMENT_POSTS: DraftPost[] = [
  // ─── #21 ──────────────────────────────────────────────────────────────
  {
    slug: S.t21,
    title: "What Is the Oral Microbiome? The 700 Species Living in Your Mouth",
    meta_description:
      "The oral microbiome is the community of 700+ bacterial species in your mouth. Learn which strains protect gums and breath, what tips the balance, and how to support it.",
    categories: CAT,
    keywords: [
      "oral microbiome",
      "mouth bacteria",
      "good bacteria in mouth",
      "Streptococcus salivarius K12",
      "oral dysbiosis",
    ],
    featured_image_prompt:
      "Clean scientific illustration of diverse oral bacteria colonies on a tooth and gum surface, emerald and cream palette",
    sections: [
      {
        heading: "What is the oral microbiome?",
        html: `
${answer("The oral microbiome is the community of more than 700 species of bacteria, plus fungi and viruses, that live on your teeth, gums, tongue and cheeks. Most are harmless or protective. Problems such as gum disease, cavities and bad breath start when that balance shifts toward a few harmful species.")}
<p>Your mouth is the second most diverse microbial site in the body after the gut. The Human Oral Microbiome Database, maintained with NIH support, catalogs roughly 770 bacterial taxa, and any one person typically carries a few hundred of them at a time.</p>
<p>The important idea is not “bacteria are bad.” It is that <em>which</em> bacteria dominate decides whether your mouth stays healthy. Researchers call a shift toward harmful species <strong>dysbiosis</strong>.</p>`,
      },
      {
        heading: "The bacteria that help vs. the ones that harm",
        html: `
${table(
  ["Microbe", "Where it lives", "Role"],
  [
    ["<em>Streptococcus salivarius</em>", "Tongue, throat", "Early, protective colonizer. Strains K12 and M18 produce natural antimicrobial peptides (salivaricins)."],
    ["<em>Lactobacillus reuteri</em> / <em>paracasei</em>", "Saliva, gums", "Studied probiotic species that compete with pathogens and may calm gum inflammation."],
    ["<em>Streptococcus mutans</em>", "Tooth surfaces", "Ferments sugar into acid that dissolves enamel — the main cavity driver."],
    ["<em>Porphyromonas gingivalis</em>", "Below the gumline", "“Keystone” pathogen in periodontitis; disrupts the immune response."],
    ["<em>Fusobacterium nucleatum</em>", "Plaque", "A “bridge” species that helps harmful bacteria attach to plaque."],
    ["Sulfur-producing anaerobes", "Back of the tongue", "Break down proteins into the volatile sulfur compounds behind bad breath."],
  ],
  "Simplified overview. Many species are neither purely good nor bad — context matters."
)}`,
      },
      {
        heading: "What pushes the oral microbiome out of balance",
        html: `
<ul>
<li><strong>Frequent sugar and refined carbs.</strong> Every sugar exposure feeds acid-producing <em>S. mutans</em> and lowers the mouth’s pH for 20–30 minutes.</li>
<li><strong>Dry mouth.</strong> Saliva carries minerals, antibodies and enzymes. Less saliva (medications, mouth breathing, alcohol) favors odor-causing anaerobes — see ${post(S.t15, "dry mouth and bad breath")}.</li>
<li><strong>Plaque left in place.</strong> Undisturbed plaque matures from friendly early colonizers into a low-oxygen biofilm that harbors gum pathogens.</li>
<li><strong>Smoking and vaping.</strong> Both are linked to a higher share of periodontal pathogens.</li>
<li><strong>Daily broad-spectrum antiseptic rinses.</strong> Strong rinses kill indiscriminately. They have a role, but using them constantly without a reason may also reduce beneficial species.</li>
</ul>`,
      },
      {
        heading: "Why the oral microbiome matters beyond your mouth",
        html: `
<p>Periodontitis affects about 42% of U.S. adults over 30, according to ${cite("https://www.cdc.gov/oral-health/", "CDC national survey data")}. Research has linked chronic gum inflammation with cardiovascular disease and blood-sugar control. These are associations, not proof that mouth bacteria cause those conditions, but they are one more reason to keep gum inflammation down.</p>
<p>Oral bacteria also help convert dietary nitrate (from leafy greens and beets) into nitrite, a step in the body’s nitric-oxide pathway. This is one reason dentists are cautious about killing off oral bacteria wholesale.</p>`,
      },
      {
        heading: "How to support a healthy oral microbiome",
        html: `
<ol>
<li><strong>Disrupt plaque twice daily.</strong> Brush for two minutes and clean between teeth — mechanical removal is still the foundation (${post(S.t17, "how long to brush")}).</li>
<li><strong>Cut sugar frequency, not just quantity.</strong> Five small sugary sips across a day do more harm than one dessert with a meal.</li>
<li><strong>Use xylitol strategically.</strong> <em>S. mutans</em> takes it up but can’t ferment it for energy — see ${post(S.t24, "xylitol for teeth")}.</li>
<li><strong>Clean your tongue.</strong> The back of the tongue holds much of the odor-causing biofilm (${post(S.t18, "tongue scraping")}).</li>
<li><strong>Consider oral-specific probiotics.</strong> Strains such as <em>S. salivarius</em> K12/M18 and <em>L. reuteri</em> are chosen because they colonize the mouth. Swallowed gut probiotics are a different tool — see ${post(S.t22, "oral probiotics vs. regular probiotics")}.</li>
</ol>
${dentalHub(
  "Once mechanical cleaning is consistent, an oral probiotic chewable is the most direct way to add beneficial strains back to your mouth.",
  ["prodentim", "provadent", "dentalprime"]
)}`,
      },
      {
        heading: "Sources",
        html: sources([
          cite("https://www.homd.org/", "Human Oral Microbiome Database (eHOMD)"),
          SRC.cdcOral,
          SRC.nidcrGum,
          SRC.pubmed("Streptococcus salivarius K12 oral health", "PubMed: Streptococcus salivarius K12 studies"),
          SRC.pubmed("Porphyromonas gingivalis keystone pathogen", "PubMed: P. gingivalis keystone pathogen hypothesis"),
        ]),
      },
    ],
    faqs: [
      {
        question: "How many bacteria live in the human mouth?",
        answer:
          "Around 700–770 bacterial species have been identified in human mouths, and a single person typically carries a few hundred at any one time, alongside fungi and viruses.",
      },
      {
        question: "Can you reset your oral microbiome?",
        answer:
          "You can shift it. Consistent plaque removal, less frequent sugar, enough saliva and oral-specific probiotic strains all move the balance toward protective species over weeks, though no product ‘resets’ it overnight.",
      },
      {
        question: "Does mouthwash kill good bacteria?",
        answer:
          "Strong antiseptic rinses such as chlorhexidine kill bacteria indiscriminately. They are useful short term when a dentist prescribes them, but routine daily use without a reason may also reduce beneficial species.",
      },
      {
        question: "Is the oral microbiome linked to gut health?",
        answer:
          "Yes. You swallow over a liter of saliva and its bacteria each day, and some oral species are found in the gut. Researchers are still mapping how much this matters for health.",
      },
    ],
    internal_links: [
      { anchor_text: "Oral probiotics vs. regular probiotics", target_slug: S.t22 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
      { anchor_text: "Xylitol for teeth: dose and timing", target_slug: S.t24 },
      { anchor_text: "Gingivitis vs. periodontitis", target_slug: S.t1 },
    ],
    products: ["prodentim", "provadent", "dentalprime"],
  },

  // ─── #22 ──────────────────────────────────────────────────────────────
  {
    slug: S.t22,
    title: "Oral Probiotics vs. Regular Probiotics: K12, M18 and Why Format Matters",
    meta_description:
      "Oral probiotics use strains like S. salivarius K12 and M18 that colonize the mouth; regular probiotics target the gut. Compare strains, CFUs and delivery formats.",
    categories: CAT,
    keywords: [
      "oral probiotics vs regular probiotics",
      "BLIS K12",
      "BLIS M18",
      "Lactobacillus reuteri gums",
      "best oral probiotic",
    ],
    featured_image_prompt:
      "Side-by-side of a chewable oral probiotic lozenge and a swallowable gut probiotic capsule on a clean surface",
    sections: [
      {
        heading: "What is the difference between oral and regular probiotics?",
        html: `
${answer("Oral probiotics contain strains chosen to live in the mouth — such as Streptococcus salivarius K12 and M18 — and are dissolved or chewed so they reach your teeth, gums and tongue. Regular probiotics are swallowed capsules of gut strains designed to survive stomach acid and work in the intestine, not the mouth.")}
<p>Both are “good bacteria,” but they are built for different addresses. Taking a gut capsule for bad breath is a bit like planting seeds in the wrong field: they pass straight by the place you want them to grow.</p>`,
      },
      {
        heading: "Side-by-side comparison",
        html: table(
          ["", "Oral probiotics", "Regular (gut) probiotics"],
          [
            ["Target", "Teeth, gums, tongue, throat", "Small and large intestine"],
            ["Typical strains", "<em>S. salivarius</em> K12, M18; <em>L. reuteri</em>; <em>L. paracasei</em>; <em>L. salivarius</em>", "<em>L. acidophilus</em>, <em>L. rhamnosus</em> GG, <em>Bifidobacterium</em> species"],
            ["Format", "Chewable, lozenge, melt-in-mouth tablet, powder", "Swallowed capsule (often enteric-coated)"],
            ["Typical dose", "~1 billion CFU (K12/M18 products often list 1 bn)", "1–50+ billion CFU"],
            ["How to take", "Dissolve slowly after brushing; no food or drink for 30 min", "Swallow with water, often with food"],
            ["Best for", "Breath, gum comfort, plaque balance", "Digestion, antibiotic-related diarrhea"],
            ["Downside", "Needs daily, consistent use; effect fades if stopped", "Little to no contact time in the mouth"],
          ]
        ),
      },
      {
        heading: "The strains that actually have oral research",
        html: `
<h3>BLIS K12 — throat and breath</h3>
<p><em>Streptococcus salivarius</em> K12 was isolated from the saliva of a healthy New Zealand child and developed at the University of Otago. It produces salivaricins A2 and B, natural antimicrobial peptides that target some odor-causing and throat bacteria. Early trials (Burton et al., <em>Journal of Applied Microbiology</em>, 2006) found it reduced volatile sulfur compound levels in people with halitosis.</p>
<h3>BLIS M18 — teeth and gums</h3>
<p><em>S. salivarius</em> M18 also makes salivaricins and produces the enzymes dextranase and urease. Dextranase breaks down the sticky polysaccharides in plaque; urease helps neutralize acid. Small trials in children reported lower plaque scores and fewer <em>S. mutans</em>.</p>
<h3><em>Lactobacillus reuteri</em> and <em>L. paracasei</em> — gums</h3>
<p>Specific <em>L. reuteri</em> strains (DSM 17938 and ATCC PTA 5289) have been tested as lozenges in people with gingivitis, with several trials reporting less bleeding on probing. <em>L. paracasei</em> is common in oral blends, including ${review("prodentim", "ProDentim")}.</p>
${box(
  "Read the label for these 3 things",
  `<ol><li><strong>The strain, not just the species.</strong> “<em>S. salivarius</em>” is not the same as “<em>S. salivarius</em> K12.” Research is strain-specific.</li><li><strong>CFU at expiry, not at manufacture.</strong> Live counts fall over time.</li><li><strong>A chewable or dissolving format.</strong> If it is a capsule you swallow, it is not working in your mouth.</li></ol>`,
  "amber"
)}`,
      },
      {
        heading: "Why swallowing an oral probiotic wastes it",
        html: `
<p>Oral strains need contact time with the surfaces they are meant to colonize. When you let a tablet dissolve slowly, the bacteria coat your tongue and gumline and have a chance to attach. Swallow it whole and most of it lands in stomach acid within seconds.</p>
<p>That is also why timing matters: taking it right after brushing and flossing (when competing plaque is lowest) and then not eating or drinking for about 30 minutes gives the strains the best chance. Full routine: ${post(S.t25, "best time to take oral probiotics")}.</p>`,
      },
      {
        heading: "Can you take both?",
        html: `
<p>Yes. They don’t compete — one works in your mouth, the other in your gut. Many people take a gut probiotic with breakfast and an oral probiotic after brushing at night.</p>
<p>Be realistic about what an oral probiotic does: it supports a balanced oral microbiome. It does not reverse periodontitis, regrow gums or replace cleanings. If you have bleeding, swelling or loose teeth, start with ${post(S.t1, "a dental diagnosis")}.</p>
${dentalHub(
  "If mouthwash only masks odor for a short while, the issue is often bacterial imbalance — which is exactly what oral-specific strains are chosen for.",
  ["prodentim", "provadent", "dentalprime", "dentolyn"]
)}`,
      },
      {
        heading: "Sources",
        html: sources([
          SRC.pubmed("Burton 2006 Streptococcus salivarius K12 halitosis", "Burton JP et al. 2006 — S. salivarius K12 and halitosis (PubMed)"),
          SRC.pubmed("Streptococcus salivarius M18 dental caries children", "PubMed: S. salivarius M18 and dental plaque/caries"),
          SRC.pubmed("Lactobacillus reuteri gingivitis lozenge randomized", "PubMed: L. reuteri lozenges in gingivitis trials"),
          SRC.ods,
        ]),
      },
    ],
    faqs: [
      {
        question: "Can I use a regular probiotic for bad breath?",
        answer:
          "Not effectively. Swallowed gut probiotics spend almost no time in the mouth. For breath, look for oral strains such as S. salivarius K12 in a lozenge or chewable that you let dissolve.",
      },
      {
        question: "What is the difference between K12 and M18?",
        answer:
          "Both are Streptococcus salivarius strains. K12 is studied mainly for breath and throat health; M18 is studied for teeth and gums because it also produces dextranase and urease, which act on plaque and acid.",
      },
      {
        question: "How many CFUs should an oral probiotic have?",
        answer:
          "Oral products usually contain around 1 billion CFU or more per dose. The specific strain and a dissolve-in-mouth format matter more than a very high CFU count.",
      },
      {
        question: "How long do oral probiotics take to work?",
        answer:
          "Most studies run 2–12 weeks. Breath changes are often reported within two to four weeks of daily use; effects fade if you stop.",
      },
    ],
    internal_links: [
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
      { anchor_text: "What is the oral microbiome?", target_slug: S.t21 },
      { anchor_text: "Are dental supplements FDA approved?", target_slug: S.t23 },
      { anchor_text: "Morning breath vs. chronic bad breath", target_slug: S.t11 },
    ],
    products: ["prodentim", "provadent", "dentalprime", "dentolyn"],
  },

  // ─── #23 ──────────────────────────────────────────────────────────────
  {
    slug: S.t23,
    title: "Are Dental Supplements FDA Approved? What DSHEA Really Means",
    meta_description:
      "No dental supplement is FDA approved — supplements are regulated, not approved, under DSHEA. Here is what that means and the 3 label checks to make before you buy.",
    categories: CAT,
    keywords: [
      "are dental supplements FDA approved",
      "DSHEA",
      "supplement regulation",
      "GMP certified supplements",
      "third-party tested supplements",
    ],
    featured_image_prompt:
      "Close-up of a supplement facts label with a magnifying glass, neutral clinical style",
    sections: [
      {
        heading: "Are dental supplements FDA approved?",
        html: `
${answer("No. The FDA does not approve any dietary supplement, including dental and oral probiotic products. Supplements are regulated under the 1994 Dietary Supplement Health and Education Act (DSHEA): the manufacturer is responsible for safety and truthful labeling, and the FDA can act after a product reaches the market.")}
<p>If a supplement website says “FDA approved,” treat it as a red flag. What a legitimate brand <em>can</em> say is that it is made in an <strong>FDA-registered facility</strong> that follows <strong>current Good Manufacturing Practices (cGMP)</strong>. Those are real requirements, but they are not product approval.</p>
<p>We review dental supplements on this site and earn affiliate commissions, so we think you should know exactly what this means before you buy anything — including the products we cover.</p>`,
      },
      {
        heading: "FDA approval vs. FDA regulation",
        html: table(
          ["", "Drugs (e.g., prescription fluoride, chlorhexidine)", "Dietary supplements (e.g., oral probiotics)"],
          [
            ["Pre-market approval", "Yes — clinical trials reviewed by FDA", "No"],
            ["Must prove it works", "Yes, for each claimed use", "No; claims must be truthful and not misleading"],
            ["Safety responsibility", "Shared; FDA reviews before sale", "Manufacturer; FDA acts after problems appear"],
            ["Allowed claims", "Treat, cure, prevent a disease", "Structure/function only (e.g., “supports gum health”)"],
            ["Required label disclaimer", "No", "Yes, next to any structure/function claim"],
            ["Manufacturing rules", "Drug cGMP", "Dietary supplement cGMP (21 CFR Part 111)"],
          ]
        ),
      },
      {
        heading: "What DSHEA does require",
        html: `
<ul>
<li><strong>cGMP manufacturing.</strong> Companies must follow 21 CFR Part 111 — identity testing of ingredients, batch records, contamination controls. The FDA inspects facilities.</li>
<li><strong>Accurate labels.</strong> A Supplement Facts panel listing ingredients and amounts (or the total of a proprietary blend).</li>
<li><strong>The disclaimer.</strong> Any claim like “supports healthy gums” must carry: <em>“This statement has not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.”</em></li>
<li><strong>New ingredient notification.</strong> Ingredients not sold before 1994 need a New Dietary Ingredient notification to the FDA before use.</li>
<li><strong>Adverse event reporting.</strong> Serious adverse events must be reported to the FDA.</li>
</ul>
<p>What a dental supplement legally <strong>cannot</strong> claim: that it cures gum disease, reverses periodontitis, regrows gums, heals cavities or replaces a dentist. If you see those claims, the brand is either breaking the rules or relying on fine print.</p>`,
      },
      {
        heading: "3 label checks before you buy",
        html: `
${box(
  "The SuppleLogic 3-point label check",
  `<ol>
<li><strong>GMP + facility statement.</strong> Look for “manufactured in an FDA-registered, cGMP-compliant facility” — and be wary of “FDA approved.”</li>
<li><strong>Transparent amounts, not just a proprietary blend.</strong> A “proprietary blend 500 mg” hides how much of each ingredient you get. Named strains with CFU counts (e.g., “<em>S. salivarius</em> K12, 1 billion CFU”) are a sign of confidence.</li>
<li><strong>Independent testing.</strong> Third-party seals such as USP Verified or NSF, or a published certificate of analysis, confirm the product contains what the label says and is free of contaminants.</li>
</ol>`,
  "emerald"
)}
<p>Bonus checks: a clear refund policy, a real company address, and claims that sound like “supports” and “helps maintain” rather than “cures” and “eliminates.”</p>`,
      },
      {
        heading: "How to report a problem",
        html: `
<p>If a supplement makes you ill, stop taking it, contact your doctor, and report it through the FDA’s Safety Reporting Portal. You can also check the FDA’s list of warning letters and tainted products before buying.</p>
${bridge(
  `<p>We apply these exact checks in our ${category("dental supplement reviews")} — see how ${review("prodentim", "ProDentim")}, ${review("provadent", "ProvaDent")}, ${review("dentalprime", "DentalPrime")} and ${review("dentolyn", "Dentolyn")} compare on label transparency, format and refund terms.</p>`
)}`,
      },
      {
        heading: "Sources",
        html: sources([
          SRC.fdaSupp,
          cite("https://www.fda.gov/food/information-consumers-using-dietary-supplements/questions-and-answers-dietary-supplements", "FDA: Questions and answers on dietary supplements"),
          cite("https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-111", "21 CFR Part 111 — cGMP for dietary supplements"),
          SRC.ods,
          cite("https://www.quality-supplements.org/", "USP Verified program"),
        ]),
      },
    ],
    faqs: [
      {
        question: "Does the FDA approve any supplements?",
        answer:
          "No. The FDA does not approve dietary supplements for safety or effectiveness before sale. It regulates them under DSHEA and can take action against unsafe or mislabeled products afterwards.",
      },
      {
        question: "What does 'made in an FDA-registered facility' mean?",
        answer:
          "The factory is registered with the FDA and subject to inspection under supplement cGMP rules. It says nothing about whether the specific product works.",
      },
      {
        question: "Is a proprietary blend bad?",
        answer:
          "Not necessarily unsafe, but it hides individual ingredient amounts, so you can't compare doses with research. Transparent per-ingredient amounts are better.",
      },
      {
        question: "Can a dental supplement replace fluoride toothpaste or cleanings?",
        answer:
          "No. Supplements can support a balanced oral microbiome, but brushing with fluoride or another remineralizing paste, cleaning between teeth and professional cleanings remain the foundation.",
      },
    ],
    internal_links: [
      { anchor_text: "Oral probiotics vs. regular probiotics", target_slug: S.t22 },
      { anchor_text: "What is the oral microbiome?", target_slug: S.t21 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
      { anchor_text: "Fluoride vs. fluoride-free toothpaste", target_slug: S.t10 },
    ],
    products: ["prodentim", "provadent", "dentalprime", "dentolyn"],
  },

  // ─── #24 ──────────────────────────────────────────────────────────────
  {
    slug: S.t24,
    title: "Xylitol for Teeth: How It Works, How Much, and When",
    meta_description:
      "Xylitol starves cavity-causing S. mutans because the bacteria can’t ferment it. Studies use about 5–10 g a day in 3–5 doses. Dose, timing and safety explained.",
    categories: CAT,
    keywords: [
      "xylitol for teeth",
      "xylitol dose for teeth",
      "xylitol gum",
      "xylitol vs erythritol",
      "Streptococcus mutans",
    ],
    featured_image_prompt:
      "Xylitol mints and gum pellets beside a birch branch, bright minimal background",
    sections: [
      {
        heading: "Is xylitol good for your teeth?",
        html: `
${answer("Yes. Xylitol is a sugar alcohol that cavity-causing Streptococcus mutans absorbs but cannot ferment, so it produces no acid and gradually loses ground. Studies showing benefit use about 5–10 grams a day split into three to five exposures, usually as gum or mints after meals.")}
<p>It also stimulates saliva when chewed, which helps neutralize acid and deliver minerals back to enamel. Xylitol is not a replacement for brushing with fluoride or a remineralizing toothpaste — it is a helpful extra, especially between meals.</p>`,
      },
      {
        heading: "How xylitol works on cavity bacteria",
        html: `
<ol>
<li><strong>Uptake without payoff.</strong> <em>S. mutans</em> pulls xylitol into the cell as if it were sugar, then spends energy pushing it back out — a “futile cycle” that slows its growth.</li>
<li><strong>Less acid.</strong> Because xylitol is not fermented, the mouth’s pH doesn’t crash after a xylitol mint the way it does after a sugary one.</li>
<li><strong>Less sticky plaque.</strong> With regular use, plaque tends to contain fewer <em>S. mutans</em> and adheres less to teeth.</li>
<li><strong>More saliva.</strong> Chewing anything stimulates saliva; the sweet taste helps further.</li>
</ol>
<p>The FDA allows sugar alcohols like xylitol to carry the claim that they “do not promote tooth decay.” Evidence for actively <em>preventing</em> cavities is more mixed: Cochrane reviewers rated it low-certainty, so treat xylitol as a supporting habit rather than a stand-alone treatment.</p>`,
      },
      {
        heading: "How much xylitol, and when",
        html: `
${table(
  ["Goal", "Daily amount", "How"],
  [
    ["Cavity-risk reduction (adults)", "5–10 g", "Split across 3–5 exposures, e.g., gum or mints after each meal and snack"],
    ["Dry mouth relief", "As needed", "Xylitol lozenges, sprays or gels sipped through the day"],
    ["Children (age 4+)", "Lower amounts, by product label", "Only gum/mints appropriate for age (choking risk); ask your dentist"],
  ],
  "Doses reflect amounts used in published studies; check how many grams each piece contains."
)}
<p><strong>Timing:</strong> right after eating is the most useful moment, when acid is highest. Chew for about five minutes. A piece of xylitol gum usually contains roughly 0.7–1 g, so reaching 6 g a day takes several pieces.</p>
<p>Look for products where xylitol is the <em>first</em> sweetener listed, not one of several.</p>`,
      },
      {
        heading: "Xylitol vs. erythritol vs. sorbitol",
        html: table(
          ["", "Xylitol", "Erythritol", "Sorbitol"],
          [
            ["Fermented by <em>S. mutans</em>", "No", "No", "Slowly"],
            ["Dental evidence", "Most studied", "Promising, fewer trials", "Weaker"],
            ["Digestive tolerance", "Moderate — gas/loose stools at high doses", "Better tolerated", "Lowest"],
            ["Safe for dogs", "<strong>No — toxic</strong>", "Generally yes", "Generally yes"],
          ]
        ),
      },
      {
        heading: "Safety: side effects and pets",
        html: `
${box(
  "Before you start",
  `<ul><li><strong>Build up slowly.</strong> Large amounts at once can cause bloating or loose stools.</li><li><strong>Keep it away from dogs.</strong> Even small amounts of xylitol can cause dangerous drops in blood sugar and liver damage in dogs.</li><li><strong>Ask your doctor</strong> if you have a medical condition; research on high-dose xylitol and cardiovascular events is ongoing.</li></ul>`,
  "rose"
)}
${dentalHub(
  "If you prefer fluoride-free options or want extra remineralization support, xylitol pairs well with an oral probiotic routine — some oral formulas combine both approaches.",
  ["prodentim", "provadent"]
)}
<p>Related: ${post(S.t10, "fluoride vs. fluoride-free toothpaste")} and ${post(S.t6, "how to rebuild tooth enamel")}.</p>`,
      },
      {
        heading: "Sources",
        html: sources([
          SRC.pubmed("xylitol Streptococcus mutans futile cycle", "PubMed: xylitol and S. mutans metabolism"),
          SRC.pubmed("xylitol dental caries Cochrane review", "Cochrane review: xylitol-containing products for preventing caries"),
          cite("https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-E/section-101.80", "21 CFR 101.80 — dietary sugar alcohols and dental caries claim"),
          cite("https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs", "FDA: Xylitol is dangerous to dogs"),
        ]),
      },
    ],
    faqs: [
      {
        question: "How much xylitol should I take a day for my teeth?",
        answer:
          "Studies generally use about 5–10 grams per day, split into three to five doses, typically gum or mints after meals.",
      },
      {
        question: "Is xylitol better than fluoride?",
        answer:
          "No — they do different jobs. Fluoride strengthens enamel; xylitol reduces acid-producing bacteria. They work well together.",
      },
      {
        question: "Can xylitol reverse cavities?",
        answer:
          "It cannot reverse a cavity that has broken through enamel. Combined with good brushing it may help early, white-spot demineralization re-harden, but a cavity needs a dentist.",
      },
      {
        question: "Is xylitol safe for kids?",
        answer:
          "Generally yes in small amounts, using age-appropriate products. Gum and hard mints are choking hazards for young children, so check with your dentist.",
      },
    ],
    internal_links: [
      { anchor_text: "How to rebuild tooth enamel", target_slug: S.t6 },
      { anchor_text: "Fluoride vs. fluoride-free toothpaste", target_slug: S.t10 },
      { anchor_text: "Dry mouth and bad breath", target_slug: S.t15 },
      { anchor_text: "What is the oral microbiome?", target_slug: S.t21 },
    ],
    products: ["prodentim", "provadent"],
  },

  // ─── #25 ──────────────────────────────────────────────────────────────
  {
    slug: S.t25,
    title: "Best Time to Take Oral Probiotics (Morning or Night?)",
    meta_description:
      "Take oral probiotics at night, after brushing and flossing, and let them dissolve slowly. Avoid food, drink and mouthwash for 30 minutes. Full routine inside.",
    categories: CAT,
    keywords: [
      "best time to take oral probiotics",
      "oral probiotics morning or night",
      "how to take oral probiotics",
      "oral probiotic after brushing",
      "oral probiotic mouthwash",
    ],
    featured_image_prompt:
      "Evening bathroom scene with toothbrush, floss and a chewable probiotic tablet, warm soft light",
    sections: [
      {
        heading: "When is the best time to take an oral probiotic?",
        html: `
${answer("The best time is at night, right after brushing and flossing. Let the lozenge or chewable dissolve slowly, then don’t eat, drink or rinse for at least 30 minutes. Overnight saliva flow drops, so the beneficial bacteria face less disruption and have more time to settle on teeth, gums and tongue.")}
<p>If night doesn’t fit, the second-best slot is right after brushing in the morning. Consistency matters more than the exact hour — oral strains need daily repetition to hold their ground.</p>`,
      },
      {
        heading: "The 5-step routine",
        html: `
<ol>
<li><strong>Brush and clean between teeth.</strong> You are clearing space by removing plaque that already harbors competing bacteria.</li>
<li><strong>Skip antiseptic mouthwash at this moment.</strong> Rinses such as chlorhexidine or high-alcohol formulas can kill the probiotic. Use them in the morning instead, or at least 30 minutes earlier.</li>
<li><strong>Let it dissolve — don’t swallow it.</strong> Move the tablet around your mouth for 1–3 minutes so it coats your tongue and gumline. Why this matters: ${post(S.t22, "oral vs. regular probiotics")}.</li>
<li><strong>Wait 30 minutes</strong> before eating or drinking anything but plain water — ideally just go to sleep.</li>
<li><strong>Repeat daily for at least 4–8 weeks</strong> before judging the result.</li>
</ol>`,
      },
      {
        heading: "Morning vs. night",
        html: table(
          ["", "Night (after brushing)", "Morning (after brushing)"],
          [
            ["Contact time", "Long — hours with little eating or drinking", "Short — coffee and breakfast soon after"],
            ["Saliva flow", "Low, so less washout", "Normal"],
            ["Best for", "Gum and plaque balance, morning breath", "People who forget at night"],
            ["Watch out for", "Don’t follow with mouthwash", "Wait 30 min before coffee"],
          ]
        ),
      },
      {
        heading: "Common mistakes that cancel the benefit",
        html: `
<ul>
<li><strong>Taking it with coffee or tea.</strong> Heat and acidity are not friendly to live cultures.</li>
<li><strong>Using it straight after mouthwash</strong> or a whitening treatment.</li>
<li><strong>Chewing and swallowing fast.</strong> Thirty seconds is not enough contact time.</li>
<li><strong>Storing it in a hot bathroom or car.</strong> Follow the label; some products need refrigeration.</li>
<li><strong>Stopping after a week.</strong> Most studies run several weeks, and benefits fade when you stop.</li>
</ul>`,
      },
      {
        heading: "Do oral probiotics interact with antibiotics?",
        html: `
<p>Antibiotics can kill probiotic bacteria. If you are on a course, take the probiotic at least two to three hours away from the antibiotic dose, or wait until the course ends — and ask your prescriber. People who are immunocompromised, have heart valve conditions or are seriously ill should talk to their doctor before using any live-bacteria product.</p>
${dentalHub(
  "Mechanical cleaning removes plaque, while an oral probiotic helps repopulate good bacteria — the two work best as a night-time pair.",
  ["prodentim", "provadent", "dentalprime"]
)}
<p>Still deciding whether a supplement is trustworthy? Use our ${post(S.t23, "3 label checks")} first.</p>`,
      },
      {
        heading: "Sources",
        html: sources([
          SRC.pubmed("oral probiotic lozenge Streptococcus salivarius halitosis", "PubMed: oral probiotic lozenge studies"),
          SRC.nidcrDryMouth,
          SRC.ods,
        ]),
      },
    ],
    faqs: [
      {
        question: "Should I take oral probiotics before or after brushing?",
        answer:
          "After. Brushing and flossing first removes plaque and debris so the probiotic bacteria have room to settle.",
      },
      {
        question: "Can I drink water after an oral probiotic?",
        answer:
          "Ideally wait 30 minutes. A small sip of plain water is unlikely to matter much, but avoid coffee, juice, alcohol and food.",
      },
      {
        question: "Can I use mouthwash and oral probiotics together?",
        answer:
          "Yes, if you separate them. Use antiseptic mouthwash in the morning and the probiotic at night, or leave at least 30 minutes between them.",
      },
      {
        question: "How long before oral probiotics work?",
        answer:
          "Breath improvements are often reported within 2–4 weeks; gum-related studies typically run 4–12 weeks of daily use.",
      },
    ],
    internal_links: [
      { anchor_text: "Oral probiotics vs. regular probiotics", target_slug: S.t22 },
      { anchor_text: "What is the oral microbiome?", target_slug: S.t21 },
      { anchor_text: "Morning breath vs. chronic bad breath", target_slug: S.t11 },
      { anchor_text: "How long should you brush your teeth?", target_slug: S.t17 },
    ],
    products: ["prodentim", "provadent", "dentalprime"],
  },
];
