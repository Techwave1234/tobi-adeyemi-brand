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
    "Tobi Adeyemi helps Nigerian creators turn attention into income with practical courses, digital products, and monetisation systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tobiadeyemi.com",
  email: "hello@tobiadeyemi.com",
  phoneDisplay: "+234 801 234 5678",
  whatsappNumber: "2348012345678",
  whatsappDefaultMessage:
    "Hi Tobi, I found your website and I'd like to ask about your courses.",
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
      "I made ₦312,000 in the first 21 days after joining The Content-to-Cash System. I stopped waiting for brand deals and started selling my own offer.",
    result: "₦312k in 21 days",
  },
  {
    id: "kunle",
    name: "Kunle Adebayo",
    role: "Fitness coach",
    location: "Ibadan",
    image: "/images/av-kunle.jpg",
    quote:
      "I used to post workout videos and hope for sponsors. Now I have a 6-week coaching programme that sells out before I open the cart.",
    result: "Programme sold out",
  },
  {
    id: "fatima",
    name: "Fatima Bello",
    role: "Food creator",
    location: "Abuja",
    image: "/images/av-fatima.jpg",
    quote:
      "My Reels views did not turn into sales until I fixed my hooks. One recipe video brought in 47 new customers in a week.",
    result: "47 customers in 7 days",
  },
  {
    id: "chinedu",
    name: "Chinedu Okafor",
    role: "Tech educator",
    location: "Port Harcourt",
    image: "/images/av-chinedu.jpg",
    quote:
      "The lessons are simple, practical and built for how we actually sell in Nigeria. I closed my first ₦200,000 cohort in 10 days.",
    result: "₦200k first cohort",
  },
  {
    id: "aisha",
    name: "Aisha Musa",
    role: "Skincare founder",
    location: "Kano",
    image: "/images/av-aisha.jpg",
    quote:
      "I launched a ₦12,500 skincare guide with the blueprint. It made ₦480,000 in its first weekend.",
    result: "₦480k launch weekend",
  },
  {
    id: "seyi",
    name: "Seyi Ajayi",
    role: "Real estate consultant",
    location: "Lekki",
    image: "/images/av-seyi.jpg",
    quote:
      "I packaged my knowledge into a digital product while keeping my consulting job. It now adds over ₦500,000 every month.",
    result: "₦500k+ every month",
  },
];

export const courses: Course[] = [
  {
    slug: "content-to-cash-system",
    title: "The Content-to-Cash System",
    tagline:
      "Turn your audience into a predictable income stream — without chasing brand deals or dancing for algorithms.",
    description:
      "A practical, Nigeria-first system for creators who want to earn from their knowledge. You will choose the right offer, position it clearly, create content that builds trust, and sell without sounding desperate.",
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
      "Choose the right digital offer for your audience and your season of life",
      "Build a simple content plan that attracts buyers, not just likes",
      "Write hooks and captions that feel natural and still sell",
      "Turn DMs and comments into real conversations that end in payment",
      "Price your offer with confidence — even if you are just starting out",
      "Create a 30-day launch plan you can run while working a 9-to-5",
      "Use WhatsApp, Instagram and email together without burning out",
      "Track the few numbers that actually tell you what is working",
    ],
    includes: [
      "6 in-depth video modules",
      "12 plug-and-play templates and scripts",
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
          "Yes. The system is built for creators with a small, engaged audience. You need at least 500 followers and the willingness to show up consistently for 30 days.",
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
          "Click the Buy Now button to pay through Paystack or request payment details on WhatsApp. You can pay in full or ask about the 2-part plan.",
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
      "Create short videos that earn attention, build trust and make people buy — even if you hate being on camera.",
    description:
      "A focused shorter course for creators who want better results from short-form video. Learn a simple hook-to-close structure that works on Instagram, TikTok and YouTube Shorts.",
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
      "Write the first 3 seconds of a video so people stop scrolling",
      "Film clean videos with just your phone and natural light",
      "Use simple editing to keep retention high",
      "Turn views into profile visits, DMs and sales",
      "Build a repeatable weekly Reels plan",
      "Sell in your captions without sounding pushy",
      "Repurpose one video across three platforms",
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
    description:
      "A step-by-step blueprint for turning what you already know into a digital product: an ebook, template, mini-course or membership. Includes pricing, pre-selling and launch planning.",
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
