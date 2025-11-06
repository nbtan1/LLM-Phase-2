export type CandidateLevel = 'junior' | 'mid' | 'senior'
export type CandidateRole = 'product_manager' | 'truck_driver' | 'barista'

interface RoleLabelMap {
  [key: string]: string
}

export const ROLE_LABELS: RoleLabelMap = {
  product_manager: 'Product Manager',
  truck_driver: 'Truck Driver',
  barista: 'Barista'
}

export const LEVEL_LABELS: RoleLabelMap = {
  junior: 'Junior',
  mid: 'Mid',
  senior: 'Senior'
}

const cvs: Record<CandidateRole, Record<CandidateLevel, string>> = {
  product_manager: {
    junior:
      `Junior Product Manager
Summary: Early-career PM with internship experience supporting roadmap grooming and writing user stories. Comfortable with Jira, basic SQL, and collaborating with designers and engineers.
Experience:
- Assisted in defining MVP scope for a mobile feature, wrote acceptance criteria, and coordinated a small beta test.
- Helped analyze metrics in dashboards, triaged feedback with design, and closed the loop with early users.
Skills: user stories, backlog refinement, basic analytics, communication, Figma, Jira.
Education: BSc in Business and Information Systems.`,
    mid:
      `Mid-level Product Manager
Summary: 4+ years driving product discovery and delivery for B2B SaaS. Leads cross-functional squads, aligns stakeholders, defines OKRs, and ships outcomes.
Experience:
- Owned onboarding funnel; increased activation by 18% through iterative experiments and UX improvements.
- Partnered with sales to refine ICP and roadmap; shipped self-serve trials improving conversion by 9%.
Skills: discovery, roadmap, metrics, experimentation, SQL, A/B testing, stakeholder management.
Education: BSc in Computer Science.`,
    senior:
      `Senior Product Manager
Summary: 8+ years leading product strategy across multiple domains. Defines vision, drives measurable outcomes, mentors PMs, and partners with executives.
Experience:
- Scaled a platform initiative that improved retention by 12% YoY across two product lines.
- Introduced quarterly planning with clear KPIs; aligned three squads to deliver cross-team features at scale.
Skills: product strategy, OKRs, growth, platform, experiment design, analytics, leadership, stakeholder alignment.
Education: MSc in Human-Computer Interaction.`
  },
  truck_driver: {
    junior:
      `Junior Truck Driver
Summary: Entry-level CDL holder with clean record and strong safety mindset. Experienced with short local routes under supervision.
Experience:
- Assisted senior drivers on local deliveries; performed basic pre-trip inspections and updated ELD logs.
- Loaded and secured cargo with straps and load bars; communicated ETA changes to dispatch.
Skills: safety, ELD logs, route basics, time management, customer service.
Licenses: CDL Class A.`,
    mid:
      `Mid-level Truck Driver
Summary: 4 years of regional driving with consistent on-time deliveries and zero at-fault incidents. Proficient with ELD, HOS compliance, and preventive inspections.
Experience:
- Operated tractor‑trailers across multi‑state routes; maintained 98% on‑time delivery over 500+ loads.
- Coordinated with dispatch to adjust for weather and last‑mile constraints; managed reefer and dry van.
Skills: route planning, defensive driving, DOT compliance, cargo securement, basic maintenance.
Licenses: CDL Class A; endorsements: T, N.`,
    senior:
      `Senior Truck Driver
Summary: 10+ years OTR and regional experience with an excellent safety record. Mentors junior drivers and optimizes routes to improve fuel efficiency.
Experience:
- Managed complex OTR deliveries through variable weather and tight windows; zero preventable incidents in 5 years.
- Mentored 6 junior drivers on pre/post‑trip inspections, incident reporting, and fuel‑efficient driving.
Skills: advanced route planning, HAZMAT awareness, fuel optimization, mentoring, safety leadership.
Licenses: CDL Class A; endorsements: H, N, T.`
  },
  barista: {
    junior:
      `Junior Barista
Summary: Enthusiastic entry-level barista with basic espresso skills and strong customer service. Learns quickly and follows station checklists.
Experience:
- Prepared drip coffee and core espresso drinks during morning rush; maintained station cleanliness.
- Restocked supplies, handled POS, and resolved customer issues with a friendly attitude.
Skills: espresso basics, milk steaming, POS, cleaning standards, hospitality.`,
    mid:
      `Mid-level Barista
Summary: 3+ years of specialty coffee experience, consistent quality, and shift leadership. Calibrates grinders and trains new hires on recipes and workflows.
Experience:
- Calibrated grinders and dialed in espresso; maintained consistency at 150+ drinks per shift.
- Coordinated with kitchen during peak hours; trained 4 new hires on recipes and workflows.
Skills: espresso dialing, latte art, customer service, inventory, training, quality control.`,
    senior:
      `Senior Barista / Lead
Summary: 6+ years in specialty coffee, leads quality programs and supplier relationships. Coaches baristas, refines menus, and drives guest satisfaction.
Experience:
- Set espresso profiles and curated seasonal offerings; organized monthly tastings for staff and VIPs.
- Implemented maintenance schedules and workflow changes that improved throughput by 12% and NPS by 10pts.
Skills: advanced extraction, training, operations, menu development, equipment maintenance, leadership.`
  }
}

export function getDummyCv(role: CandidateRole, level: CandidateLevel): string {
  return cvs[role][level]
}

export const ROLES: CandidateRole[] = ['product_manager', 'truck_driver', 'barista']
export const LEVELS: CandidateLevel[] = ['junior', 'mid', 'senior']


