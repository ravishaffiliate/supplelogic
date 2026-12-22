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

const CAT = ["Dental Health", "Daily Oral Care"];

const CARE_BRIDGE = dentalHub(
  `Mechanical cleaning removes plaque, while oral probiotics help repopulate good bacteria. Here’s ${post(S.t25, "the best time to take oral probiotics")} so they fit straight after your evening routine.`,
  ["prodentim", "provadent", "dentalprime"]
);

export const DAILY_CARE_POSTS: DraftPost[] = [
  // ─── #16 ──────────────────────────────────────────────────────────────
  {
    slug: S.t16,
    title: "Electric vs. Manual Toothbrush: Which Cleans Better?",
    meta_description:
      "Research shows oscillating-rotating electric brushes remove about 21% more plaque and reduce gingivitis 11% more than manual brushes. Compare cost, technique and who benefits.",
    categories: CAT,
    keywords: ["electric vs manual toothbrush", "is an electric toothbrush better", "oscillating vs sonic", "best toothbrush for gums", "toothbrush pressure sensor"],
    featured_image_prompt: "Electric toothbrush and manual toothbrush side by side on a light stone surface",
    sections: [
      {
        heading: "Is an electric toothbrush better than a manual one?",
        html: `
${answer("For most people, yes. A Cochrane review found powered brushes reduced plaque by about 21% and gingivitis by 11% more than manual brushes after three months. A manual brush can clean just as well with excellent technique — but built-in timers and pressure sensors make good technique easier to achieve every day.")}`,
      },
      {
        heading: "Electric vs. manual: comparison",
        html: table(
          ["", "Electric (oscillating-rotating / sonic)", "Manual"],
          [
            ["Plaque removal", "Better on average", "Good with excellent technique"],
            ["Gum health", "Better on average", "Good with excellent technique"],
            ["Cost", "$40–$200 + heads every 3 months", "$2–$5 every 3 months"],
            ["Effort", "Low — brush does the motion", "Higher — technique matters more"],
            ["Built-in timer", "Usually", "No"],
            ["Pressure sensor", "Many models", "No"],
            ["Best for", "Braces, limited dexterity, heavy brushers, kids", "Travel, budget, people with great technique"],
            ["Downside", "Cost, charging, noise", "Easy to brush too short or too hard"],
          ]
        ),
      },
      {
        heading: "Oscillating-rotating vs. sonic",
        html: `
<p>Most head-to-head studies give a small edge to <strong>oscillating-rotating</strong> (round head) brushes for plaque and gingivitis, though <strong>sonic</strong> brushes also clearly beat manual. The best brush is the one you’ll use properly for two minutes, twice a day.</p>
${box("How to use an electric toothbrush", "<ol><li>Don’t scrub — guide the head slowly tooth by tooth.</li><li>Angle bristles 45° to the gumline.</li><li>Spend 30 seconds per quadrant (most timers pulse to tell you).</li><li>Let the pressure light warn you when you push too hard.</li></ol>")}
<p>More on timing: ${post(S.t17, "how long you should brush")}. Worried about recession? See ${post(S.t3, "receding gums")}.</p>
${CARE_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.pubmed("Yaacob 2014 powered versus manual toothbrushing Cochrane", "Yaacob M et al. 2014 — Cochrane review: powered vs manual toothbrushing"), SRC.adaSeal, SRC.mouthHealthy]),
      },
    ],
    faqs: [
      { question: "Do dentists recommend electric toothbrushes?", answer: "Many do, especially for people with gum inflammation, braces or limited dexterity. The ADA considers both effective when used correctly." },
      { question: "How often should I replace an electric toothbrush head?", answer: "Every three months, or sooner if bristles splay." },
      { question: "Can electric toothbrushes damage gums?", answer: "Not when used gently. Pressure sensors actually help people who brush too hard." },
    ],
    internal_links: [
      { anchor_text: "How long should you brush your teeth?", target_slug: S.t17 },
      { anchor_text: "Flossing vs. water flossing with braces", target_slug: S.t19 },
      { anchor_text: "Gingivitis vs. periodontitis", target_slug: S.t1 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
    ],
    products: ["prodentim", "provadent", "dentalprime"],
  },

  // ─── #17 ──────────────────────────────────────────────────────────────
  {
    slug: S.t17,
    title: "How Long Should You Brush Your Teeth? The 2-Minute Quadrant Map",
    meta_description:
      "Brush for two minutes, twice a day, spending 30 seconds per quadrant. Most people brush for under a minute. Here is the quadrant map, technique and timing.",
    categories: CAT,
    keywords: ["how long should you brush your teeth", "2 minute brushing", "brushing technique", "brush before or after breakfast", "how often to brush teeth"],
    featured_image_prompt: "Diagram of the mouth split into four quadrants with a 30-second timer on each",
    sections: [
      {
        heading: "How long should you brush your teeth?",
        html: `
${answer("Dentists recommend brushing for two minutes, twice a day — about 30 seconds per quadrant of your mouth. That’s long enough to remove plaque from every surface. Pair it with gentle pressure and a soft brush to avoid wearing down gums. Most people brush for well under a minute.")}`,
      },
      {
        heading: "The 2-minute quadrant map",
        html: `
<div class="not-prose my-8 grid grid-cols-2 gap-3 rounded-2xl border border-stone-200 bg-white p-4 text-center text-sm">
<div class="rounded-xl bg-emerald-50 p-4"><p class="font-semibold text-stone-900">Upper right</p><p class="text-stone-600">0:00 – 0:30</p></div>
<div class="rounded-xl bg-sky-50 p-4"><p class="font-semibold text-stone-900">Upper left</p><p class="text-stone-600">0:30 – 1:00</p></div>
<div class="rounded-xl bg-amber-50 p-4"><p class="font-semibold text-stone-900">Lower right</p><p class="text-stone-600">1:30 – 2:00</p></div>
<div class="rounded-xl bg-rose-50 p-4"><p class="font-semibold text-stone-900">Lower left</p><p class="text-stone-600">1:00 – 1:30</p></div>
<p class="col-span-2 text-xs text-stone-500">In each quadrant: outer surfaces → inner surfaces → chewing surfaces. Finish with your tongue.</p>
</div>`,
      },
      {
        heading: "Technique matters as much as time",
        html: `
<ul>
<li><strong>45° angle</strong> toward the gumline, small circles or short strokes.</li>
<li><strong>Light pressure</strong> — hold the brush like a pen.</li>
<li><strong>Don’t forget inner surfaces</strong> of lower front teeth, where tartar builds fastest.</li>
<li><strong>Spit, don’t rinse</strong>, to leave fluoride or nHA on your teeth.</li>
<li><strong>Clean between teeth once a day</strong> — brushing misses those surfaces.</li>
</ul>`,
      },
      {
        heading: "Timing: before or after breakfast?",
        html: table(
          ["Situation", "Best timing"],
          [
            ["Morning", "Brush before breakfast, or wait 30–60 min after eating"],
            ["After acidic food or drink", "Rinse with water, wait 30–60 min before brushing"],
            ["Night", "Last thing before bed — the most important brush of the day"],
            ["After brushing at night", `No food or drink except water; ideal moment for an ${post(S.t25, "oral probiotic")}`],
          ]
        ),
      },
      {
        heading: "Can you brush too much?",
        html: `
<p>Yes — brushing more than three times a day, or too hard, can contribute to enamel wear and gum recession. Two thorough sessions are better than four rushed ones. If you tend to press hard, an ${post(S.t16, "electric brush with a pressure sensor")} helps.</p>
${CARE_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.mouthHealthy, SRC.ada, SRC.pubmed("toothbrushing duration plaque removal", "PubMed: brushing duration and plaque removal")]),
      },
    ],
    faqs: [
      { question: "Is brushing for one minute enough?", answer: "Studies show plaque removal improves substantially when brushing time rises from one to two minutes. Use a timer." },
      { question: "Should I brush before or after breakfast?", answer: "Either works; if after, wait 30–60 minutes, especially after acidic foods like orange juice." },
      { question: "How many times a day should I brush?", answer: "Twice a day for two minutes. More than three times a day, or with heavy pressure, risks enamel and gum wear." },
    ],
    internal_links: [
      { anchor_text: "Electric vs. manual toothbrush", target_slug: S.t16 },
      { anchor_text: "Tongue scraping benefits", target_slug: S.t18 },
      { anchor_text: "Fluoride vs. fluoride-free toothpaste", target_slug: S.t10 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
    ],
    products: ["prodentim", "provadent", "dentalprime"],
  },

  // ─── #18 ──────────────────────────────────────────────────────────────
  {
    slug: S.t18,
    title: "Tongue Scraping Benefits: Does It Really Fix Bad Breath?",
    meta_description:
      "Tongue scraping removes the coating where most odor-causing bacteria live, reducing bad breath compounds better than brushing alone. How to do it safely.",
    categories: CAT,
    keywords: ["tongue scraping benefits", "how to use a tongue scraper", "tongue scraper vs toothbrush", "tongue cleaning bad breath", "copper tongue scraper"],
    featured_image_prompt: "Stainless steel tongue scraper on a clean bathroom counter",
    sections: [
      {
        heading: "Does tongue scraping work?",
        html: `
${answer("Yes, for breath. The back of the tongue is the largest reservoir of odor-causing bacteria, and studies show scraping reduces the volatile sulfur compounds behind bad breath — slightly more effectively than brushing the tongue. Benefits fade within hours, so it needs to be a daily habit, ideally morning and night.")}`,
      },
      {
        heading: "Benefits, with the evidence level",
        html: table(
          ["Claimed benefit", "Evidence"],
          [
            ["Fresher breath", "Good — reduces VSCs short term"],
            ["Less tongue coating", "Good"],
            ["Better taste perception", "Some small studies"],
            ["Fewer harmful bacteria overall", "Modest, short-lived"],
            ["Detox / “ama” removal", "Traditional claim, no scientific evidence"],
            ["Prevents cavities or gum disease", "Not shown — still need brushing and flossing"],
          ]
        ),
      },
      {
        heading: "How to scrape your tongue",
        html: `
<ol>
<li>Stick out your tongue and place the scraper as far back as is comfortable.</li>
<li>Press gently and pull forward to the tip.</li>
<li>Rinse the scraper; repeat 5–10 times, covering the whole surface.</li>
<li>Rinse your mouth. Clean and dry the scraper.</li>
</ol>
${box("Scraper or toothbrush?", "A U-shaped stainless steel, copper or plastic scraper covers more surface and triggers less gag reflex than a brush. A toothbrush works if that’s what you have — brush back to front gently.")}
<p>Clearing the coating also makes room for beneficial bacteria. Scrape before taking an oral probiotic at night — ${post(S.t25, "full routine")}.</p>
${CARE_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.pubmed("tongue scraper versus toothbrush volatile sulfur compounds", "PubMed: tongue scraper vs toothbrush for VSCs"), SRC.pubmed("tongue cleaning halitosis Cochrane", "Cochrane review: tongue scraping for halitosis")]),
      },
    ],
    faqs: [
      { question: "How often should you scrape your tongue?", answer: "Once or twice a day, usually morning and night after brushing." },
      { question: "Can tongue scraping be harmful?", answer: "Only if you press too hard or use a sharp edge. Gentle strokes are safe." },
      { question: "Is a copper tongue scraper better?", answer: "Copper has some antimicrobial properties, but stainless steel and plastic work just as well for removing coating." },
    ],
    internal_links: [
      { anchor_text: "White tongue causes", target_slug: S.t12 },
      { anchor_text: "Morning breath vs. chronic bad breath", target_slug: S.t11 },
      { anchor_text: "Why breath smells after brushing", target_slug: S.t13 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
    ],
    products: ["prodentim", "provadent", "dentalprime"],
  },

  // ─── #19 ──────────────────────────────────────────────────────────────
  {
    slug: S.t19,
    title: "Flossing vs. Water Flossing With Braces: Which Works Better?",
    meta_description:
      "With braces, water flossers are faster and clean around brackets well; string floss with a threader cleans tight contacts. Compare cost, effort and results.",
    categories: CAT,
    keywords: ["flossing vs water flossing braces", "water flosser braces", "how to floss with braces", "floss threader", "interdental brushes braces"],
    featured_image_prompt: "Teen with braces using a water flosser, bright bathroom, friendly style",
    sections: [
      {
        heading: "Is a water flosser better than floss for braces?",
        html: `
${answer("For most people with braces, a water flosser is easier and cleans around brackets and wires very effectively — studies in orthodontic patients found it removed more plaque than string floss. String floss with a threader still cleans tight contacts best. The ideal routine combines a water flosser with occasional threaded flossing or interdental brushes.")}`,
      },
      {
        heading: "Comparison table",
        html: table(
          ["", "Water flosser", "String floss + threader", "Interdental brushes"],
          [
            ["Time (full mouth with braces)", "1–2 minutes", "10–15 minutes", "3–5 minutes"],
            ["Around brackets", "Very good", "Fair", "Very good"],
            ["Tight contacts between teeth", "Fair", "Best", "Good where gaps allow"],
            ["Cost", "$40–$100 + electricity", "$5/month", "$5–$10/month"],
            ["Effort / compliance", "Easy — highest compliance", "Hard — many give up", "Moderate"],
            ["Best for", "Daily cleaning around hardware", "Weekly thorough contacts", "Under wires, larger gaps"],
            ["Downside", "Bulky, messy at first", "Slow and fiddly", "Wrong size can be ineffective"],
          ]
        ),
      },
      {
        heading: "A realistic braces routine",
        html: `
<ol>
<li><strong>Brush</strong> above and below brackets, 2 minutes (${post(S.t16, "an electric brush helps")}).</li>
<li><strong>Water floss</strong> every evening along the gumline and around each bracket.</li>
<li><strong>Interdental brush</strong> under the wire where food packs.</li>
<li><strong>String floss with a threader</strong> 2–3 times a week for tight contacts.</li>
<li><strong>Fluoride or nHA toothpaste</strong> to prevent ${post(S.t8, "white spots around brackets")}.</li>
</ol>
${box("Signs your braces routine isn’t enough", "<ul><li>Bleeding or puffy gums around brackets</li><li>Chalky white areas next to brackets</li><li>Bad breath despite brushing</li></ul>", "amber")}
<p>Gums bleeding? Follow ${post(S.t4, "the 14-day bleeding gums timeline")}.</p>
${CARE_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.pubmed("water flosser orthodontic patients plaque removal", "PubMed: water flossers in orthodontic patients"), SRC.pubmed("interdental cleaning devices Cochrane Worthington", "Cochrane: interdental cleaning devices")]),
      },
    ],
    faqs: [
      { question: "Can a water flosser replace flossing with braces?", answer: "For daily cleaning, many orthodontists accept it. Add string floss with a threader a few times a week for tight contacts." },
      { question: "Will a water flosser damage braces?", answer: "No, on normal settings. Start low and aim at the gumline and around brackets." },
      { question: "How do you floss under braces wires?", answer: "Use a floss threader or orthodontic floss with a stiff end to pass under the wire, then floss each side." },
    ],
    internal_links: [
      { anchor_text: "Gums bleeding when flossing", target_slug: S.t4 },
      { anchor_text: "White spots on teeth after braces", target_slug: S.t8 },
      { anchor_text: "Electric vs. manual toothbrush", target_slug: S.t16 },
      { anchor_text: "Best time to take oral probiotics", target_slug: S.t25 },
    ],
    products: ["prodentim", "provadent", "dentalprime"],
  },

  // ─── #20 ──────────────────────────────────────────────────────────────
  {
    slug: S.t20,
    title: "Oil Pulling for Teeth: What the Evidence Actually Shows",
    meta_description:
      "Small studies suggest oil pulling may modestly reduce plaque and bad breath, but it doesn’t whiten teeth, detox or replace brushing. How to try it safely.",
    categories: CAT,
    keywords: ["oil pulling for teeth", "does oil pulling work", "coconut oil pulling", "oil pulling benefits", "oil pulling bad breath"],
    featured_image_prompt: "Spoon of coconut oil beside a glass jar and a toothbrush, natural light",
    sections: [
      {
        heading: "Does oil pulling work?",
        html: `
${answer("Partly. Small studies suggest swishing coconut or sesame oil for 10–20 minutes may modestly reduce plaque, gingivitis scores and bad breath — similar to some mouthwashes. But the studies are small and short, and the ADA doesn’t recommend it as a replacement for brushing and flossing. It won’t whiten teeth or ‘detox’ the body.")}`,
      },
      {
        heading: "Claims vs. evidence",
        html: table(
          ["Claim", "What the research says"],
          [
            ["Reduces plaque & gingivitis", "Some small trials show modest reductions"],
            ["Freshens breath", "Some evidence, comparable to certain rinses"],
            ["Whitens teeth", "No good evidence"],
            ["Reverses cavities", "No — can’t remineralize or fix cavities"],
            ["Detoxes the body", "No evidence"],
            ["Replaces brushing/flossing", "<strong>No</strong>"],
          ]
        ),
      },
      {
        heading: "How to oil pull safely",
        html: `
<ol>
<li>Put 1 tablespoon of coconut or sesame oil in your mouth.</li>
<li>Swish gently for 5–20 minutes. Don’t gargle.</li>
<li><strong>Spit into the trash</strong>, not the sink — oil can clog pipes.</li>
<li>Rinse with water, then brush as normal.</li>
</ol>
${box("Cautions", "<ul><li>Don’t swallow the oil.</li><li>Rarely, inhaling oil can cause lipid pneumonia — don’t oil pull if you have swallowing problems, and never with young children.</li><li>Jaw soreness? Shorten the time.</li></ul>", "rose")}`,
      },
      {
        heading: "Better-supported alternatives",
        html: `
<p>If you want a natural-leaning routine with stronger evidence: ${post(S.t24, "xylitol")} after meals, ${post(S.t18, "tongue scraping")}, a ${post(S.t10, "nano-hydroxyapatite toothpaste")}, and an oral probiotic with researched strains (${post(S.t22, "K12, M18, L. reuteri")}).</p>
${CARE_BRIDGE}`,
      },
      {
        heading: "Sources",
        html: sources([SRC.pubmed("oil pulling plaque gingivitis systematic review", "PubMed: oil pulling systematic reviews"), SRC.ada, SRC.mouthHealthy]),
      },
    ],
    faqs: [
      { question: "How long should you oil pull?", answer: "Studies typically use 10–20 minutes. Even 5 minutes is fine if longer is uncomfortable." },
      { question: "Can oil pulling replace brushing?", answer: "No. It doesn't remove plaque as effectively as brushing and flossing, and it provides no fluoride or remineralizing agent." },
      { question: "Is coconut oil better than sesame oil?", answer: "Both have been studied with similar modest results; coconut oil is more popular for taste." },
    ],
    internal_links: [
      { anchor_text: "How to reduce gum inflammation", target_slug: S.t5 },
      { anchor_text: "Tongue scraping benefits", target_slug: S.t18 },
      { anchor_text: "Xylitol for teeth", target_slug: S.t24 },
      { anchor_text: "Oral probiotics vs. regular probiotics", target_slug: S.t22 },
    ],
    products: ["prodentim", "provadent", "dentalprime"],
  },
];
