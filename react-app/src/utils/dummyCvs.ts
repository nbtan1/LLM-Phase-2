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
Experience: Assisted in defining MVP scope for a mobile feature, wrote acceptance criteria, and coordinated a small beta test. Helped analyze metrics in dashboards and gathered feedback from users.
Skills: user stories, backlog refinement, basic analytics, communication, Figma, Jira.
Education: BSc in Business and Information Systems.`,
    mid:
      `Mid-level Product Manager
Summary: 4+ years driving product discovery and delivery for B2B SaaS. Leads cross-functional squads, aligns stakeholders, defines OKRs, and ships outcomes.
Experience: Owned onboarding funnel, increased activation by 18% through iterative experiments. Partnered with sales to refine ICP and roadmap. Writes clear PRDs, facilitates discovery interviews, and collaborates closely with design and engineering.
Skills: discovery, roadmap, metrics, experimentation, SQL, A/B testing, stakeholder management.
Education: BSc in Computer Science.`,
    senior:
      `Senior Product Manager
Summary: 8+ years leading product strategy across multiple domains. Defines vision, drives measurable outcomes, mentors PMs, and partners with executives.
Experience: Scaled a platform initiative that improved retention by 12% YoY. Introduced a quarterly planning process, clarified KPIs, and shipped cross-team features at scale. Deeply data-driven and customer-obsessed, with proven delivery.
Skills: product strategy, OKRs, growth, platform, experiment design, analytics, leadership, stakeholder alignment.
Education: MSc in Human-Computer Interaction.`
  },
  truck_driver: {
    junior:
      `Junior Truck Driver
Summary: Entry-level CDL holder with clean record and strong safety mindset. Experienced with short local routes under supervision.
Experience: Assisted senior drivers on deliveries, performed basic pre-trip inspections, and learned ELD logging. Familiar with loading, securing cargo, and communicating with dispatch.
Skills: safety, ELD logs, route basics, time management, customer service.
Licenses: CDL Class A.`,
    mid:
      `Mid-level Truck Driver
Summary: 4 years of regional driving with consistent on-time deliveries and zero at-fault incidents. Proficient with ELD, HOS compliance, and preventive inspections.
Experience: Operated tractor-trailer across multi-state routes, coordinated schedules with dispatch, and handled last‑mile constraints. Experienced with refrigerated and dry van loads.
Skills: route planning, defensive driving, DOT compliance, cargo securement, basic maintenance.
Licenses: CDL Class A; endorsements: T, N.`,
    senior:
      `Senior Truck Driver
Summary: 10+ years OTR and regional experience with an excellent safety record. Mentors junior drivers and optimizes routes to improve fuel efficiency.
Experience: Managed complex deliveries, variable weather conditions, and tight windows. Expert in pre/post-trip inspections, incident reporting, and customer communication.
Skills: advanced route planning, HAZMAT awareness, fuel optimization, mentoring, safety leadership.
Licenses: CDL Class A; endorsements: H, N, T.`
  },
  barista: {
    junior:
      `Junior Barista
Summary: Enthusiastic entry-level barista with basic espresso skills and strong customer service. Learns quickly and follows station checklists.
Experience: Prepared drip coffee and simple espresso drinks, maintained cleanliness, and restocked supplies. Handled POS and engaged customers with a friendly attitude.
Skills: espresso basics, milk steaming, POS, cleaning standards, hospitality.`,
    mid:
      `Mid-level Barista
Summary: 3+ years of specialty coffee experience, consistent quality, and shift leadership. Calibrates grinders and trains new hires on recipes and workflows.
Experience: Manages rush hours, coordinates with kitchen, and maintains equipment. Implements waste reduction practices and ensures high service standards.
Skills: espresso dialing, latte art, customer service, inventory, training, quality control.`,
    senior:
      `Senior Barista / Lead
Summary: 6+ years in specialty coffee, leads quality programs and supplier relationships. Coaches baristas, refines menus, and drives guest satisfaction.
Experience: Sets espresso profiles, curates seasonal offerings, organizes tastings, and ensures maintenance schedules. Works with managers to improve throughput and NPS.
Skills: advanced extraction, training, operations, menu development, equipment maintenance, leadership.`
  }
}

export function getDummyCv(role: CandidateRole, level: CandidateLevel): string {
  return cvs[role][level]
}

export const ROLES: CandidateRole[] = ['product_manager', 'truck_driver', 'barista']
export const LEVELS: CandidateLevel[] = ['junior', 'mid', 'senior']


