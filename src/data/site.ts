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
    title: 'Path to Wall Street Investment',
    description:
      'Learn market thinking, stock analysis, investment strategy, portfolio simulation, and financial decision-making.',
    tuition: SITE_INFO.tuition2027,
  },
  {
    slug: 'leadership-arts-english.html',
    cardClass: 'arts',
    tag: 'Leadership · Arts · English',
    datesShort: 'Jul 11 – Jul 24, 2027',
    datesFull: 'July 11 – July 24, 2027',
    session: 'Session 1',
    grades: 'Grades 4–12+',
    title: 'Elite Leadership, Art and English',
    description:
      'Strengthen English communication, creativity, leadership confidence, cultural learning, and global expression.',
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
    title: 'SuperTeen VentureX',
    description:
      'Build startup ideas, develop business models, practice pitching, and turn creativity into real execution.',
    tuition: SITE_INFO.tuition2027,
  },
] as const;

export const ARCHIVE_PROGRAMS_2026 = [
  { title: 'Human–AI Innovation', href: 'human-ai-innovation.html' },
  { title: 'Youth Tedtalk Show', href: 'youth-tedtalk-show.html' },
  { title: 'Olympic Champion Fencing', href: 'olympic-champion-fencing.html' },
] as const;

export const FOOTER_PROGRAMS = [
  { title: 'Human–AI Innovation', href: 'human-ai-innovation.html' },
  { title: 'Path to Wall Street Investment', href: 'path-to-wall-street.html' },
  { title: 'SuperTeen VentureX', href: 'superteen-venture-accelerator.html' },
  { title: 'Youth Tedtalk Show', href: 'youth-tedtalk-show.html' },
  { title: 'Olympic Champion Fencing', href: 'olympic-champion-fencing.html' },
  { title: 'Elite Leadership, Art and English', href: 'leadership-arts-english.html' },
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

export interface AwardItem {
  label: string;
  team?: string;
  winners: string[];
}

export interface AwardSection {
  heading: string;
  items: AwardItem[];
}

export interface AwardProgram {
  title: string;
  subtitle: string;
  image: string;
  sections: AwardSection[];
}

export const AWARDS_2026: AwardProgram[] = [
  {
    title: 'Human–AI Interaction & Innovation',
    subtitle: 'SCISS HAI Program Awards · Summer 2026',
    image: 'images/HAIprogram.jpeg',
    sections: [
      {
        heading: 'Individual Project Awards',
        items: [
          { label: 'Top 1', winners: ['Alex Hu'] },
          { label: 'Top 2', winners: ['May Gao'] },
          { label: 'Top 3', winners: ['Kyle Chen'] },
          { label: 'Top 5', winners: ['Mike Tang', 'Nick Ye'] },
          { label: 'Top 10', winners: ['Kiki Xu', 'Zhengtong Li', 'John Shi', 'Nicole Hu', 'Youle Yan'] },
        ],
      },
      {
        heading: 'Team Awards',
        items: [
          { label: '1st Place Team', winners: ['Alex Hu', 'Mike Tang'] },
          { label: '2nd Place Team', winners: ['Kyle Chen', 'Kiki Xu', 'Nicole Hu'] },
          { label: '3rd Place Team', winners: ['Nick Ye', 'Angelo Zhang', 'Youle Yan', 'Zeyang Tao'] },
        ],
      },
      {
        heading: 'Middle & Elementary Divisions',
        items: [
          { label: 'Middle School · 1st Place', winners: ['Angelo Zhang'] },
          { label: 'Middle School · 2nd Place', winners: ['Ricarda Frye'] },
          { label: 'Middle School · 3rd Place', winners: ['Kelly Li'] },
          { label: 'Top Elementary', winners: ['Katie Ye'] },
        ],
      },
      {
        heading: 'Special Recognition Awards',
        items: [
          { label: 'Creative Spark', winners: ['Mike Tang'] },
          { label: 'Comeback Kid', winners: ['Youle Yan'] },
          { label: 'Most Competitive', winners: ['John Shi'] },
          { label: 'Hustle Champion', winners: ['Zhengtong Li'] },
          { label: 'Inquisitive Mind', winners: ['Frank Chen'] },
          { label: 'Achievement', winners: ['Yolanda Wang'] },
          { label: 'Outstanding Effort', winners: ['Zeyang Tao'] },
          { label: 'Youth Leadership', winners: ['Zoe Zhang'] },
          { label: 'Youth Leadership', winners: ['Alex Hu', 'May Gao'] },
          { label: 'Most Influential', winners: ['King Wang'] },
          { label: 'Guardian Angel', winners: ['Selina Yue'] },
        ],
      },
    ],
  },
  {
    title: 'Leadership Program',
    subtitle: 'Mini TedTalk Leadership Awards · Summer 2026',
    image: 'images/LeadershipProgram.jpeg',
    sections: [
      {
        heading: 'Top Placements',
        items: [
          { label: 'First Place', winners: ['Anaya Senior'] },
          { label: 'Second Place', winners: ['Katie Ye'] },
          { label: 'Third Place', winners: ['Adam Zhang'] },
        ],
      },
      {
        heading: 'Special Awards',
        items: [
          { label: 'Youth Leadership Award', winners: ['Zhihao Zhou'] },
          { label: 'Rising Star Award', winners: ['Yilin Zhang'] },
          { label: 'Most Creative Award', winners: ['Kelly Li'] },
          { label: 'Exceptional Independent Research Award', winners: ['Sydney Lin'] },
        ],
      },
    ],
  },
  {
    title: 'Path to Wall Street',
    subtitle: 'Path to Wall St Investment Competition · Summer 2026',
    image: 'images/PathToWallStprogram.jpeg',
    sections: [
      {
        heading: 'Top Placements',
        items: [
          { label: '1st Place', team: "Daniel's slave", winners: ['Daniel Liu', 'Kyle Chen', "Leonardo D'Alessio"] },
          { label: '2nd Place', team: 'BTS', winners: ['Tyler Chen', 'Manfred Yan', 'Jerry Qin'] },
          { label: '3rd Place', team: 'Carmayoxi', winners: ['Carmen Liu', 'May Gao', 'Yolanda Wang', 'Lingxi Zhou'] },
        ],
      },
      {
        heading: 'Team & Research Awards',
        items: [
          { label: 'Dream Team: Best Investors', winners: ['Kyle Yau', 'Stanley Ma', 'Xavior Chen'] },
          { label: 'Most Creative Team', team: 'FCL', winners: ['Fay Lin', 'Xizhuo (Cecily) Zhao', 'Hanyi (Lucy) Zhang'] },
          { label: 'Rising Stars Team', team: 'Venatones', winners: ['Sunny Luo', 'Frank Chen', 'Hannah Pan'] },
          { label: 'Youth Leadership Team', team: 'Horses', winners: ['Alex Hu', 'Mike Tang', 'Charlotte Wu'] },
          { label: 'Exceptional Independent Research Award', winners: ['Sydney Lin'] },
        ],
      },
    ],
  },
  {
    title: 'Startup Accelerator',
    subtitle: 'SuperTeen Venture X · Start Up Accelerator Program',
    image: 'images/StartUpAcceleratorProgram.jpeg',
    sections: [
      {
        heading: 'Top Placements',
        items: [
          { label: '1st Place', team: 'Sentinel AI', winners: ['Nicholas Ye', 'Adrianna Harmon', 'Ziqi Rong'] },
          { label: '2nd Place', team: 'CycleSpark', winners: ['Yihe Liu', 'Lingxi Zhou', 'Xinyue Zhang'] },
          { label: '3rd Place', team: 'Fera', winners: ['Yilin Zhang', 'Yingqian Luo', 'Bowen Hou'] },
        ],
      },
      {
        heading: 'Category & Special Awards',
        items: [
          { label: 'Middle School Champion', team: 'Findr', winners: ['Jojo Ye', 'Katie Ye', 'Adam Zhang'] },
          { label: 'Best Research Award', team: 'OmniKit', winners: ['Frank Chen', 'Hannah Pan', 'Alex Hu'] },
          { label: 'Most Social Impact Award', winners: ['May Gao', 'Zelie Boudaliez', 'Leonardo Harmon'] },
          { label: 'Best Presentation Award', team: 'EcoData', winners: ['Alan Wang', 'Ruolang Yuan', 'Terrance Yau', 'Yeefun Chen'] },
          { label: 'Best Team Work', team: 'Feel You Next Watch', winners: ['Manfred Yan', 'Qianlin Wang', "Leonardo D'Alessio"] },
          { label: 'Most Creative Innovation Award', team: 'VistaShield', winners: ['Yingao Tang', 'Zixing Wu', 'Zhihao Zhou'] },
          { label: 'Youth Leadership Award', winners: ['Alan Wang', 'Jojo Ye', 'Adrianna Harmon', 'Zelie Boudaliez'] },
          { label: 'Influencer of the Year Award', winners: ['Tony Yu'] },
          { label: 'Influencer of the Summer', winners: ['Katie Ye'] },
          { label: 'Counselor of the Year', winners: ['Sunny Luo', 'Jonathan Dai', 'Vincent Hill', 'Nicholas Ye', 'Selina Yue', 'King Wang', 'Rosie Liu', 'Alan Wang'] },
        ],
      },
    ],
  },
];
