/**
 * The five-step process. Wording is intentionally generic and truthful.
 * TODO (owner): confirm each step matches how Brewster actually works (see TODO.md).
 */
export interface Step {
  n: number;
  title: string;
  short: string;
  detail: string;
}

export const steps: Step[] = [
  {
    n: 1,
    title: 'Consultation & site visit',
    short: 'We talk through your goals, walk the property and listen to what matters to you.',
    detail:
      'It starts with a conversation. You tell us what you want to build or change, and we come out to see the lot or the house. We look at access, slope, the existing structure and anything that could affect cost or schedule, and we ask a lot of questions so nothing important is assumed.',
  },
  {
    n: 2,
    title: 'Plan & budget',
    short: 'We turn your ideas into a clear scope and an estimate you can understand.',
    detail:
      'Next we put the scope in writing: what is included, what materials and finishes are planned, and where allowances apply. The goal is an estimate you can read line by line, so you know what you are paying for before anything is built.',
  },
  {
    n: 3,
    title: 'Contract & permits',
    short: 'A written agreement, then the permits and inspections lined up.',
    detail:
      'Once the scope and budget feel right, we put it under a written contract. Permits go through your county or town inspections office, and the work is scheduled around the inspections it needs.',
  },
  {
    n: 4,
    title: 'Build with regular updates',
    short: 'One team coordinating every trade, with steady updates along the way.',
    detail:
      'During construction we coordinate the trades and suppliers so you are not chasing anyone. You get regular updates on progress and decisions coming up, so there are no surprises when you visit the site.',
  },
  {
    n: 5,
    title: 'Walkthrough & handover',
    short: 'We walk every room with you before you get the keys.',
    detail:
      'At the end we walk the finished work together, note anything that needs attention and take care of it. Then the space is yours.',
  },
];
