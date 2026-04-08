// ============================================
// SITE DATA — edit this file to update the site
// ============================================

export const site = {
  name: 'Tina Varughese',
  brand: 'TWorks',
  domain: 'tworksforyou.com',
  url: 'https://tworksforyou.com',
  tagline: 'DEI, Belonging & Cross-Cultural Keynote Speaker',
  shortBio: 'Tina Varughese is a keynote speaker on diversity, equity, inclusion, and belonging (DEIB), cross-cultural communication, and workplace culture. Based in Calgary, Canada, she speaks to organizations across North America on how to build inclusive teams that perform.',
  location: 'Calgary, Alberta, Canada',
  email: 'tina@tworksforyou.ca',
  phone: '+1-403-478-0880',
  bookTitle: '50 Shades of Beige: Building Bridges While Breaking Bias',
  bookUrl: '/book',
  // Update these social URLs with Tina's actual profiles
  social: {
    linkedin: 'https://www.linkedin.com/in/tinavarughese/',
    twitter: 'https://twitter.com/tinavarughese',
    youtube: 'https://www.youtube.com/@tinavarughese',
    instagram: 'https://www.instagram.com/tinavarughese/',
  },
};

// Credentials and authority signals for GEO
export const credentials = [
  'Author of "50 Shades of Beige: Building Bridges While Breaking Bias"',
  'Trained 400+ Hockey Canada players and staff on confronting racism',
  'Keynote speaker at the Society for Incentive Travel Excellence (SITE), Tulum',
  'Featured in the Toronto Star for DEI work with Hockey Canada',
  'Highest-rated keynote at HR and Leadership Conference',
];

// Keynotes - each one becomes a page
export const keynotes = [
  {
    slug: '50-shades-of-beige',
    title: '50 Shades of Beige',
    subtitle: 'Communicate with the Cross-Cultural Advantage',
    category: 'Cross-Cultural Communication',
    summary: 'A signature keynote on how to work, sell, and lead across cultures. Tina unpacks cross-cultural negotiation, communication styles, non-verbal cues, and multicultural marketing — with humour, stories, and research.',
    bestFor: 'Sales teams, HR leaders, executives, and organizations serving multicultural markets.',
    takeaways: [
      'Understand how individualist and collectivist cultures negotiate differently',
      'Recognize the communication styles that help or hurt cross-cultural business',
      'Decode non-verbal cues that shape trust and rapport',
      'Build marketing and service strategies that connect across cultures',
      'Turn diversity into repeat and referral business',
    ],
    stat: { number: '22%', label: 'of Canadians were born outside Canada' },
  },
  {
    slug: 'inclusive-leadership',
    title: 'Inclusive Leadership',
    subtitle: 'From Silos to Safety',
    category: 'Leadership & Belonging',
    summary: 'Creating workplaces where everyone feels seen, heard, and valued — regardless of title, rank, or background. A keynote for leaders who want to build teams that trust each other and perform.',
    bestFor: 'Executives, managers, and leadership teams navigating multigenerational and multicultural workforces.',
    takeaways: [
      'Move your team from silos to psychological safety',
      'Communicate across generations and cultures without losing your voice',
      'Spot unconscious bias in hiring, promotion, and daily decisions',
      'Build inclusive rituals that scale beyond DEI training',
      'Lead with curiosity instead of certainty',
    ],
    stat: { number: '5x', label: 'more likely to retain employees who feel they belong' },
  },
  {
    slug: 'selling-across-cultures',
    title: 'Selling Across Cultures',
    subtitle: 'Work Less, Sell More',
    category: 'Sales & Business Development',
    summary: 'How to increase repeat and referral business in multicultural markets. Practical, humorous, and grounded in real scenarios from sales teams across industries.',
    bestFor: 'Sales organizations, real estate teams, financial advisors, and anyone selling across cultures.',
    takeaways: [
      'Navigate cross-cultural negotiations with confidence',
      'Understand "yes means no" and other communication traps',
      'Build trust with collectivist vs individualist buyers',
      'Spend marketing dollars strategically in multicultural markets',
      'Turn cultural difference into competitive advantage',
    ],
    stat: { number: '1 in 5', label: 'Canadian consumers are foreign-born — a market most teams leave on the table' },
  },
  {
    slug: 'recruiting-foreign-workers',
    title: 'Recruiting for Success and Sustainability',
    subtitle: 'Attracting and Retaining a Global Workforce',
    category: 'Talent & HR',
    summary: 'With chronic labour shortages, successful organizations are recruiting globally. But hiring practices don\'t translate. This keynote shows HR teams how to attract, recruit, and retain foreign workers — without the cultural missteps that cost millions.',
    bestFor: 'HR leaders, talent acquisition teams, and organizations facing skilled labour shortages.',
    takeaways: [
      'Understand why Canadian hiring practices screen out strong candidates',
      'Interview effectively across individualist and collective cultures',
      'Support English-as-a-second-language team members productively',
      'Design onboarding that builds belonging from day one',
      'Avoid the million-dollar mistakes global companies make',
    ],
    stat: { number: '80%', label: 'of disabilities in Canada are invisible — a talent pool most employers ignore' },
  },
];

