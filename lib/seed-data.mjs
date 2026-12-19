// Starter content. Edit here, then run `npm run seed`, or manage live data through MongoDB / POST /api/products.
export const products = [
  {
    name: "ExPrep LMS",
    slug: "exprep-lms",
    category: "Education software",
    tagline: "Your institute’s own learning app, with an admin panel to run it.",
    description:
      "A ready-to-launch learning app for coaching institutes: video courses, PDF notes, mock tests and a doubt forum under your brand, plus a desktop admin panel to manage students, content and payments.",
    longDescription: [
      "Students open the app and find everything an exam aspirant needs: recorded and live classes, PDF courses, notes, and full-length mock tests for IBPS, SSC, Railway and state exams. Courses can be free or paid, and students buy them in the app with a coupon code.",
      "Institute owners and teachers get an admin panel to upload lessons, create tests, set prices and coupons, and see how students perform. The leaderboard keeps students competing, and the AI solver and doubt forum keep them from getting stuck.",
    ],
    features: [
      "Video courses with sections and lessons",
      "PDF courses and downloadable notes",
      "Mock tests, free and premium, with timer and marks",
      "Leaderboard and performance reports",
      "Ask-a-doubt forum and AI doubt solver",
      "Course purchase with coupon codes",
      "Admin panel for teachers and institute owners",
      "Your institute’s name and logo in the app",
    ],
    customers: [
      { name: "Banking and SSC academies", detail: "IBPS, SBI, SSC CGL and CHSL batches" },
      { name: "Railway and state exam coaching", detail: "RRB NTPC, RPSC, REET, Patwari and Police" },
      { name: "Independent teachers", detail: "Sell your own courses and test series" },
      { name: "School and college tutors", detail: "Weekly tests and recorded revision classes" },
    ],
    pricing: [
      {
        plan: "Starter",
        price: 999,
        period: "per month",
        note: "For a teacher or a small batch",
        features: ["Student app", "Video and PDF courses", "Mock tests", "Admin panel"],
      },
      {
        plan: "Growth",
        price: 2499,
        period: "per month",
        note: "For a growing institute",
        highlight: true,
        features: [
          "Everything in Starter",
          "Course purchase and coupons",
          "Leaderboard and reports",
          "Doubt forum",
        ],
      },
      {
        plan: "Institute",
        price: 4999,
        period: "per month",
        note: "Your brand, all features",
        features: [
          "Everything in Growth",
          "AI doubt solver",
          "Your own name and logo in the app",
          "Priority support",
        ],
      },
    ],
    videoUrl: "",
    images: [
      "/products/exprep/home.webp",
      "/products/exprep/detail.webp",
      "/products/exprep/course.webp",
      "/products/exprep/tests.webp",
      "/products/exprep/tilt.webp",
    ],
    logo: "/products/exprep/logo.webp",
    accent: "#ff8a2a",
    featured: true,
    order: 1,
  },
];

// Sample text so the page is not empty. Replace with real client feedback.
export const testimonials = [
  {
    name: "Rohit Sharma",
    role: "Owner",
    company: "Sharma Electronics, Pali",
    quote:
      "We had a working website in under a week, and customers now find our shop on Google and message us on WhatsApp.",
    rating: 5,
    project: "Business website",
    approved: true,
  },
  {
    name: "Meena Rathore",
    role: "Director",
    company: "Rathore Coaching Classes",
    quote:
      "Our students now give tests on their phones. I upload a test in the evening and results are ready by the next morning.",
    rating: 5,
    project: "Learning app",
    approved: true,
  },
  {
    name: "Imran Khan",
    role: "Founder",
    company: "Khan Traders, Jodhpur",
    quote:
      "Billing and stock used to be in three notebooks. Now it’s one screen and I can check it from home.",
    rating: 5,
    project: "Billing software",
    approved: true,
  },
];
