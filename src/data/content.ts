export interface InboxMessage {
  id: string;
  sender: string;
  subject: string;
  receivedAt: string;
  unread: boolean;
  code?: string;
  body: string;
}

export const DOMAINS = ['tempmail.io', 'dropnote.me', 'tuck.email'] as const;
export type TempMailDomain = (typeof DOMAINS)[number];

const ALIAS_WORDS = [
  'zinnia',
  'cedar',
  'nora',
  'linen',
  'hazel',
  'brook',
  'wren',
  'clara',
  'finley',
  'maple',
  'rowan',
  'clover',
  'otter',
  'breeze',
  'quinn',
  'amber',
  'birch',
];

const ALIAS_LETTERS = 'abcdefghjkmnpqrstuvwxyz';

export function generateAlias(): string {
  const word = ALIAS_WORDS[Math.floor(Math.random() * ALIAS_WORDS.length)];
  const letter = ALIAS_LETTERS[Math.floor(Math.random() * ALIAS_LETTERS.length)];
  const num = Math.floor(10 + Math.random() * 89);
  return `${word}.${letter}${num}`;
}

export function createSampleIncomingMessage(step: number, recipient: string): InboxMessage {
  const a = Math.floor(100 + Math.random() * 900);
  const b = Math.floor(100 + Math.random() * 900);
  const code = `${a} ${b}`;

  const templates: Omit<InboxMessage, 'id'>[] = [
    {
      sender: 'Kestrel App',
      subject: `Your verification code is ${a}${b}`,
      receivedAt: 'Just now',
      unread: true,
      code,
      body: `Use this code to confirm ${recipient}. It expires in 10 minutes. Once you're in, you can close this page and leave the inbox behind.`,
    },
    {
      sender: 'NordicRoast',
      subject: 'Your 20% welcome code is here',
      receivedAt: 'Just now',
      unread: true,
      code: 'ROAST20',
      body: `Thanks for stopping by. Enter ROAST20 at checkout for 20% off your order — and enjoy keeping your main inbox free of daily sale emails.`,
    },
    {
      sender: 'Harbor Wi-Fi',
      subject: 'Your guest Wi-Fi pass is ready',
      receivedAt: 'Just now',
      unread: true,
      code: `AIR-${a}`,
      body: `You're connected for the next 3 hours. Use this pass code if your phone or laptop reconnects before you leave.`,
    },
  ];

  const chosen = templates[step % templates.length];
  return {
    ...chosen,
    id: `sample-${Date.now()}-${step}`,
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Hannah Brooks',
    role: 'Designer, Portland',
    quote:
      'I used to unsubscribe from dozens of stores every weekend just from grabbing discount codes. Now my main inbox actually feels calm again.',
    avatar:
      'https://images.pexels.com/photos/33663653/pexels-photo-33663653.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=280',
    initials: 'HB',
  },
  {
    id: 't2',
    name: 'Nadia Mensah',
    role: 'Student, Toronto',
    quote:
      'So refreshing to find a temp email site that looks clean, has no confusing menus, and works the second you open the tab.',
    avatar:
      'https://images.pexels.com/photos/7717254/pexels-photo-7717254.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=280',
    initials: 'NM',
  },
  {
    id: 't3',
    name: 'Claire Lindholm',
    role: 'Writer, Melbourne',
    quote:
      'Perfect for airport Wi-Fi, quick downloads, and trying out new apps. Copy the address, grab the code, done.',
    avatar:
      'https://images.pexels.com/photos/14208763/pexels-photo-14208763.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=280',
    initials: 'CL',
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Is Temp Mail really 100% free?',
    answer:
      'Yes. Everything on Temp Mail is completely free to use. There are no paid tiers, no locked features, no trials, and no credit card will ever be asked for.',
  },
  {
    id: 'faq-2',
    question: 'Do I need to create an account?',
    answer:
      'No. A temporary email address is ready the moment you open the page — no name, no password, and no personal email required.',
  },
  {
    id: 'faq-3',
    question: 'How long does my temporary inbox stay open?',
    answer:
      'Each inbox starts with 15 minutes on the clock, which is plenty for quick codes and links. If you need a little longer, click "+15m" to extend it up to an hour, or click "New" anytime to start fresh.',
  },
  {
    id: 'faq-4',
    question: 'What happens to my emails when time runs out?',
    answer:
      'They are automatically deleted and cannot be recovered. We never save backups, build a profile on you, or sell your information.',
  },
  {
    id: 'faq-5',
    question: 'When should I use (and not use) a temporary email?',
    answer:
      'It is great for shopping coupons, free downloads, Wi-Fi logins, and trying new websites. For important accounts you plan to keep—like banking, health, or work—always use your real email.',
  },
];

export type InfoModalTopic = 'privacy' | 'terms' | 'contact';

export const INFO_TOPICS: Record<
  InfoModalTopic,
  { title: string; subtitle: string; points: { heading: string; text: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Plain and simple: we keep your mail private and never hold onto it.',
    points: [
      {
        heading: 'No account data collected',
        text: 'You do not sign up to use Temp Mail, so we never ask for your name, phone number, or personal email address.',
      },
      {
        heading: 'Automatic deletion',
        text: 'Incoming messages are kept only for your active session and deleted permanently once your timer runs out or you clear the inbox.',
      },
      {
        heading: 'No selling or sharing',
        text: 'We do not sell your messages, share data with advertisers, or inject tracking scripts into your inbox.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'A few simple rules that keep Temp Mail clean and reliable for everyone.',
    points: [
      {
        heading: 'Receive-only inbox',
        text: 'Temp Mail is made for receiving everyday codes, coupons, and links. You cannot send outgoing emails from a temporary address.',
      },
      {
        heading: 'Short-term by design',
        text: 'Because messages expire automatically, please copy anything you want to keep before closing the page or starting a new inbox.',
      },
      {
        heading: 'Use it respectfully',
        text: 'Please avoid automated scripts or abusive sign-ups so Temp Mail stays fast and welcome across the web.',
      },
    ],
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Have a question or a suggestion? We would love to hear from you.',
    points: [
      {
        heading: 'General questions',
        text: 'Write to us anytime at hello@tempmail.io and we will get back to you within a day or two.',
      },
      {
        heading: 'Report an issue',
        text: 'Spot a bug or want to report misuse? Let us know at support@tempmail.io.',
      },
    ],
  },
};
