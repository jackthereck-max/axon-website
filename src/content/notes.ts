/**
 * Development notes.
 *
 * A real journal, not a blog with invented posts. Every note below is built
 * only from facts already established elsewhere on the site: one product, a
 * formula still being revised, a Korean cosmetic formulation laboratory, a
 * founder using samples in daily life, and a commitment to publish the
 * ingredient list when it is final.
 *
 * No note carries a date. Real dates are not available, and a fabricated
 * publishing date on a development journal is exactly the kind of small
 * invention that makes everything around it untrustworthy. Notes carry a status
 * instead, which is true and also more useful.
 */

export type NoteStatus = 'published' | 'in-progress';

export interface Note {
  slug: string;
  title: string;
  /** Shown in the index and as the article standfirst. */
  standfirst: string;
  /** One-word topic, used as the filing label. */
  topic: string;
  status: NoteStatus;
  /** Rough reading time, computed from the body at build time would be overkill. */
  minutes: number;
  body: string[];
  /** A single pulled sentence, set larger inside the article. */
  pull?: string;
}

export const noteStatusLabel: Record<NoteStatus, string> = {
  published: 'Published',
  'in-progress': 'Being written',
};

export const notesIntro = {
  eyebrow: 'NOTES',
  heading: 'Working notes from a product that is not finished.',
  intro:
    'Short pieces on the decisions behind AXON 01, written while they are still being made. No launch announcements, because there is nothing to announce yet.',
} as const;

export const NOTES: Note[] = [
  {
    slug: 'why-axon-is-one-product',
    title: 'Why AXON is one product',
    standfirst:
      'Every brand is advised to launch a range. Here is why AXON 01 is deliberately alone.',
    topic: 'Product',
    status: 'published',
    minutes: 3,
    pull: 'A range solves the brand’s problem. One product solves the visitor’s.',
    body: [
      'The standard advice for a new skincare brand is to launch with three or four products, because a range looks established, fills a shelf, and raises the average order value. All of that is true, and none of it is a reason for the person buying it.',
      'AXON started from the opposite end. The founder already owned a cabinet full of products, and the problem was never that he was short of options. The problem was that the routine had grown to the point where using it properly took more attention than it was worth, and skipping it felt like the easier option most mornings.',
      'A range would have reproduced that problem in a new set of bottles. So the brief was narrowed until only one thing was left: the single step he would actually do every day, done properly.',
      'That constraint is doing real work. It means the formula cannot lean on a companion product to make up for something it does not do. It has to be comfortable enough for daily use on its own, on skin that does not tolerate much, and it has to be good enough that reaching for it is automatic.',
      'It also means there is nowhere to hide. With one product, the product is the brand. If it is not right, there is no second item to distract from it, which is a large part of why the formula is still being revised rather than shipped.',
    ],
  },
  {
    slug: 'why-the-formula-is-still-changing',
    title: 'Why the formula is still changing',
    standfirst:
      'A version arrives, it gets used, it gets written up, and it goes back. What that loop is actually for.',
    topic: 'Development',
    status: 'published',
    minutes: 4,
    pull: 'The question is never whether it works on paper. It is whether he wants to use it again tomorrow.',
    body: [
      'AXON 01 is being developed with a Korean cosmetic formulation laboratory. They send a version of the formula made to the current brief. It gets used in an ordinary routine, every morning, on the founder’s own skin. What happens next is the part that takes the time.',
      'The notes that go back are not about whether the formula meets a specification. A laboratory can hit a specification. They are about the things a specification does not capture: how it spreads, how much you need, whether it has finished absorbing before you need to leave, how it feels at four in the afternoon, and whether it is still comfortable on a day when the skin is not behaving.',
      'Those observations go back to the formulators, the formula is adjusted against them, and a revised version comes back. Then it starts again.',
      'This is product development, not a study. One person using samples in daily life and describing how they feel to use is exactly that and nothing more, and it is not presented here as evidence of a result. What it is good for is catching the difference between a formula that is technically correct and one that a person will actually keep using, which is the difference that decides whether a daily product is any good.',
      'The loop ends when the answer to "would you use this again tomorrow" stops having a qualification attached to it. That has not happened yet, which is why there is no launch date on this website.',
    ],
  },
  {
    slug: 'what-one-step-means',
    title: 'What one step actually means',
    standfirst: 'Not a marketing shape. A specific claim about what happens after you cleanse.',
    topic: 'Product',
    status: 'published',
    minutes: 2,
    body: [
      'One step means one product after cleansing. That is the whole definition, and it is worth being precise about because the phrase gets used loosely.',
      'It does not mean AXON replaces cleansing. Cleanse however you already do. It does not mean you are forbidden from using anything else, either. If you have a sunscreen you like, or something a doctor has told you to use, that does not stop.',
      'What it means is that the moisturising step is one application rather than a sequence, and that nothing in the routine is designed to only work if you also bought the next product along. The rest becomes optional instead of assumed.',
      'The reason that matters is compliance, in the ordinary sense of the word rather than the regulatory one. A routine that takes thirty seconds gets done on the mornings when a routine that takes five minutes does not.',
    ],
  },
  {
    slug: 'publishing-the-ingredients-plainly',
    title: 'On publishing every ingredient in plain English',
    standfirst:
      'The list will be published in full, with what each ingredient is doing, in language that does not need decoding.',
    topic: 'Transparency',
    status: 'published',
    minutes: 2,
    pull: 'An ingredient list nobody can read is a disclosure in form only.',
    body: [
      'Cosmetic ingredient lists are published in INCI names, which is a real international standard and genuinely useful if you already know how to read one. For most people it is a wall of Latin that technically discloses everything and communicates nothing.',
      'When the AXON 01 formula is final, the full list will be published on this site with every ingredient named and a plain-English line explaining what it is doing in the formula. Not a summary, not the interesting three, and no unnamed proprietary complex standing in for the rest.',
      'That is not happening yet, for one reason: the formula is still being revised. Publishing a list now would mean publishing one that changes, and a list that changes quietly is worse than no list at all.',
      'This matters most to exactly the people AXON is being developed for. If your skin does not tolerate much, you have probably learned which specific things you react to, and the only way to check a new product against that is a complete list you can actually read.',
    ],
  },
  {
    slug: 'between-one-sample-and-the-next',
    title: 'What happens between one sample and the next',
    standfirst:
      'The gap between two versions is not waiting. It is the part of the process where the decisions get made.',
    topic: 'Development',
    status: 'in-progress',
    minutes: 3,
    body: [
      'This note is being written as the current round of refinement continues, and it will be published here when there is something worth saying that is not just a description of the process in general terms.',
      'What can be said now is that the interval between two versions is where the actual argument happens: which of the observations from daily use are about the formula, which are about the weather, and which are about having used it wrong. Only the first kind should change anything.',
    ],
  },
];

export function noteBySlug(slug: string): Note | undefined {
  return NOTES.find((note) => note.slug === slug);
}
