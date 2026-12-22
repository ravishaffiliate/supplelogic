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
} from "./html";

const CAT = ["Dental Health", "Bad Breath"];

const BREATH_BRIDGE = dentalHub(
  `If mouthwash only masks odor for a short while, the issue is often bacterial imbalance. Oral probiotic strains such as <em>S. salivarius</em> K12 are chosen for exactly this — see ${post(S.t22, "oral probiotics vs. regular probiotics")}.`,
  ["prodentim", "dentolyn", "provadent"]
);

export const BREATH_POSTS: DraftPost[] = [
  // ─── #11 ──────────────────────────────────────────────────────────────
  {
    slug: S.t11,
    title: "Morning Breath vs. Chronic Bad Breath (Halitosis): How to Tell",
    meta_description:
      "Morning breath fades after brushing and breakfast; chronic halitosis persists all day. Compare causes, a quick self-test and what actually fixes each.",
    categories: CAT,
    keywords: ["morning breath vs bad breath", "chronic bad breath", "halitosis causes", "why does my breath smell in the morning", "volatile sulfur compounds"],
    featured_image_prompt: "Split image: sunrise bedroom vs midday office, a subtle breath icon in each",
    sections: [
      {
        heading: "Is it morning breath or chronic bad breath?",
        html: `
${answer("Morning breath is normal: saliva slows overnight, odor-causing bacteria multiply, and the smell disappears after brushing, cleaning your tongue and eating. Chronic bad breath (halitosis) persists through the day despite brushing. It usually comes from tongue coating, gum disease or dry mouth, and occasionally from the tonsils, sinuses or a medical condition.")}`,
      },
      {
        heading: "Side-by-side comparison",
        html: table(
          ["", "Morning breath", "Chronic halitosis"],
          [
            ["When", "On waking only", "All day, returns soon after brushing"],
            ["Main cause", "Low overnight saliva", "Tongue coating, gum disease, dry mouth"],
            ["Goes away with", "Brushing, tongue cleaning, breakfast, water", "Doesn’t resolve with routine care alone"],
            ["Others notice?", "Rarely", "Often — the person may not"],
            ["Fix", "Night routine + hydration", "Find the source: tongue, gums, dry mouth, tonsils"],
            ["See a professional?", "No", "Yes, if it lasts more than 2–3 weeks of good care"],
          ]
        ),
      },
      {
        heading: "Where bad breath comes from",
        html: `
<p>In most people (often cited as 80–90%), the source is inside the mouth. Bacteria break down proteins into <strong>volatile sulfur compounds (VSCs)</strong> such as hydrogen sulfide and methyl mercaptan. The main reservoirs:</p>
<ul>
<li><strong>The back of the tongue</strong> — a coated tongue is the number-one source (${post(S.t12, "white tongue causes")}).</li>
<li><strong>Gum pockets</strong> — gum disease produces especially foul odors (${post(S.t1, "gingivitis vs. periodontitis")}).</li>
<li><strong>Dry mouth</strong> — less saliva, less washing (${post(S.t15, "dry mouth and bad breath")}).</li>
<li><strong>Tonsil stones</strong>, sinus drainage, and less commonly reflux, diabetes, kidney or liver disease.</li>
</ul>`,
      },
      {
        heading: "Quick self-test",
        html: `
${box("Three ways to check your own breath", "<ol><li><strong>Spoon test:</strong> scrape the back of your tongue with a spoon, wait 30 seconds, smell it.</li><li><strong>Floss test:</strong> floss between back teeth and smell the floss.</li><li><strong>Ask someone you trust</strong> mid-afternoon — the most honest test.</li></ol>")}`,
      },
      {
        heading: "How to fix each",
        html: `
<ul>
<li><strong>Morning breath:</strong> brush and floss before bed, clean your tongue (${post(S.t18, "tongue scraping")}), drink water, avoid alcohol at night, and consider an oral probiotic at bedtime (${post(S.t25, "best time to take it")}).</li>
<li><strong>Chronic halitosis:</strong> everything above, plus a dental check for gum disease, treatment for dry mouth, and a doctor’s visit if the mouth is healthy but odor persists.</li>
</ul>
${BREATH_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.mouthHealthy, SRC.pubmed("halitosis intraoral origin volatile sulfur compounds tongue coating", "PubMed: origins of halitosis and tongue coating"), SRC.nidcrDryMouth]),
      },
    ],
    faqs: [
      { question: "Why does my breath smell even after brushing?", answer: "Usually because the tongue, gum pockets or tonsils weren't cleaned, or because of dry mouth. Brushing teeth alone misses the biggest odor source: the back of the tongue." },
      { question: "Is morning breath normal?", answer: "Yes. Almost everyone has some morning breath because saliva flow drops during sleep." },
      { question: "Can bad breath be a sign of illness?", answer: "Occasionally. Fruity, fishy or ammonia-like odors can point to diabetes, kidney or liver problems. If your mouth is healthy and odor persists, see a doctor." },
    ],
    internal_links: [
      { anchor_text: "Why your breath smells after brushing", target_slug: S.t13 },
      { anchor_text: "White tongue causes", target_slug: S.t12 },
      { anchor_text: "Tongue scraping benefits", target_slug: S.t18 },
      { anchor_text: "Oral probiotics vs. regular probiotics", target_slug: S.t22 },
    ],
    products: ["prodentim", "dentolyn", "provadent"],
  },

  // ─── #12 ──────────────────────────────────────────────────────────────
  {
    slug: S.t12,
    title: "White Tongue: Causes, Self-Check and When to Worry",
    meta_description:
      "A white tongue is usually debris and bacteria trapped between swollen papillae. Use our self-check table to tell coating from thrush, leukoplakia and lichen planus.",
    categories: CAT,
    keywords: ["white tongue", "white tongue causes", "white coating on tongue", "oral thrush", "how to get rid of white tongue"],
    featured_image_prompt: "Simple illustration of a tongue with a light white coating at the back",
    sections: [
      {
        heading: "Why is my tongue white?",
        html: `
${answer("Most white tongues are a harmless coating: dead cells, food debris and bacteria trapped between the tiny bumps (papillae) on your tongue, made worse by dehydration, mouth breathing, smoking or alcohol. It usually clears in days with tongue cleaning and water. A white coating that won’t scrape off, hurts or lasts over two weeks should be checked.")}`,
      },
      {
        heading: "Quick self-check table",
        html: table(
          ["What you see", "Likely cause", "Next step"],
          [
            ["Even white/yellow film, scrapes off, bad breath", "Coated tongue (debris + bacteria)", "Scrape daily, hydrate; clears in days"],
            ["Creamy white patches, wipe off to red, sore areas; after antibiotics, inhaled steroids or dentures", "Oral thrush (<em>Candida</em>)", "See a doctor or dentist for antifungal treatment"],
            ["White patch that <strong>won’t</strong> scrape off", "Leukoplakia", "<strong>Dental/medical exam</strong> — some patches are precancerous"],
            ["Lacy white lines, sometimes sore", "Oral lichen planus", "Exam; it’s managed long-term"],
            ["Map-like patches that move over days", "Geographic tongue", "Harmless; avoid trigger foods if sore"],
            ["White tongue + dry mouth", "Dehydration / medication", "Water, xylitol, ask about medications"],
          ]
        ),
      },
      {
        heading: "How to clear a coated tongue",
        html: `
<ol>
<li><strong>Scrape once or twice a day</strong> from back to front, 5–10 strokes (${post(S.t18, "how to tongue scrape")}).</li>
<li><strong>Drink water through the day</strong>; limit alcohol.</li>
<li><strong>Breathe through your nose</strong> — mouth breathing dries the tongue.</li>
<li><strong>Stop smoking.</strong></li>
<li><strong>Eat fibrous foods</strong> such as apples and carrots that naturally clean the tongue surface.</li>
<li><strong>Support oral bacteria balance</strong> — an oral probiotic after evening cleaning targets the tongue, where <em>S. salivarius</em> naturally lives (${post(S.t21, "oral microbiome")}).</li>
</ol>
${box("See a professional if", "<ul><li>A white patch can’t be wiped or scraped off</li><li>It lasts more than two weeks</li><li>There is pain, a lump, bleeding or difficulty swallowing</li><li>You have a weakened immune system</li></ul>", "rose")}
${BREATH_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.mouthHealthy, SRC.pubmed("tongue coating halitosis", "PubMed: tongue coating and halitosis"), SRC.pubmed("oral leukoplakia malignant transformation", "PubMed: oral leukoplakia")]),
      },
    ],
    faqs: [
      { question: "How long does white tongue last?", answer: "A simple coating often clears within a few days of tongue cleaning and hydration. If it persists beyond two weeks, have it checked." },
      { question: "Is white tongue a sign of infection?", answer: "Sometimes. Oral thrush is a fungal infection that looks like creamy white patches. Most white tongues are just debris and bacteria." },
      { question: "Does a white tongue cause bad breath?", answer: "Often, yes. The coating hosts the bacteria that produce sulfur compounds." },
    ],
    internal_links: [
      { anchor_text: "Tongue scraping benefits", target_slug: S.t18 },
      { anchor_text: "Morning breath vs. chronic bad breath", target_slug: S.t11 },
      { anchor_text: "Dry mouth and bad breath", target_slug: S.t15 },
      { anchor_text: "What is the oral microbiome?", target_slug: S.t21 },
    ],
    products: ["prodentim", "dentolyn", "provadent"],
  },

  // ─── #13 ──────────────────────────────────────────────────────────────
  {
    slug: S.t13,
    title: "Why Does My Breath Smell Even After Brushing? 7 Hidden Causes",
    meta_description:
      "If your breath smells right after brushing, the source is usually your tongue, gum pockets, tonsils or dry mouth — not your teeth. Find the cause and the fix.",
    categories: CAT,
    keywords: ["bad breath after brushing", "breath smells even after brushing", "does mouthwash cure bad breath", "tonsil stones bad breath", "persistent bad breath"],
    featured_image_prompt: "Toothbrush and mouthwash with a question mark, minimal style",
    sections: [
      {
        heading: "Why does my breath still smell after I brush?",
        html: `
${answer("Because brushing cleans tooth surfaces, while most odor comes from elsewhere: the back of the tongue, gum pockets, between teeth, tonsil stones, or a dry mouth. Mouthwash often only masks the smell briefly. Cleaning the tongue, flossing and fixing dry mouth solve most cases; persistent odor needs a dental check.")}`,
      },
      {
        heading: "7 hidden causes",
        html: table(
          ["Cause", "Clue", "Fix"],
          [
            ["Tongue coating", "White/yellow film at the back of the tongue", `Daily ${post(S.t18, "tongue scraping")}`],
            ["Food and plaque between teeth", "Floss smells", "Daily flossing or interdental brushes"],
            ["Gum disease", "Bleeding, puffy gums", `See ${post(S.t1, "gingivitis vs. periodontitis")}`],
            ["Dry mouth", "Sticky mouth, worse with medications", `See ${post(S.t15, "dry mouth guide")}`],
            ["Tonsil stones", "Small white lumps, throat odor", "Gargling; ENT if frequent"],
            ["Dentures or aligners", "Odor from the appliance", "Clean it daily; soak overnight"],
            ["Diet (garlic, onion, keto)", "Odor comes from lungs after digestion", "Passes in 1–3 days; ketosis breath persists while in ketosis"],
          ]
        ),
      },
      {
        heading: "Does mouthwash cure bad breath?",
        html: `
<p>Most cosmetic mouthwashes mask odor briefly. Rinses with ingredients that neutralize sulfur compounds (zinc, chlorine dioxide, cetylpyridinium chloride) work better and longer. But none removes the source: tongue coating, plaque and inflamed gums still need mechanical cleaning. High-alcohol rinses can also dry the mouth and make breath worse later.</p>
${box("A breath-fresh night routine", "<ol><li>Floss</li><li>Brush 2 minutes</li><li>Scrape tongue</li><li>Rinse with a zinc-based mouthwash (optional)</li><li>Wait 30 min, or skip the rinse, and take an oral probiotic</li></ol>")}
${BREATH_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.mouthHealthy, SRC.pubmed("mouthwash halitosis zinc chlorine dioxide randomized", "PubMed: mouthwashes for halitosis"), SRC.nidcrDryMouth]),
      },
    ],
    faqs: [
      { question: "How do I know if my bad breath is from my stomach?", answer: "It's uncommon. Most bad breath starts in the mouth. Reflux can contribute, especially with sour taste or heartburn; ask a doctor if your mouth is healthy but odor persists." },
      { question: "Can tonsil stones cause bad breath?", answer: "Yes. They contain bacteria and sulfur compounds and can cause strong odor even with excellent brushing." },
      { question: "Is alcohol-free mouthwash better for bad breath?", answer: "Generally yes, because alcohol can dry the mouth, which worsens breath over time." },
    ],
    internal_links: [
      { anchor_text: "Morning breath vs. chronic bad breath", target_slug: S.t11 },
      { anchor_text: "Tongue scraping benefits", target_slug: S.t18 },
      { anchor_text: "Dry mouth and bad breath", target_slug: S.t15 },
      { anchor_text: "Oral probiotics vs. regular probiotics", target_slug: S.t22 },
    ],
    products: ["prodentim", "dentolyn", "provadent"],
  },

  // ─── #14 ──────────────────────────────────────────────────────────────
  {
    slug: S.t14,
    title: "Metallic Taste in Your Mouth: 9 Causes and a Quick Self-Check",
    meta_description:
      "A metallic taste is most often caused by medications, gum disease, sinus infections, pregnancy or supplements. Use our self-check table to narrow down the cause.",
    categories: CAT,
    keywords: ["metallic taste in mouth", "metal taste in mouth causes", "dysgeusia", "metallic taste gum disease", "metallic taste pregnancy"],
    featured_image_prompt: "Illustration of a tongue with a coin-shaped taste icon, soft clinical style",
    sections: [
      {
        heading: "What causes a metallic taste in your mouth?",
        html: `
${answer("The most common causes are medications (such as metronidazole, metformin and some blood-pressure drugs), gum disease, colds and sinus infections, pregnancy, and supplements like prenatal vitamins, iron or zinc. It is usually temporary. A metallic taste with bleeding gums points to the mouth; with new medicine, to the drug.")}
<p>Doctors call a distorted sense of taste <strong>dysgeusia</strong>. It’s rarely serious, but it’s worth finding the cause.</p>`,
      },
      {
        heading: "Quick self-check",
        html: table(
          ["Also noticing…", "Likely cause", "What to do"],
          [
            ["Bleeding or puffy gums", "Gingivitis / periodontitis (blood tastes metallic)", `Improve gum care; see ${post(S.t4, "bleeding gums timeline")}`],
            ["Started a new prescription", "Medication side effect", "Ask your prescriber — don’t stop on your own"],
            ["Taking prenatal, iron, zinc or multivitamins", "Supplement taste", "Take with food or at another time"],
            ["Blocked nose, cold, sinus pain", "Upper respiratory infection", "Usually clears as infection resolves"],
            ["Pregnant (especially first trimester)", "Hormonal change", "Mention to your midwife/doctor; often fades"],
            ["Ate pine nuts 1–3 days ago", "“Pine mouth”", "Resolves in days to weeks"],
            ["Recent COVID-19 or flu", "Post-viral taste change", "Usually improves over weeks"],
            ["Dry mouth", "Reduced saliva concentrates tastes", `See ${post(S.t15, "dry mouth guide")}`],
            ["Numbness, confusion, or new chemical exposure", "Neurological or toxic cause", "<strong>Seek medical care</strong>"],
          ]
        ),
      },
      {
        heading: "How to get rid of a metallic taste",
        html: `
<ul>
<li>Brush, floss and clean your tongue twice daily.</li>
<li>Rinse with a baking-soda solution (¼ tsp in a cup of water) to neutralize acidity.</li>
<li>Use plastic cutlery and add citrus, herbs or vinegar to foods if appropriate.</li>
<li>Chew sugar-free xylitol gum to stimulate saliva.</li>
<li>Stay hydrated.</li>
</ul>
${box("See a doctor or dentist if", "<ul><li>The taste lasts more than two weeks without a clear cause</li><li>You have bleeding gums or loose teeth</li><li>You notice other neurological symptoms</li></ul>", "rose")}
${BREATH_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.pubmed("drug-induced dysgeusia metallic taste", "PubMed: drug-induced taste disorders"), cite("https://www.nidcd.nih.gov/health/taste-disorders", "NIDCD: Taste disorders")]),
      },
    ],
    faqs: [
      { question: "Can gum disease cause a metallic taste?", answer: "Yes. Bleeding gums release blood, which tastes metallic. It often improves as gum inflammation is treated." },
      { question: "How long does a metallic taste last?", answer: "It depends on the cause. Infection-related taste changes clear in days to weeks; medication-related ones may last while you take the drug." },
      { question: "Is a metallic taste a sign of something serious?", answer: "Rarely. It's worth seeing a doctor if it persists without explanation or comes with other symptoms." },
    ],
    internal_links: [
      { anchor_text: "Gums bleeding when flossing", target_slug: S.t4 },
      { anchor_text: "Dry mouth and bad breath", target_slug: S.t15 },
      { anchor_text: "White tongue causes", target_slug: S.t12 },
      { anchor_text: "Gingivitis vs. periodontitis", target_slug: S.t1 },
    ],
    products: ["prodentim", "dentolyn", "provadent"],
  },

  // ─── #15 ──────────────────────────────────────────────────────────────
  {
    slug: S.t15,
    title: "Dry Mouth and Bad Breath: Why They Go Together and What Helps",
    meta_description:
      "Saliva washes away odor-causing bacteria, so dry mouth often causes bad breath. Learn the causes of dry mouth and practical fixes, from xylitol to humidifiers.",
    categories: CAT,
    keywords: ["dry mouth bad breath", "dry mouth causes", "xerostomia", "dry mouth at night", "how to fix dry mouth"],
    featured_image_prompt: "Glass of water, xylitol lozenges and a bedside humidifier in calm lighting",
    sections: [
      {
        heading: "Can dry mouth cause bad breath?",
        html: `
${answer("Yes. Saliva constantly rinses away food and bacteria and contains enzymes and oxygen that keep odor-producing anaerobes in check. When saliva drops — from medications, mouth breathing, alcohol, dehydration or conditions like Sjögren’s — those bacteria multiply and release sulfur compounds. Restoring moisture usually improves breath.")}
<p>Dry mouth (xerostomia) also raises cavity risk, because saliva is what neutralizes acid and remineralizes enamel.</p>`,
      },
      {
        heading: "Common causes of dry mouth",
        html: table(
          ["Cause", "Notes"],
          [
            ["Medications", "Hundreds of drugs list dry mouth: antihistamines, antidepressants, blood-pressure and bladder medicines"],
            ["Mouth breathing / snoring", "Worse at night; consider nasal issues or sleep apnea"],
            ["Alcohol, caffeine, smoking, vaping", "All reduce moisture"],
            ["Dehydration", "Exercise, heat, illness"],
            ["Medical conditions", "Diabetes, Sjögren’s syndrome, radiation therapy to head/neck"],
            ["Ageing", "Mostly due to more medications, not age itself"],
          ]
        ),
      },
      {
        heading: "What helps",
        html: `
<ol>
<li><strong>Sip water throughout the day</strong> and keep a glass by the bed.</li>
<li><strong>Chew xylitol gum or suck xylitol lozenges</strong> to stimulate saliva (${post(S.t24, "xylitol guide")}).</li>
<li><strong>Use a bedroom humidifier.</strong></li>
<li><strong>Choose alcohol-free mouthwash</strong> and saliva-substitute gels or sprays.</li>
<li><strong>Ask your doctor about medication alternatives</strong> or timing.</li>
<li><strong>Breathe through your nose;</strong> treat congestion; ask about snoring.</li>
<li><strong>Use fluoride or nHA toothpaste</strong> — dry mouth raises cavity risk (${post(S.t10, "compare options")}).</li>
</ol>
${box("Signs you should mention dry mouth to a doctor", "<ul><li>Dry eyes as well as dry mouth</li><li>Difficulty swallowing or speaking</li><li>Frequent new cavities</li><li>Burning mouth or cracked lips</li></ul>", "amber")}
${BREATH_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.nidcrDryMouth, SRC.mouthHealthy, SRC.pubmed("xerostomia halitosis saliva", "PubMed: saliva flow and halitosis")]),
      },
    ],
    faqs: [
      { question: "Why is my mouth so dry at night?", answer: "Saliva naturally drops during sleep, and mouth breathing, snoring, alcohol or evening medications make it worse." },
      { question: "What drink is best for dry mouth?", answer: "Plain water, sipped often. Avoid sugary, acidic, caffeinated and alcoholic drinks." },
      { question: "Can oral probiotics help dry mouth breath?", answer: "They don't increase saliva, but they may help keep odor-causing bacteria in check alongside hydration and xylitol." },
    ],
    internal_links: [
      { anchor_text: "Morning breath vs. chronic bad breath", target_slug: S.t11 },
      { anchor_text: "Xylitol for teeth", target_slug: S.t24 },
      { anchor_text: "Why breath smells after brushing", target_slug: S.t13 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
    ],
    products: ["prodentim", "dentolyn", "provadent"],
  },
];

