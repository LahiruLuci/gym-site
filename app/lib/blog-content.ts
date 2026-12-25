// Full article bodies for the blog posts listed in app/lib/data.ts (BLOG_POSTS).
// Keyed by post slug. Each article is a list of sections; keep claims
// evidence-based and avoid promising specific results.

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export const BLOG_CONTENT: Record<string, BlogSection[]> = {
  "science-of-extreme-hypertrophy": [
    {
      heading: "Muscle grows from tension, not magic",
      paragraphs: [
        "Hypertrophy — the growth of muscle fibres — is driven mainly by mechanical tension: the force your muscles produce against resistance, especially when sets are taken close to failure. That is why progressive overload matters more than any single exercise. If the load, reps, or total hard sets slowly increase over weeks, the muscle receives a clear signal to adapt.",
        "Your central nervous system is part of the story too. Early strength gains are largely neural: you learn to recruit more motor units and coordinate the lift better. That improved recruitment lets you load the muscle harder in later training blocks, which is where visible size changes compound.",
      ],
    },
    {
      heading: "The three levers that matter",
      paragraphs: [
        "First, volume: most lifters grow well on roughly 10 to 20 hard sets per muscle group per week, spread over two or more sessions. Second, proximity to failure: finishing most sets with one to three good reps left in the tank balances stimulus and recovery. Third, progression: add a rep, then a small amount of load, and repeat.",
        "Technique protects all three levers. A controlled eccentric, a full but comfortable range of motion, and a stable setup keep tension on the target muscle instead of leaking it into joints and momentum.",
      ],
    },
    {
      heading: "Recovery is where growth happens",
      paragraphs: [
        "Training is the signal; sleep and food are the construction crew. Aim for consistent sleep, enough total calories to support your goal, and protein spread across the day. If performance stalls for several weeks while soreness stays high, the answer is usually more recovery or slightly less volume — not more intensity techniques.",
        "Deload when joints feel beaten up or motivation crashes: one lighter week often restores progress better than grinding through. Consistency over months beats any single extreme session.",
      ],
    },
    {
      heading: "How we apply it at Fitness Gym",
      paragraphs: [
        "Our strength programming is built on these principles: tracked progressive overload, coached technique, and planned recovery. Book a free intro session and a coach will assess your current lifts and show you exactly how your first training block would look.",
      ],
    },
  ],
  "fat-loss-truth-about-fasting": [
    {
      heading: "Fasting is a tool, not a metabolic hack",
      paragraphs: [
        "Intermittent fasting means eating within a set window — for example, skipping breakfast and eating between noon and 8 p.m. Research consistently shows it produces fat loss similar to other diets when total calories and protein are matched. The window itself does not override energy balance.",
        "Where fasting helps is behaviour: fewer meals can make a calorie deficit easier to stick to, and some people simply feel better training before their first meal. Where it hurts is just as practical: if the window leads to overeating later, poor training performance, or low protein intake, results suffer.",
      ],
    },
    {
      heading: "What actually drives fat loss",
      paragraphs: [
        "A modest calorie deficit you can sustain, high protein to protect muscle, resistance training to give your body a reason to keep that muscle, and daily movement outside the gym. Sleep matters more than most people expect — poor sleep increases hunger and cravings the next day.",
        "Meal timing is a preference layer on top of those fundamentals. Choose the pattern that lets you hit your targets consistently, whether that is three regular meals or a fasting window.",
      ],
    },
    {
      heading: "Who should be careful",
      paragraphs: [
        "Fasting is not appropriate for everyone. If you are pregnant, managing diabetes or blood-sugar medication, have a history of disordered eating, or feel dizzy and unwell when skipping meals, talk to a medical professional before trying it. No diet trend is worth risking your health.",
      ],
    },
    {
      heading: "A practical starting point",
      paragraphs: [
        "Start with protein at every meal, vegetables and fibre for fullness, and a training plan you can repeat weekly. Track progress with photos, measurements, and gym performance — not just the scale. Our fat loss program pairs that structure with coaching check-ins; claim a free intro to map out your starting point.",
      ],
    },
  ],
  "nutrition-guide-sri-lanka": [
    {
      heading: "Rice and curry can absolutely work",
      paragraphs: [
        "You do not need imported foods to build muscle or lose fat in Sri Lanka. Rice, dhal, chickpeas, eggs, chicken, fish, milk, and curd can cover your protein and energy needs at a fraction of supplement prices. The skill is in portions and balance, not in avoiding local food.",
        "A simple plate rule: a palm-and-a-half of protein, a fist or two of rice depending on your goal, plenty of vegetables and mallum, and moderate coconut milk and oil — those last two are where calories quietly add up.",
      ],
    },
    {
      heading: "Protein sources that fit a local budget",
      paragraphs: [
        "Eggs, dhal, chickpeas, soya meat, canned or fresh fish, chicken, and milk are the workhorses. Combine plant proteins across the day — rice with dhal is a classic pairing — and aim for a protein source at every meal rather than one huge serving at night.",
        "If you use whey, treat it as convenience, not a requirement. One scoop after training is fine, but total daily protein from food matters far more than timing.",
      ],
    },
    {
      heading: "Adjusting for fat loss or muscle gain",
      paragraphs: [
        "For fat loss, keep protein high, trim rice portions slightly, go lighter on coconut milk and fried items, and load up on vegetables. For muscle gain, add a snack — milk, eggs, peanut butter sandwiches, or an extra serving at lunch — and make sure total calories actually rise.",
        "Hydration matters in our climate. Drink water through the day, and consider electrolytes during long, sweaty sessions.",
      ],
    },
    {
      heading: "Get a plan built around your food",
      paragraphs: [
        "Our Colombo coaches build nutrition guidance around the Sri Lankan foods you already eat, so the plan survives real life. Book a free intro session and bring a typical day of eating — we will show you how to adjust it for your goal.",
      ],
    },
  ],
  "common-workout-mistakes": [
    {
      heading: "Mistake 1: No progression plan",
      paragraphs: [
        "Doing the same weights for the same reps month after month gives your body no reason to change. Track your sessions and aim to beat last week by a rep or a small load increase on your main lifts.",
      ],
    },
    {
      heading: "Mistake 2: Ego lifting with broken form",
      paragraphs: [
        "Load only counts when the target muscle does the work. Half reps, swinging, and bouncing shift stress to joints and raise injury risk. Film a set occasionally or ask a coach to check your technique — small fixes unlock big progress.",
      ],
    },
    {
      heading: "Mistake 3: Skipping legs and posterior chain",
      paragraphs: [
        "Squats, hinges, rows, and carries build the strength and muscle that make everything else work. A balanced program trains push, pull, legs, and core across the week instead of only the muscles you see in the mirror.",
      ],
    },
    {
      heading: "Mistake 4: Training hard, recovering poorly",
      paragraphs: [
        "Muscle is built between sessions. Chronic short sleep, low protein, and no rest days will stall progress no matter how intense training feels. Schedule recovery like you schedule workouts.",
      ],
    },
    {
      heading: "Mistake 5: Changing programs every two weeks",
      paragraphs: [
        "Novelty feels productive but prevents mastery. Give a sensible program eight to twelve weeks, measure the outcome, then adjust. If you are unsure whether your plan fits your goal, book a free intro and a coach will review it with you.",
      ],
    },
  ],
  "mental-toughness-discipline-engine": [
    {
      heading: "Motivation starts, systems continue",
      paragraphs: [
        "Motivation is unreliable by design — it rises after a good week and vanishes after a hard day. People who stay consistent for years rely on systems: fixed training times, a written plan, gym clothes ready the night before, and a coach or training partner expecting them.",
        "Discipline is not a personality trait you either have or lack. It is the result of making the right action the easy action, repeated until it feels automatic.",
      ],
    },
    {
      heading: "Shrink the hard days",
      paragraphs: [
        "On low-energy days, the goal is not a personal record — it is showing up and doing a lighter version of the session. A 30-minute workout protects the habit and usually feels better than expected once you start. Missing entirely makes the next session harder to face.",
        "Track streaks of attendance, not just performance. Identity follows evidence: every completed session is proof that you are someone who trains.",
      ],
    },
    {
      heading: "Use your environment",
      paragraphs: [
        "Train where effort is normal. A gym floor full of people working hard, coaches who know your name, and a program with clear next steps all pull you forward on days willpower runs low. That is exactly the environment we build at Fitness Gym in Colombo.",
        "Start with one free intro session. Small commitment, real momentum.",
      ],
    },
  ],
  "ultimate-guide-pre-workout": [
    {
      heading: "Caffeine: the one that clearly works",
      paragraphs: [
        "Caffeine is the most evidence-backed pre-workout ingredient. A moderate dose 30 to 60 minutes before training can improve focus, perceived effort, and performance. Start low, especially if you are sensitive, and avoid late-evening doses that wreck your sleep — sleep loss costs more progress than caffeine adds.",
      ],
    },
    {
      heading: "Creatine: daily, not just pre-workout",
      paragraphs: [
        "Creatine monohydrate supports strength and muscle gain when taken daily; timing around the workout is not critical. It is one of the most studied supplements in sport. As with any supplement, check with a medical professional if you have kidney issues or take related medication.",
      ],
    },
    {
      heading: "Beta-alanine and nitrates",
      paragraphs: [
        "Beta-alanine can help with high-rep, burning sets over time, though the tingling sensation surprises many first-time users. Dietary nitrates from beetroot may support endurance performance for some athletes. Both are optional refinements, not foundations.",
      ],
    },
    {
      heading: "The real pre-workout checklist",
      paragraphs: [
        "Before buying anything: sleep well, eat enough across the day, hydrate, and follow a progressive program. A banana and water before training beat an expensive powder taken on an empty, exhausted system. Our coaches will happily review your current routine at a free intro session and tell you honestly what is worth keeping.",
      ],
    },
  ],
};