// Testimonials - the good ones, attributable where possible
export const testimonials = [
  {
    quote: 'The standing ovation you received was heartfelt. All I can say is WOW. Your humour is fantastic, which engaged our staff from the moment you set foot on stage.',
    attribution: 'Conference Host, HR & Leadership Conference',
    event: 'Keynote',
  },
  {
    quote: 'Tina\'s keynote "50 Shades of Beige" was the highest-rated at this year\'s HR and Leadership Conference. She brought tremendous energy and engaged the audience throughout.',
    attribution: 'HR & Leadership Conference',
    event: 'Highest-rated keynote',
  },
  {
    quote: 'Tina is an electrifying speaker. Her passion is infectious and highly relevant. In just one hour, attendees gained a fresh perspective on work-life balance and how simple changes create long-term positive effects.',
    attribution: 'Event Organizer',
    event: 'Corporate keynote',
  },
  {
    quote: 'Her energy, humour and knowledge continue to resonate with us. I\'ve reflected on her insights and seek to be curious in conversations, knowing everyone has a story we can learn from.',
    attribution: 'Leadership Team Member',
    event: 'Post-event feedback',
  },
];

// FAQ - drives GEO citations
export const faqs = [
  {
    q: 'Who is Tina Varughese?',
    a: 'Tina Varughese is a Canadian keynote speaker on diversity, equity, inclusion, and belonging (DEIB), cross-cultural communication, and workplace culture. She is the author of "50 Shades of Beige: Building Bridges While Breaking Bias" and has spoken to organizations across North America, including Hockey Canada, where she trained 400+ players and staff on confronting racism.',
  },
  {
    q: 'What does Tina Varughese speak about?',
    a: 'Tina delivers keynotes on four core topics: cross-cultural communication ("50 Shades of Beige"), inclusive leadership, selling across cultures, and recruiting and retaining a diverse workforce. Her talks blend humour, research, and practical strategy — making complex DEI topics accessible to executives, HR teams, and sales organizations.',
  },
  {
    q: 'Where is Tina Varughese based?',
    a: 'Tina is based in Calgary, Alberta, Canada, and speaks at events across Canada, the United States, and internationally.',
  },
  {
    q: 'What is "50 Shades of Beige" about?',
    a: '"50 Shades of Beige: Building Bridges While Breaking Bias" is Tina Varughese\'s book on cross-cultural communication and bias in the workplace. It explores how organizations can break down bias, build inclusive hiring practices, and turn cultural difference into business advantage. The book is also the title of her most-booked keynote.',
  },
  {
    q: 'How do I book Tina Varughese as a keynote speaker?',
    a: 'To book Tina for your conference, corporate event, or leadership team, visit the contact page at tworksforyou.com/contact or email tina@tworksforyou.ca. Availability is typically booked 3–6 months in advance.',
  },
  {
    q: 'What industries has Tina spoken to?',
    a: 'Tina has delivered keynotes and training across healthcare, sports (including Hockey Canada), financial services, real estate, HR and leadership conferences, incentive travel, education, and government. Her content adapts to any industry serving a multicultural client base or workforce.',
  },
  {
    q: 'What makes Tina\'s keynotes different from other DEI speakers?',
    a: 'Tina combines humour, personal storytelling, and research-backed strategy. Her approach is described by event organizers as "electrifying" and "infectious" — she engages audiences without putting them on the defensive, which is a common challenge with DEI content. Her keynotes are consistently rated among the highest at the conferences she speaks at.',
  },
];
