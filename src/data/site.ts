export const SITE_INFO = {
  brandTitle: 'SC International',
  brandSubtitle: 'Summer School',
  fullName: 'SC International Summer School',
  shortName: 'SCISS',
  addressLine1: '1 Ames Hill Dr',
  addressLine2: 'Springfield, MA 01105',
  email: 'sciss@springfieldca.org',
  phoneDisplay: '+1 (929) 928-1085',
  phoneHref: 'tel:+19299281085',
  officeDisplay: '+1 (413) 345-6116',
  wechatHandle: 'SC-Academy',
  wechatUrl: 'https://mp.weixin.qq.com/s/I8BFKB756i1LBZ715cFjHA',
  copyrightYear: 2027,
  tuition2027: '$5,500',
  summerDates2027: 'July 11 – Aug 7, 2027',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: 'index.html' },
  { label: 'Programs', href: 'index.html#programs' },
  { label: 'Why SCISS', href: 'why-sciss.html' },
  { label: 'Campus Life', href: 'campus-life.html' },
  { label: 'Team', href: 'staff.html' },
  { label: 'Gallery', href: 'gallery.html' },
  { label: 'Apply', href: 'apply.html' },
  { label: 'Contact', href: 'contact.html' },
] as const;

export const ACTIVE_PROGRAMS_2027 = [
  {
    slug: 'path-to-wall-street.html',
    cardClass: 'finance',
    tag: 'Investment & Leadership',
    datesShort: 'Jul 11 – Jul 24, 2027',
    datesFull: 'July 11 – July 24, 2027',
    session: 'Session 1',
    grades: 'Grades 8–12+',
    title: 'Path to Wall Street',
    description:
      'Learn market thinking, stock analysis, investment strategy, portfolio simulation, and financial decision-making.',
    applySummary:
      'Two-week residential session combining financial markets, portfolio simulation, leadership, and supervised campus life.',
    tuition: SITE_INFO.tuition2027,
  },
  {
    slug: 'superteen-venture-accelerator.html',
    cardClass: 'startup',
    tag: 'Entrepreneurship & Leadership',
    datesShort: 'Jul 25 – Aug 07, 2027',
    datesFull: 'July 25 – August 7, 2027',
    session: 'Session 2',
    grades: 'Grades 6–12+',
    title: 'SuperTeen Venture Accelerator',
    description:
      'Build startup ideas, develop business models, practice pitching, and turn creativity into real execution.',
    applySummary:
      'Two-week residential session combining venture building, mentorship, pitching, leadership, and student showcases.',
    tuition: SITE_INFO.tuition2027,
  },
] as const;

export const ARCHIVE_PROGRAMS_2026 = [
  { title: 'Human–AI Innovation', href: 'human-ai-innovation.html' },
  { title: 'Leadership, Arts & English', href: 'leadership-arts-english.html' },
  { title: 'Youth Tedtalk Show', href: 'youth-tedtalk-show.html' },
  { title: 'Olympic Champion Fencing', href: 'olympic-champion-fencing.html' },
] as const;

export const FOOTER_PROGRAMS = [
  { title: 'Human–AI Innovation', href: 'human-ai-innovation.html' },
  { title: 'Path to Wall Street', href: 'path-to-wall-street.html' },
  { title: 'SuperTeen Venture Accelerator', href: 'superteen-venture-accelerator.html' },
  { title: 'Youth Tedtalk Show', href: 'youth-tedtalk-show.html' },
  { title: 'Olympic Champion Fencing', href: 'olympic-champion-fencing.html' },
  { title: 'Leadership, Arts & English', href: 'leadership-arts-english.html' },
] as const;

export const FOOTER_EXPLORE = [
  { title: 'Why SCISS', href: 'why-sciss.html' },
  { title: 'Campus Life', href: 'campus-life.html' },
  { title: 'Gallery', href: 'gallery.html' },
  { title: 'Team', href: 'staff.html' },
  { title: 'Apply', href: 'apply.html' },
  { title: 'Contact', href: 'contact.html' },
  { title: 'Privacy Policy & Terms', href: 'privacy-policy.html' },
] as const;

export const AWARDS_2026 = [
  { title: 'Human–AI Interaction & Innovation', image: 'images/HAIprogram.jpeg' },
  { title: 'Leadership Program', image: 'images/LeadershipProgram.jpeg' },
  { title: 'Path to Wall Street', image: 'images/PathToWallStprogram.jpeg' },
  { title: 'Startup Accelerator', image: 'images/StartUpAcceleratorProgram.jpeg' },
] as const;
