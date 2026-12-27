export type Testimonial = {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  quote: string;
  result?: string;
};

export type CurriculumModule = {
  title: string;
  duration: string;
  summary: string;
  lessons: string[];
};

export type Course = {
  slug: string;
  title: string;
  tagline: string;
  audience: string;
  primaryOutcome: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  badge: string;
  level: string;
  format: string;
  duration: string;
  lessonCount: number;
  students: number;
  rating: number;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  outcomes: string[];
  includes: string[];
  curriculum: CurriculumModule[];
  whoFor: string[];
  testimonialIds: string[];
  faq: { question: string; answer: string }[];
  seoDescription: string;
};

export const siteConfig = {
  name: "Tobi Adeyemi",
  role: "Creator Economy Coach",
  description:
    "Tobi Adeyemi helps Nigerian creators turn attention into naira with practical courses, digital offers and WhatsApp-first sales systems built for real life.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tobiadeyemi.com",
  email: "hello@tobiadeyemi.com",
  phoneDisplay: "+234 801 234 5678",
  whatsappNumber: "2348012345678",
  whatsappDefaultMessage:
    "Hi Tobi, I saw your site. I am tired of posting for likes without sales. I want to turn my content into income. Can you show me where to start?",
  // Paste your Paystack payment page or product link here.
  // When this is empty, every Buy Now button opens WhatsApp with the course details.
  paystackLink: "",
  location: "Lagos, Nigeria",
  socials: {
    instagram: "https://instagram.com/tobiadeyemi",
    tiktok: "https://tiktok.com/@tobiadeyemi",
    youtube: "https://youtube.com/@tobiadeyemi",
    x: "https://x.com/tobiadeyemi",
    linkedin: "https://linkedin.com/in/tobiadeyemi",
  },
  stats: [
    { value: "128K+", label: "Instagram followers" },
    { value: "86K+", label: "TikTok followers" },
    { value: "12,500+", label: "Students taught" },
    { value: "4.9/5", label: "Average course rating" },
  ],
  featuredIn: ["TechCabal", "BellaNaija", "Pulse", "BusinessDay", "The Guardian Life"],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Courses", href: "/courses" },
    { label: "Free Resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ],
};

export const testimonials: Testimonial[] = [
  {
    id: "adaeze",
    name: "Adaeze Nwosu",
    role: "Fashion creator",
    location: "Lagos",
    image: "/images/av-adaeze.jpg",
    quote:
      "I had 8,400 followers and no offer. Three weeks after joining, I sold a ₦15,000 styling guide to my Instagram audience and made ₦312,000. My first sale came from a WhatsApp status, not a brand deal.",
    result: "₦312k in 21 days",
  },
  {
    id: "kunle",
    name: "Kunle Adebayo",
    role: "Fitness coach",
    location: "Ibadan",
    image: "/images/av-kunle.jpg",
    quote:
      "I used to wait for gym brands to sponsor me. I packaged my 6-week home training plan, sent it to 40 people on WhatsApp, and filled 18 slots at ₦20,000 each. That was ₦360,000 before I even posted on Instagram.",
    result: "₦360k from 18 clients",
  },
  {
    id: "fatima",
    name: "Fatima Bello",
    role: "Food creator",
    location: "Abuja",
    image: "/images/av-fatima.jpg",
    quote:
      "My recipe Reels used to get views and nothing else. I fixed my first three seconds and started ending each video with one clear offer. One jollof recipe video brought 47 new customers to my ₦5,000 recipe pack in 7 days.",
    result: "47 customers in 7 days",
  },
  {
    id: "chinedu",
    name: "Chinedu Okafor",
    role: "Tech educator",
    location: "Port Harcourt",
    image: "/images/av-chinedu.jpg",
    quote:
      "The lessons are simple, practical and built for how we actually sell in Nigeria. I closed my first ₦200,000 cohort in 10 days with 12 students from WhatsApp. No website, no ads. Just a clear promise and a payment link.",
    result: "₦200k first cohort",
  },
  {
    id: "aisha",
    name: "Aisha Musa",
    role: "Skincare founder",
    location: "Kano",
    image: "/images/av-aisha.jpg",
    quote:
      "I launched a ₦12,500 skincare guide to my WhatsApp contacts and Instagram audience. It made ₦480,000 in its first weekend. I finally stopped relying only on the algorithm to feed my business.",
    result: "₦480k launch weekend",
  },
  {
    id: "seyi",
    name: "Seyi Ajayi",
    role: "Real estate consultant",
    location: "Lekki",
    image: "/images/av-seyi.jpg",
    quote:
      "I packaged my knowledge into a digital product while keeping my consulting job. It now adds over ₦500,000 every month. I did not quit my job to build it. I built it around my job.",
    result: "₦500k+ every month",
  },
];

export const courses: Course[] = [
  {
    slug: "content-to-cash-system",
    title: "The Content-to-Cash System",
    tagline:
      "Go from posting for likes to selling a clear offer — without a big following, a brand deal or a website.",
    audience:
      "Creators, coaches and consultants who are ready to sell their first digital offer.",
    primaryOutcome:
      "A clear offer, a 7-day launch plan and your first paying customers — using WhatsApp, Instagram and simple payment links.",
    description:
      "A practical, Nigeria-first system for creators who want to earn from their knowledge. You will choose the right offer, position it clearly, create content that builds trust, and sell without sounding desperate — using the tools you already have: your phone, WhatsApp, Instagram and a simple payment link.",
    price: 45000,
    compareAtPrice: 75000,
    badge: "Bestseller",
    level: "Beginner to intermediate",
    format: "Self-paced video + templates",
    duration: "4.5 hours",
    lessonCount: 38,
    students: 2340,
    rating: 4.9,
    coverImage: "/images/cover-a.jpg",
    coverAlt: "Laptop showing a growing revenue dashboard on a dark desk",
    featured: true,
    outcomes: [
      "Choose one offer your audience can pay for — even if you have under 1,000 followers",
      "Write WhatsApp and Instagram sales messages that sound like you, not a desperate marketer",
      "Price your offer in naira and answer 'how much?' without shrinking",
      "Run a simple 7-day launch around your 9-to-5 and irregular power",
      "Use Selar, Paystack or bank transfer to collect payments and track orders",
      "Turn DMs, comments and WhatsApp status views into real conversations",
      "Build a 30-day content engine without dancing for every trend",
      "Track the three numbers that tell you what is actually working",
    ],
    includes: [
      "6 in-depth video modules (4.5 hours)",
      "12 plug-and-play templates and scripts",
      "Selar and Paystack setup guide",
      "Private student community",
      "Lifetime access and free updates",
    ],
    curriculum: [
      {
        title: "The Creator Monetisation Map",
        duration: "32 min",
        summary: "Find the shortest path from attention to income.",
        lessons: [
          "Why views do not always equal money",
          "The 4 income streams that fit creators",
          "Choose your first offer in 15 minutes",
          "Your 30-day monetisation roadmap",
        ],
      },
      {
        title: "Positioning That Pulls Buyers In",
        duration: "45 min",
        summary: "Make people understand why they should buy from you.",
        lessons: [
          "The one-sentence positioning formula",
          "How to stand out in a crowded niche",
          "Building proof before you have big results",
          "Positioning mistakes that keep you invisible",
        ],
      },
      {
        title: "Content That Builds Trust",
        duration: "52 min",
        summary: "A repeatable content engine for attention, trust and sales.",
        lessons: [
          "The 4 content pillars every selling creator needs",
          "Hooks that stop the scroll without clickbait",
          "How to tell stories that move people to act",
          "A weekly content plan you can finish in 3 hours",
        ],
      },
      {
        title: "The Offer That Sells Itself",
        duration: "48 min",
        summary: "Package your knowledge into something people want to buy.",
        lessons: [
          "From vague idea to clear promise",
          "Pricing in naira without underpricing yourself",
          "What to include (and what to leave out)",
          "Creating bonuses that increase conversions",
        ],
      },
      {
        title: "Selling Without Sounding Salesy",
        duration: "43 min",
        summary: "Sell with confidence and respect for your audience.",
        lessons: [
          "The 5-message DM conversation framework",
          "How to answer 'how much?' without losing the sale",
          "Handling common objections in Nigeria",
          "Follow-up scripts that are helpful, not annoying",
        ],
      },
      {
        title: "Systems, Launches & Consistency",
        duration: "50 min",
        summary: "Build a simple engine that keeps paying you after launch week.",
        lessons: [
          "The 7-day launch plan",
          "Using WhatsApp status, broadcast and groups the right way",
          "How to run a waitlist without a big audience",
          "Your monthly review dashboard",
        ],
      },
    ],
    whoFor: [
      "Creators with 500+ followers who are ready to earn from their knowledge",
      "Coaches, consultants and service providers who want a digital offer",
      "9-to-5 professionals building a side income with their expertise",
      "Creators who are tired of relying on brand deals and affiliate income",
    ],
    testimonialIds: ["adaeze", "kunle", "chinedu"],
    faq: [
      {
        question: "I do not have a big audience yet. Will this work for me?",
        answer:
          "Yes. The system is built for creators with a small, engaged audience. You need at least 500 followers and the willingness to show up consistently for 30 days. One clear offer to 300 engaged people can pay you more than 10,000 random views.",
      },
      {
        question: "I have a 9-to-5 and unstable power. Can I keep up?",
        answer:
          "Yes. Lessons are short and mobile-friendly, so you can watch on your phone in the evening or on your commute. Download the worksheets and do one step at a time. The plan is built for real life, not for someone with 8 free hours a day.",
      },
      {
        question: "How long do I have access?",
        answer:
          "You get lifetime access to all modules, templates and future updates. You can go at your own pace.",
      },
      {
        question: "Do I need a website or email tool to start?",
        answer:
          "No. You can start with Instagram and WhatsApp. We show you how to add a simple email list later without overcomplicating things.",
      },
      {
        question: "How do I pay?",
        answer:
          "Click the Enrol button to pay through Paystack or Selar, or request bank transfer details on WhatsApp. You can pay in full or ask about the 2-part plan. Access is sent immediately after payment.",
      },
      {
        question: "Is this useful if I sell a service, not a course?",
        answer:
          "Yes. The same framework works for coaching, consulting, design, fitness, skincare, tech and other services sold online.",
      },
    ],
    seoDescription:
      "Learn how to turn your audience into income with The Content-to-Cash System — a practical digital course for Nigerian creators and coaches.",
  },
  {
    slug: "reels-that-convert",
    title: "Reels That Convert",
    tagline:
      "Make short videos that earn attention, build trust and lead to real sales — even if you hate being on camera.",
    audience:
      "Creators who post consistently but get views without sales.",
    primaryOutcome:
      "A repeatable short-video system that turns views into DMs and paying customers.",
    description:
      "A focused shorter course for creators who want better results from short-form video. Learn a simple hook-to-close structure that works on Instagram, TikTok and YouTube Shorts — without a camera crew or a ring light budget.",
    price: 25000,
    compareAtPrice: 40000,
    badge: "Most popular",
    level: "Beginner",
    format: "Self-paced video + hook bank",
    duration: "3.2 hours",
    lessonCount: 28,
    students: 1680,
    rating: 4.8,
    coverImage: "/images/cover-b.jpg",
    coverAlt: "Colourful social media icons on a dark background",
    outcomes: [
      "Hook viewers in the first 3 seconds without clickbait",
      "Film clean videos with your phone, a window and natural light — even when power is unstable",
      "Use simple CapCut edits to keep retention high",
      "Turn views into profile visits, DMs and sales",
      "Sell in your captions without sounding pushy",
      "Post one video across Instagram, TikTok and YouTube Shorts",
      "Build a weekly Reels plan you can finish in one evening",
    ],
    includes: [
      "5 practical video modules",
      "100 ready-to-use hooks",
      "Filming and editing checklist",
      "Lifetime access and updates",
    ],
    curriculum: [
      {
        title: "The Money Reel Framework",
        duration: "28 min",
        summary: "The simple structure behind short videos that sell.",
        lessons: [
          "Why most Reels get views but no sales",
          "The 4-part Money Reel structure",
          "Choosing topics your buyers actually care about",
          "One idea, one video: how to stay consistent",
        ],
      },
      {
        title: "Hooks and Holds",
        duration: "40 min",
        summary: "Earn the first 3 seconds and keep people watching.",
        lessons: [
          "The 6 hook styles that work in Nigeria",
          "How to write hooks in under 2 minutes",
          "Visual and text hooks that boost retention",
          "A 10-minute hook practice routine",
        ],
      },
      {
        title: "Phone Filming Made Simple",
        duration: "38 min",
        summary: "Look good and sound clear without expensive equipment.",
        lessons: [
          "Lighting with a window or a ring light",
          "Where to place your phone and microphone",
          "Confidence on camera when you feel awkward",
          "B-roll and cutaways for energy",
        ],
      },
      {
        title: "Editing for Retention",
        duration: "35 min",
        summary: "Keep the pace tight and make the message clear.",
        lessons: [
          "A simple edit in CapCut or Instagram",
          "When to cut, zoom and add captions",
          "Using text overlays without clutter",
          "Audio and music choices that do not distract",
        ],
      },
      {
        title: "From Views to Revenue",
        duration: "42 min",
        summary: "Turn attention into conversations and customers.",
        lessons: [
          "CTAs that feel natural",
          "How to sell in captions and comments",
          "Replying to DMs after a video goes live",
          "Your weekly Reels-to-sales review",
        ],
      },
    ],
    whoFor: [
      "Creators who post consistently but do not get sales from video",
      "Business owners who want to sell with short-form content",
      "Beginners who feel shy or awkward on camera",
      "Creators who want a repeatable system instead of random posting",
    ],
    testimonialIds: ["fatima", "aisha"],
    faq: [
      {
        question: "Which platforms will I learn to use?",
        answer:
          "The framework works on Instagram Reels, TikTok and YouTube Shorts. You can reuse the same video across all three.",
      },
      {
        question: "Do I need a camera or expensive gear?",
        answer:
          "No. Your phone, a window for light and a quiet room are enough. We show you what to buy only if you want to upgrade later.",
      },
      {
        question: "How long is the course?",
        answer:
          "It is about 3.2 hours of video, split into short lessons. Most students finish in one weekend.",
      },
      {
        question: "Can I get the course on WhatsApp?",
        answer:
          "The course lives in a simple online portal. You get the link immediately after payment and can watch on your phone or laptop.",
      },
    ],
    seoDescription:
      "Learn how to make short videos that sell with Reels That Convert — a practical short-form video course for Nigerian creators and business owners.",
  },
  {
    slug: "digital-product-blueprint",
    title: "The Digital Product Blueprint",
    tagline:
      "Build, launch and sell a digital product people want — from your first idea to your first ₦500,000 launch.",
    audience:
      "Creators and coaches ready to turn a skill into a product they can sell again and again.",
    primaryOutcome:
      "A validated digital product, a price that respects your work and a 14-day launch plan.",
    description:
      "A step-by-step blueprint for turning what you already know into a digital product: an ebook, template, mini-course or membership. Includes pricing, pre-selling, launch planning and simple checkout with Selar or Paystack.",
    price: 65000,
    compareAtPrice: 95000,
    badge: "Advanced",
    level: "Intermediate",
    format: "Self-paced video + launch planner",
    duration: "5 hours",
    lessonCount: 42,
    students: 940,
    rating: 4.9,
    coverImage: "/images/cover-digital.jpg",
    coverAlt: "Laptop, coffee and notebook on a wooden desk",
    outcomes: [
      "Find a product idea your audience will pay for",
      "Validate the idea before you spend weeks building it",
      "Create the product with simple tools you already know",
      "Price it for profit and position it as a no-brainer",
      "Pre-sell with a waitlist and WhatsApp",
      "Launch in 14 days without a complicated funnel",
      "Collect testimonials from your first buyers",
      "Turn a one-time launch into recurring income",
    ],
    includes: [
      "5 detailed video modules",
      "14-day launch planner",
      "Validation and pricing worksheets",
      "Selar and Paystack launch checklist",
      "Lifetime access and updates",
    ],
    curriculum: [
      {
        title: "Find the Product Only You Can Sell",
        duration: "55 min",
        summary: "Turn your skills and experience into a clear product idea.",
        lessons: [
          "The 3 questions that reveal your best product",
          "Digital products that fit the Nigerian market",
          "How to check demand before you build",
          "Choosing the right format: ebook, template or course",
        ],
      },
      {
        title: "Validate Before You Build",
        duration: "48 min",
        summary: "Get proof that people want the product before you spend time making it.",
        lessons: [
          "The 10-person validation conversation",
          "Simple polls and waitlist posts",
          "How to pre-sell with a small deposit",
          "Reading the signal: interest vs. buying intent",
        ],
      },
      {
        title: "Build a Premium Product Fast",
        duration: "70 min",
        summary: "Create something useful, beautiful and easy to consume.",
        lessons: [
          "Your product outline in 30 minutes",
          "Tools for ebooks, templates and mini-courses",
          "Design basics that make it look expensive",
          "Quality check before you deliver",
        ],
      },
      {
        title: "Pricing and Positioning",
        duration: "52 min",
        summary: "Set a price that honours your work and attracts the right buyer.",
        lessons: [
          "The simple value-based pricing method",
          "Using bonuses to increase perceived value",
          "Payment plans and refund policy basics",
          "What to do if your price feels 'too high'",
        ],
      },
      {
        title: "Launch in 14 Days",
        duration: "55 min",
        summary: "A calm, realistic launch plan for creators with a full life.",
        lessons: [
          "Building a waitlist on WhatsApp and Instagram",
          "Your 14-day content and email plan",
          "Launch-week daily checklist",
          "After the launch: reviews, upsells and evergreen sales",
        ],
      },
    ],
    whoFor: [
      "Creators and coaches with a skill they have used in real life",
      "Course students who want to launch a product after The Content-to-Cash System",
      "Professionals who want to sell templates, guides or mini-courses",
      "Creators who want a product that can sell while they sleep",
    ],
    testimonialIds: ["seyi", "adaeze"],
    faq: [
      {
        question: "Do I need a big following to launch?",
        answer:
          "No. The blueprint teaches pre-selling and waitlist building for small audiences. A clear offer and 200 engaged followers can be enough for a first launch.",
      },
      {
        question: "What tools do I need?",
        answer:
          "Canva, Google Docs, Notion or WhatsApp can take you a long way. We recommend simple tools and show you how to use what you already have.",
      },
      {
        question: "Will you help me with my product idea?",
        answer:
          "Yes. The course includes worksheets and a private community where students share ideas and get feedback.",
      },
      {
        question: "Is this course for beginners?",
        answer:
          "It is easiest if you have some experience with content or a skill to teach. If you are brand new, start with The Content-to-Cash System first.",
      },
    ],
    seoDescription:
      "Build and launch a profitable digital product with The Digital Product Blueprint — a practical course for Nigerian creators and coaches.",
  },
];

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function getSplitPayment(amount: number) {
  return Math.ceil(amount / 2 / 5000) * 5000;
}

export function whatsappUrl(message: string = siteConfig.whatsappDefaultMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getCourseBuyLink(course: Course) {
  if (siteConfig.paystackLink) {
    return siteConfig.paystackLink;
  }

  return whatsappUrl(
    `Hi Tobi, I want to enroll in "${course.title}" (${formatNaira(course.price)}). Please send me the payment details.`
  );
}

export function getCourseQuestionLink(course: Course) {
  return whatsappUrl(
    `Hi Tobi, I have a question about "${course.title}". Can you help me?`
  );
}

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getFeaturedCourse() {
  return courses.find((course) => course.featured) ?? courses[0];
}

export function getOtherCourses(slug: string) {
  return courses.filter((course) => course.slug !== slug);
}

export function getTestimonials(ids: string[]) {
  return ids
    .map((id) => testimonials.find((testimonial) => testimonial.id === id))
    .filter((testimonial): testimonial is Testimonial => Boolean(testimonial));
}
