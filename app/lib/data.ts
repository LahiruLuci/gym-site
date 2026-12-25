export const IMAGES = [
  "/assets/home-page-hero-slider-1.webp",
  "/assets/home-page-hero-slider-2.webp",
  "/assets/home-page-hero-slider-3.webp",
  "/assets/home-page-hero-slider-4.webp",
];

export const AUDIENCES = [
  { id: "01", title: "Beginners",      hook: "New to fitness?",       desc: "Struggling to get started? We guide you step-by-step to build confidence and strength from day one.", cta: "Start Your Journey", img: "/assets/beginner.webp" },
  { id: "02", title: "Fat Loss",       hook: "Tired of slow results?", desc: "Burn fat effectively with structured, high-intensity programs designed for maximum metabolic impact.",   cta: "Get Started",        img: "/assets/edgar-chaparro-sHfo3WOgGTU-unsplash.webp" },
  { id: "03", title: "Muscle Builders",hook: "Want real size?",        desc: "Hypertrophy-focused training using proven scientific methods to build raw size and functional strength.",   cta: "Join the Forge",     img: "/assets/muscles-builder.webp" },
  { id: "04", title: "Professionals",  hook: "No time to waste?",      desc: "Efficient 45-minute high-impact workouts that fit into your busy schedule without sacrificing results.",   cta: "Optimize Time",      img: "/assets/professional.webp" },
  { id: "05", title: "Athletes",       hook: "Peak performance?",      desc: "Elite-level coaching and performance metrics for athletes looking to dominate their sport and stay injury-free.", cta: "Reach Peak", img: "/assets/athletes.webp" },
];

export const PROGRAMS = [
  { title: "Fat Loss Program",    hook: "Burn fat with high-intensity plans.",          benefits: ["HIIT workouts", "Nutrition guidance", "Weekly progress checks"],                level: "All Levels",  popular: true,  img: "/assets/daniel-apodaca-WdoQio6HPVA-unsplash.webp" },
  { title: "Strength Training",   hook: "Build serious muscle and raw power.",          benefits: ["Structured workouts", "Progressive overload", "Expert guidance"],     level: "Intermediate",popular: false, img: "/assets/muscles-builder.webp" },
  { title: "Personal Training",   hook: "One-on-one coaching for faster results.",      benefits: ["Custom programming", "Form correction", "Accountability"],            level: "All Levels",  popular: false, img: "/assets/professional.webp" },
  { title: "Group Training",      hook: "Train with energy and community.",             benefits: ["High motivation", "Team environment", "Daily workouts"],               level: "Beginner",    popular: false, img: "/assets/group-energy.webp" },
  { title: "Functional Training", hook: "Improve mobility and real-world fitness.",     benefits: ["Core stability", "Injury prevention", "Agility focus"],               level: "Intermediate",popular: false, img: "/assets/pexels-tubarones-9545914.webp" },
  { title: "Athlete Performance", hook: "Train like a professional athlete.",           benefits: ["Sport-specific", "Explosive power", "Advanced metrics"],              level: "Advanced",    popular: false, img: "/assets/elite-coaching.webp" },
];

export const STEPS = [
  { num: "01", title: "Join The Gym",   desc: "Sign up and become part of a results-driven fitness environment.", micro: "Instant Access"  },
  { num: "02", title: "Get Your Plan",  desc: "Our trainers create a personalized program based on your goals.",  micro: "Expert Guidance" },
  { num: "03", title: "Start Training", desc: "Follow your plan, stay consistent, and see real transformation.",  micro: "Real Results"    },
];

export const TRAINERS = [
  { name: "JOHN SILVA", role: "Head Coach",        specialty: "Strength & Power",    exp: "10+ Years", trust: "220+ Transformations Coached", img: IMAGES[2] },
  { name: "SARAH JEN",  role: "Senior Coach",      specialty: "Fat Loss Specialist", exp: "7+ Years",  trust: "160+ Transformations Coached", img: IMAGES[1] },
  { name: "MIKE TY",    role: "Performance Coach", specialty: "Functional Mobility", exp: "5+ Years",  trust: "120+ Transformations Coached", img: IMAGES[3] },
];

export const TESTIMONIALS = [
  { quote: "The coaches at Fitness Gym pushed me further than I ever pushed myself — and the weekly check-ins kept me honest.", name: "RAYAN K.", tag: "Fat Loss Program member", img: IMAGES[0] },
  { quote: "Never thought I'd enjoy the gym. The community here changed everything. First time training has actually stuck.",        name: "PRIYA S.", tag: "First-time gym member",    img: IMAGES[1] },
  { quote: "Structured programming, honest feedback and a floor full of people who show up. That is why I stayed.",                name: "CHAMATH R.", tag: "Strength Training member", img: IMAGES[2] },
];

