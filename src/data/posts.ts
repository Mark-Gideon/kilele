/**
 * JOURNAL POSTS
 * Add Farm Journal updates here (newest first). Later this can move
 * to Supabase or MDX files. Posts with `draft: true` are hidden.
 */

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  category: "Farm Journal" | "Choma Guides" | "Kilele Systems";
  excerpt: string;
  body: string[]; // paragraphs (a line starting with "## " becomes a heading)
  draft?: boolean;
};

export const posts: Post[] = [
  {
    slug: "how-much-nyama-choma-per-person",
    title: "How much nyama choma do you need per guest?",
    date: "2026-12-02",
    category: "Choma Guides",
    excerpt: "A simple rule of thumb for planning meat, ugali and drinks for any size of gathering.",
    body: [
      "Planning a choma is easier when you start from the number of guests, not the number of kilos. Bone-in goat ribs and leg lose weight to bone and to the fire, so plan more raw weight than the meat people will actually eat.",
      "## A practical starting point",
      "For a relaxed gathering where choma is the main dish, plan roughly 350 g of bone-in goat per adult. If there is a lot of other food, or many children, 250 g is usually enough. For big eaters and long afternoons, go up to 450 g.",
      "## Do not forget the sides",
      "Kachumbari, ugali and something cold to drink make the meal. One large kachumbari pack serves about five people. Our Choma Planner does the maths for you and builds a ready-made order.",
    ],
  },
  {
    slug: "why-kitui-galla-goat",
    title: "Why Kitui Galla goat makes great choma",
    date: "2026-12-01",
    category: "Farm Journal",
    excerpt: "A large, hardy indigenous breed raised on natural browse in Kenya's drylands.",
    body: [
      "The Galla goat is a large indigenous breed native to the arid and semi-arid lands of northern and eastern Kenya. It handles heat and dry seasons well, browsing on shrubs that other breeds cannot reach.",
      "## Bigger frame, more meat",
      "Mature Galla goats are tall and long-bodied compared with other East African breeds, which is why buyers from Nairobi travel to Kitui markets looking for them. Crossing Galla with Boer goats improves growth and muscling further.",
      "## What this means on your plate",
      "Goats raised on natural browse and finished well produce flavourful, tender meat that suits slow charcoal roasting. Every Kilele order shows which batch your meat came from, when it was vet-checked and when it was slaughtered.",
    ],
  },
  {
    slug: "what-is-a-saturday-drop",
    title: "What is a Saturday Drop?",
    date: "2026-11-30",
    category: "Farm Journal",
    excerpt: "Why we sell in weekly batches, and how pre-ordering keeps your meat fresher.",
    body: [
      "Instead of keeping meat in a freezer and hoping it sells, Kilele sells in weekly batches called Saturday Drops. Each week we announce how many goats are ready, you pre-order your cuts, and we slaughter only what has been ordered.",
      "## Why it is better",
      "Pre-ordering means fresher meat, less waste and fairer prices. It also means every order can be traced to a specific batch of goats from our farm in Kitui.",
      "## How to order",
      "Place your order by Thursday 6:00pm. We confirm the exact weight after cutting and deliver on Saturday in your chosen time slot. Join the Mbuzi Club to hear about each drop first.",
    ],
  },
  {
    slug: "farm-journal-01-template",
    title: "Farm Journal #1 — [your first farm update]",
    date: "2026-12-02",
    category: "Farm Journal",
    excerpt: "Template: replace with your first real update from the Kitui farm.",
    body: ["Write about what happened on the farm this month: building the goat house, planting Brachiaria fodder, the first kids born. Add photos."],
    draft: true,
  },
];

export const publishedPosts = () =>
  posts.filter((p) => !p.draft).sort((a, b) => (a.date < b.date ? 1 : -1));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug && !p.draft);
