/**
 * Partnership type copy, from "EB Partnership Types.docx" (Exact Benefits, 2026-12-01).
 * `intro` is the opening sentences (what usually happens in the space).
 * `answer` is the highlighted text in the document (how Exact Benefits meets the need).
 * Change this copy only with Exact Benefits' sign-off.
 */
export type PartnershipType = {
  heading: string;
  intro: string;
  answer: string;
};

export const partnershipTypes = {
  brokers: {
    heading: "Benefits Brokers & Consultants",
    intro:
      "One of the hardest parts of being a benefits broker is having an answer for every employee’s situation. Medicare-eligible employees bring some of the toughest questions, and they’re often the most tenured people in the group, with the most say in its benefits. With an Exact Benefits Medicare Partnership, you have an answer for every one of them.",
    answer:
      "We work as an extension of your agency, with a 50-state licensing footprint and no cost to you, your clients, or their employees. You keep the client relationship, and we handle Medicare education and enrollment. Employees book through a dedicated scheduling link that matches them with a salaried, non-commissioned Exact Benefits Medicare Agent licensed in their state. We meet by video or phone, every appointment ends with clear next steps, and a live dashboard shows where every employee stands. If one of your groups moves to a CHOICE/ICHRA, we guide Medicare-eligible employees through every deadline and step, from applying for Parts A and B to timing their plan with HRA reimbursement, so nothing falls through the cracks.",
  },
  employers: {
    heading: "Employers & HR Teams",
    intro:
      "Medicare questions land on HR every day: an employee turning 65, someone weighing Medicare against the group plan, a longtime team member about to retire. The stakes are real, and HR isn’t positioned to give Medicare advice. Exact Benefits becomes an extension of your HR team.",
    answer:
      "Every eligible employee and spouse gets a dedicated, licensed agent who explains their options and timelines with no sales agenda. Our agents are salaried, not commissioned, and every decision belongs to the employee. For retirees, we get the timing right so leaving your plan doesn’t mean a coverage gap or a lifelong penalty. Your company gets documented compliance protection, with a Safe Harbor attestation at every consultation, and a dedicated account manager. There’s no cost to you or your employees.",
  },
  platforms: {
    heading: "CHOICE/ICHRA Platforms & Benefit Administrators",
    intro:
      "Your platform was built to move employees onto individual coverage efficiently. Medicare-eligible employees need something different: a real conversation with a licensed agent who can walk them through Parts A and B, plan options, and timing.",
    answer:
      "Exact Benefits plugs into your workflow as that Medicare layer. Your team keeps ownership of plan administration, contributions, and reimbursement, and we handle Medicare education and enrollment. Employees book through a dedicated scheduling link that matches them with an Exact Benefits Medicare Agent licensed in their state. We meet by video or phone, and every appointment ends with next steps that reinforce your reimbursement and documentation requirements for a smooth client journey. A live partner dashboard shows your team appointments, enrollment progress, and plan selections without anyone having to chase updates. Our 50-state licensing footprint lets us scale with your book wherever your employers are.",
  },
  advisors: {
    heading: "Financial Advisors & Retirement Providers",
    intro:
      "Your clients trust you with their retirement plan, and Medicare is where that plan meets its first hard deadlines. A client may be turning 65, leaving employer coverage, already on Medicare and looking at options, or offered a CHOICE Arrangement (ICHRA) by their employer. In any of these cases, a missed enrollment window can add a penalty to their premiums for as long as they have coverage.",
    answer:
      "With an Exact Benefits Medicare Partnership, you have a licensed Medicare resource for every one of them, at no cost to you or your clients. You keep the client relationship and every tax and investment decision, and we handle Medicare education and enrollment. Clients book through a dedicated scheduling link that matches them with a salaried, non-commissioned Exact Benefits Medicare Agent licensed in their state. We meet by video or phone, and every appointment ends with clear next steps. We also cover the places where Medicare touches the plan you built: IRMAA surcharges based on income from two years earlier, HSA contributions that must stop once Medicare starts, and Part B and Part D timing. With your client’s permission, you can see where each referral stands. Our 50-state licensing footprint lets us serve your clients wherever they retire.",
  },
  peos: {
    heading: "PEOs",
    intro:
      "Your clients choose a PEO for one partner that handles all of HR. Medicare is where that promise often breaks down. An employee turning 65 or nearing retirement gets pointed to an 800 number or a stack of government mail, and the all-in-one experience suddenly feels disjointed. Exact Benefits closes that gap.",
    answer:
      "Every Medicare-eligible worksite employee and spouse gets a dedicated, licensed agent who explains their options and timelines with no sales agenda. Our agents are salaried, not commissioned, and the employee always makes the decision. That gives you a Medicare answer competing PEOs don’t have. When employees understand how Medicare could work for them, the choices they make can also support healthier renewals on your master medical plan. With 50-state licensing, we cover every client site you serve. Every consultation includes a signed Safe Harbor attestation, and there’s no cost to you, your clients, or their employees.",
  },
  hris: {
    heading: "HRIS & Benefits Technology",
    intro:
      "Your platform is where employees go for everything benefits-related, except Medicare. Usually that’s where they get sent somewhere else, with no handoff and no visibility into what happens next. Exact Benefits brings Medicare guidance inside the experience you’ve already built.",
    answer:
      "Through HRIS integration, Medicare-eligible employees and spouses can be identified and connected to a dedicated, licensed agent without leaving your client’s benefits journey. Each agent explains their options and timelines with no sales agenda. Our agents are salaried, not commissioned, and the employee always makes the decision. For your clients, that turns a common gap into a seamless experience. For you, it’s a differentiator competing platforms can’t match. With 50-state licensing, we cover every client you serve. Every consultation includes a signed Safe Harbor attestation, and there’s no cost to you, your clients, or their employees.",
  },
} satisfies Record<string, PartnershipType>;
