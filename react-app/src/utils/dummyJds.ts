import type { CandidateLevel, CandidateRole } from './dummyCvs'
import { LEVEL_LABELS, ROLE_LABELS } from './dummyCvs'

const jds: Record<CandidateRole, Record<CandidateLevel, string>> = {
  product_manager: {
    junior:
      `Junior Product Manager — Job Description
About the company
We’re a product-led tech company helping small businesses run smarter. We value curiosity, customer empathy, and shipping measurable outcomes.

About the role
You’ll support a cross-functional squad to deliver customer value. You’ll learn discovery, help define scope, and ensure quality delivery for iterative releases.

Key responsibilities
- Draft clear user stories, acceptance criteria, and lightweight PRDs
- Groom and prioritise the backlog with your squad lead and designer
- Co-ordinate small experiments, collect feedback, and summarise learnings
- Monitor dashboards to track adoption and flag quality regressions

Skills & experience
- 0–2 years in a product, BA, or similar role
- Strong written communication and stakeholder collaboration
- Familiarity with Jira/Asana and basic comfort with data dashboards
- Nice to have: SQL basics, A/B testing exposure, Figma proficiency

Benefits
- Flexible work, learning budget, and supportive mentorship from senior PMs

How to apply
Send a short note on why you’re excited about product and a link to something you’ve shipped (school, work, or personal).`,
    mid:
      `Product Manager — Job Description
About the company
We build B2B SaaS used by thousands of customers. We’re outcome-focused and iterate quickly based on evidence.

About the role
You’ll own a problem space end‑to‑end: clarify customer jobs, prioritise the roadmap, and lead a squad to deliver measurable impact.

Key responsibilities
- Define OKRs, success metrics, and a clear roadmap for your area
- Run discovery interviews, define hypotheses, and validate solutions
- Write succinct PRDs and align design/engineering on scope and trade‑offs
- Launch, measure, and iterate to improve adoption, activation, and retention
- Partner with GTM on enablement and customer rollout

Skills & experience
- 3–5 years as a PM (or equivalent) in SaaS
- Proven track record of shipping outcomes, not just output
- Comfortable with analytics (funnels, cohorts) and basic SQL
- Strong stakeholder management and crisp communication

Benefits
- Hybrid work, competitive salary, equity options, and professional development support

How to apply
Share a brief case study: problem, approach, what you shipped, and results.`,
    senior:
      `Senior Product Manager — Job Description
About the company
We’re scaling rapidly and investing in platform capabilities that unlock new product experiences across the suite.

About the role
You’ll set vision and multi‑quarter strategy for a critical domain, lead complex cross‑team initiatives, and mentor PMs while raising the bar for product practice.

Key responsibilities
- Craft compelling strategy narratives and drive alignment with executives
- Translate strategy into clear OKRs, prioritised roadmaps, and measurable bets
- Lead discovery at depth; validate riskiest assumptions early
- Orchestrate delivery across multiple teams; manage dependencies and risks
- Establish product quality standards for discovery, delivery, and measurement
- Coach/mentor PMs; foster a culture of outcomes and learning

Skills & experience
- 7+ years in product with demonstrated strategic impact
- Excellent executive communication and influence
- Strong analytics; comfortable with experimentation at scale
- Nice to have: Platform/product‑led growth experience; marketplace or ecosystem background

Benefits
- Flexible/hybrid, competitive comp with equity, generous leave, and L&D budget

How to apply
Include a short narrative of an initiative you led: context, choices, results, and learnings.`
  },
  truck_driver: {
    junior:
      `Junior Truck Driver — Job Description
About the role: Entry-level driver supporting local deliveries under supervision. Emphasis on safety, punctuality, and customer service.
Responsibilities:
- Assist with pre-trip inspections and ELD logs
- Safely operate vehicle on local routes and follow dispatch instructions
- Help load/unload and secure cargo as directed
- Maintain cleanliness and basic upkeep
Requirements:
- CDL Class A and clean driving record
- Strong safety mindset and reliability
- Good communication with dispatch and customers
Nice to have: Experience with pallet jacks, liftgates`,
    mid:
      `Truck Driver (Regional) — Job Description
About the role: Regional tractor-trailer operations with consistent on-time performance. Ensure HOS compliance and cargo integrity.
Responsibilities:
- Complete pre/post-trip inspections and maintain accurate ELD logs
- Plan efficient routes and adapt to traffic/weather conditions
- Coordinate with dispatch and facilities for loading/unloading
- Follow DOT regulations and company safety standards
Requirements:
- 3–5 years regional driving; CDL Class A
- Zero or minimal at-fault incidents; strong safety record
- Proficient with HOS/ELD and cargo securement
Nice to have: Refrigerated and dry van experience; endorsements T/N`,
    senior:
      `Senior Truck Driver — Job Description
About the role: Experienced driver handling complex deliveries and mentoring junior drivers. Optimize fuel usage and uphold highest safety standards.
Responsibilities:
- Manage multi-state routes and tight delivery windows
- Perform thorough inspections and incident reporting
- Coach junior drivers on safety and compliance
- Collaborate with dispatch on schedule optimization
Requirements:
- 8+ years OTR/regional; CDL Class A
- Excellent safety record and customer communication
- Strong knowledge of DOT regulations and route planning
Nice to have: H/N/T endorsements; HAZMAT experience`
  },
  barista: {
    junior:
      `Junior Barista — Job Description
About the role: Prepare coffee and basic espresso drinks while delivering great hospitality. Learn recipes, maintain station standards, and support the team.
Responsibilities:
- Prepare drip coffee and simple espresso beverages
- Maintain cleanliness and restock according to checklists
- Operate POS and engage customers with a friendly attitude
- Follow food safety and hygiene standards
Requirements:
- Strong customer service and teamwork
- Ability to follow recipes and station workflows
- Punctual, organized, and eager to learn
Nice to have: Basic latte art experience`,
    mid:
      `Barista (Specialty) — Job Description
About the role: Ensure consistent beverage quality, calibrate equipment, and help train new hires. Maintain speed, cleanliness, and guest satisfaction.
Responsibilities:
- Dial-in espresso and calibrate grinders
- Execute drinks to spec during peak rushes
- Support training and uphold quality standards
- Manage inventory and reduce waste
Requirements:
- 2–4 years specialty coffee experience
- Strong espresso skills and attention to detail
- Excellent customer service and multitasking
Nice to have: Recipe development, latte art proficiency`,
    senior:
      `Lead Barista — Job Description
About the role: Lead quality programs, mentor baristas, and collaborate on menu development. Improve workflows and guest experience KPIs.
Responsibilities:
- Set espresso profiles and lead tastings
- Coach team on extraction, milk texture, and service
- Coordinate maintenance schedules and vendor relationships
- Analyze throughput and implement process improvements
Requirements:
- 5+ years specialty coffee; leadership experience
- Deep knowledge of extraction and equipment care
- Strong training and communication skills
Nice to have: Competition experience, menu R&D`
  }
}

export function getDummyJd(role: CandidateRole, level: CandidateLevel): string {
  return jds[role][level]
}

export { ROLE_LABELS, LEVEL_LABELS }


