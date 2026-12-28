export const LANGS = ['en', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

export const CATEGORIES = ['case', 'work', 'research', 'paper', 'competition', 'program'] as const;
export type Category = (typeof CATEGORIES)[number];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path to a file in public/. */
export const asset = (path: string) => `${base}/${encodeURI(path)}`;
/** Path to a page, e.g. href('zh', 'about/') -> /allenBlog/zh/about/ */
export const href = (lang: Lang, path = '') => `${base}/${lang === 'en' ? '' : `${lang}/`}${path}`;

/** getStaticPaths for pages that exist once per language. */
export const langPaths = () =>
  LANGS.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));

export const formatDate = (date: Date) => date.toISOString().slice(0, 10);

const en = {
  htmlLang: 'en',
  siteTitle: "Allen's blog",
  siteDescription:
    'Allen Hao: software developer with a background in AI, and University of Melbourne graduate.',
  skip: 'Skip to content',
  posts: 'Posts',
  tags: 'Tags',
  about: 'About',
  directory: 'Directory',
  search: 'Search',
  close: 'Close',
  switchLang: '中文',
  switchLangLabel: '切换到中文',
  heroKicker: 'Inform Ag, Melbourne',
  heroTitle: 'Software developer with a background in AI.',
  heroText:
    'I build mobile apps and back-end systems for farms, including a scanning app that keeps working without a signal. Before that, I studied AI in my Master of IT at the University of Melbourne.',
  viewCv: 'View CV',
  readPosts: 'Browse posts',
  batchCaption: 'Illustration: one photo reads a whole batch of labels. ',
  batchLink: 'Read the case study',
  batchCount: '{n} codes read',
  ctCaption: 'Illustration: segmenting the kidneys and a tumour on a CT slice.',
  kidney: 'kidney',
  tumour: 'tumour',
  cases: 'Case studies from Inform Ag',
  casesIntro: 'The problems, the decisions I made and how they turned out.',
  caseRole: 'What I did',
  caseStack: 'Built with',
  caseOutcome: 'Outcome',
  selected: 'University projects',
  experience: 'Experience',
  education: 'Education',
  degrees: [
    {
      school: 'The University of Melbourne',
      degree: 'Master of IT, focusing on AI',
      note: "Graduated with distinction. Dean's List 2023.",
    },
    { school: 'Monash University', degree: 'Bachelor of IT, Software Development', note: '' },
  ],
  recent: 'Recent posts',
  allPosts: 'All posts',
  all: 'All',
  archiveIntro: 'Case studies, internships, research and competitions, newest first.',
  tagsIntro: 'Every topic, and the posts filed under it.',
  onThisPage: 'On this page',
  previous: 'Older',
  next: 'Newer',
  openPdf: 'Open PDF',
  cv: 'My CV',
  searchPlaceholder: 'Search titles, tags and full text',
  searchHint: 'Type to search all posts.',
  searchLoading: 'Loading the search index…',
  searchError: 'The search index could not be loaded. Check your connection, then reopen search.',
  searchNone: 'No posts match your search.',
  views: 'Views',
  visitors: 'Visitors',
  categories: {
    case: 'Case studies',
    work: 'Work',
    research: 'Research',
    paper: 'Papers',
    competition: 'Competitions',
    program: 'Programs',
  } satisfies Record<Category, string>,
};

const zh: typeof en = {
  htmlLang: 'zh-CN',
  siteTitle: 'Allen 的博客',
  siteDescription: 'Allen Hao，软件开发者，有人工智能背景，毕业于墨尔本大学。',
  skip: '跳到正文',
  posts: '文章',
  tags: '标签',
  about: '关于',
  directory: '目录',
  search: '搜索',
  close: '关闭',
  switchLang: 'English',
  switchLangLabel: 'Switch to English',
  heroKicker: 'Inform Ag，墨尔本',
  heroTitle: '做软件开发，也懂人工智能。',
  heroText:
    '我为农场开发手机 App 和后台系统，包括没有信号也能用的扫码应用。在此之前，我在墨尔本大学读信息技术硕士，专注人工智能方向。',
  viewCv: '查看简历',
  readPosts: '浏览文章',
  batchCaption: '示意图：拍一张照片，读出整批标签。',
  batchLink: '看这个案例',
  batchCount: '已识别 {n}',
  ctCaption: '示意图：在 CT 切片上分割肾脏和肿瘤。',
  kidney: '肾脏',
  tumour: '肿瘤',
  cases: 'Inform Ag 工程案例',
  casesIntro: '遇到了什么问题，我怎么判断，结果怎么样。',
  caseRole: '我负责的',
  caseStack: '技术',
  caseOutcome: '结果',
  selected: '在校项目',
  experience: '工作经历',
  education: '教育背景',
  degrees: [
    { school: '墨尔本大学', degree: '信息技术硕士，人工智能方向', note: '以优异成绩毕业，入选 2023 年院长嘉许名单。' },
    { school: '莫纳什大学', degree: '信息技术学士，软件开发专业', note: '' },
  ],
  recent: '最近文章',
  allPosts: '全部文章',
  all: '全部',
  archiveIntro: '工程案例、实习、科研和竞赛，按时间倒序排列。',
  tagsIntro: '所有主题，以及对应的文章。',
  onThisPage: '本页目录',
  previous: '较早一篇',
  next: '较新一篇',
  openPdf: '打开 PDF',
  cv: '我的简历',
  searchPlaceholder: '搜索标题、标签和全文',
  searchHint: '输入关键词，搜索所有文章。',
  searchLoading: '正在加载搜索索引…',
  searchError: '搜索索引加载失败。请检查网络后重新打开搜索。',
  searchNone: '没有匹配的文章。',
  views: '浏览',
  visitors: '访客',
  categories: { case: '工程案例', work: '工作', research: '科研', paper: '论文', competition: '竞赛', program: '项目' },
};

export const ui = { en, zh };

const tagsZh: Record<string, string> = {
  'Data Analysis': '数据分析',
  Consulting: '咨询',
  Leadership: '领导力',
  LLM: '大语言模型',
  Healthcare: '医疗',
  'Computer Vision': '计算机视觉',
  'Machine Learning': '机器学习',
  'Web Development': 'Web 开发',
  Hackathon: '黑客松',
  Paper: '论文',
  Teaching: '教学',
  'Soft Skills': '软技能',
  UX: '用户体验',
  'AI Agents': 'AI 智能体',
  'Offline-first': '离线优先',
  IoT: '物联网',
  Testing: '测试',
};
/** Tags are written in English in every post; this is only the visible label. */
export const tagLabel = (lang: Lang, tag: string) => (lang === 'zh' ? (tagsZh[tag] ?? tag) : tag);
export const tagId = (tag: string) => tag.toLowerCase().replace(/\s+/g, '-');