// Mirrors PricingSection: monthly Rs. 5,000 / 8,000 / 12,000;
// yearly is exactly 20% less per month, billed annually.
export const PRICING_PLANS = [
  {
    name: "STARTER", price: "Rs. 5,000", period: "/ month", tagline: "Begin here",
    features: ["Full gym access", "Basic training plan", "Group classes (2/week)", "Locker & shower"],
    cta: "Get Started", highlight: false,
  },
  {
    name: "PRO", price: "Rs. 8,000", period: "/ month", tagline: "Most popular",
    features: ["Everything in Starter", "Unlimited group classes", "Personalized coaching", "Progress tracking", "Nutrition guidance", "Monthly assessments"],
    cta: "Join Pro", highlight: true,
  },
  {
    name: "ELITE", price: "Rs. 12,000", period: "/ month", tagline: "Full package",
    features: ["Everything in Pro", "1-on-1 personal trainer", "Custom diet plan", "Recovery & mobility", "Priority booking", "2 guest passes / month"],
    cta: "Go Elite", highlight: false,
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Fat Loss",
  "Muscle Building",
  "Nutrition",
  "Workout Plans",
  "Lifestyle"
];

export const BLOG_POSTS = [
  {
    id: "post-1",
    title: "The Science of Extreme Hypertrophy",
    slug: "science-of-extreme-hypertrophy",
    desc: "Unlock the central nervous system. Discover the mechanical tension protocols used by experienced lifters to force physiological adaptation.",
    category: "Muscle Building",
    readTime: "8 min read",
    date: "April 29, 2026",
    featured: true,
    img: IMAGES[3],
    author: { name: "John Silva", role: "Head Coach", img: IMAGES[2] }
  },
  {
    id: "post-2",
    title: "Fat Loss: The Truth About Fasting",
    slug: "fat-loss-truth-about-fasting",
    desc: "Is intermittent fasting the ultimate hack or just another trend? We break down the metabolic science behind meal timing.",
    category: "Fat Loss",
    readTime: "6 min read",
    date: "April 25, 2026",
    featured: true,
    img: IMAGES[1],
    author: { name: "Sarah Jen", role: "Fat Loss Specialist", img: IMAGES[1] }
  },
  {
    id: "post-3",
    title: "Nutrition Guide for Sri Lankan Gym Members",
    slug: "nutrition-guide-sri-lanka",
    desc: "How to hit your macros using local Sri Lankan foods. From rice and curry hacks to protein-rich local sources.",
    category: "Nutrition",
    readTime: "10 min read",
    date: "April 22, 2026",
    featured: false,
    img: IMAGES[0],
    author: { name: "Mike Ty", role: "Nutrition Expert", img: IMAGES[3] }
  },
  {
    id: "post-4",
    title: "5 Common Workout Mistakes to Avoid",
    slug: "common-workout-mistakes",
    desc: "Are you stalling? These 5 common training errors are the most likely reasons your progress has hit a wall.",
    category: "Workout Plans",
    readTime: "5 min read",
    date: "April 20, 2026",
    featured: false,
    img: IMAGES[2],
    author: { name: "John Silva", role: "Head Coach", img: IMAGES[2] }
  },
  {
    id: "post-5",
    title: "Mental Toughness: The Discipline Engine",
    slug: "mental-toughness-discipline-engine",
    desc: "Training is 90% mental. Learn the cognitive strategies used by high performers to stay consistent when motivation fails.",
    category: "Lifestyle",
    readTime: "7 min read",
    date: "April 18, 2026",
    featured: false,
    img: IMAGES[3],
    author: { name: "Sarah Jen", role: "Senior Coach", img: IMAGES[1] }
  },
  {
    id: "post-6",
    title: "The Ultimate Guide to Pre-Workout",
    slug: "ultimate-guide-pre-workout",
    desc: "What actually works? Caffeine, Creatine, Beta-Alanine, and Nitrates — the evidence-based guide to supplementation.",
    category: "Nutrition",
    readTime: "6 min read",
    date: "April 15, 2026",
    featured: false,
    img: IMAGES[1],
    author: { name: "Mike Ty", role: "Performance Coach", img: IMAGES[3] }
  }
];
