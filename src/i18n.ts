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
    'Allen Hao: software developer in Melbourne with a Master of IT focused on AI from the University of Melbourne.',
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
  // One entry per line.
  heroTitle: ['Hard problem?', 'Steady delivery?', 'Talk to me.'],
  heroText:
    'I focused on AI in my Master of IT at the University of Melbourne, and now use it to do real engineering work. At Inform Ag, I build mobile apps and back-end systems for farms, including a scanning app that keeps working without a signal.',
  belief: ['I believe there is no job today that a person and AI can’t get done together.'],
  beliefText: 'AI brings speed and reach. I bring the judgement, the checking and the responsibility for the result.',
  contact: 'Email me',
  strengths: [
    {
      title: 'Solving hard problems',
      text: 'I break a messy problem down until every part can be tested. For offline sync, that meant working through more than 40 combinations of state and action, one by one.',
      link: 'How I built offline sync',
      path: 'Inform_Ag_Offline_Sync/',
    },
    {
      title: 'Delivering steadily',
      text: 'Verify before switching over, release to testers before everyone, and know the way back before going live.',
      link: 'How I handle releases',
      path: 'Inform_Ag_Releases/',
    },
    {
      title: 'Building AI workflows',
      text: 'I can turn repetitive work into an automated workflow: clear steps, the right tools and data, automatic checks, and a person to approve what matters.',
      link: 'How I work with AI agents',
      path: 'Inform_Ag_AI_Workflow/',
    },
    {
      title: 'Understanding the models',
      text: 'My Master of IT at the University of Melbourne focused on AI. I know the foundations of machine learning and deep learning, and have trained models myself. My kidney tumour segmentation model ranked 23rd on the KiTS2019 leaderboard.',
      link: 'Read about the model',
      path: 'Medical_Image_Segmentation_conference_paper_publishment/',
    },
    {
      title: 'Thinking like the user',
      text: 'Before writing code, I ask who will use it, where, and what happens when something goes wrong. If a job takes several screens, I look for a way to make it one flow.',
      link: 'See it in batch scanning',
      path: 'Inform_Ag_Batch_Scanning/',
    },
  ],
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
      note: 'Graduated with Distinction. Dean’s Honours List 2023 (top 5% of coursework master’s students).',
      proof: 'View the Dean’s letter',
    },
    { school: 'Monash University', degree: 'Bachelor of IT, Software Development', note: '', proof: '' },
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
  siteDescription: 'Allen Hao，墨尔本的软件开发者，墨尔本大学信息技术硕士，专注人工智能方向。',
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
  heroTitle: ['攻坚克难，请找我。', '稳定交付，请找我。'],
  heroText:
    '我是墨尔本大学信息技术硕士，专注人工智能方向，也用 AI 做工程化的事情。现在我在 Inform Ag 为农场开发手机 App 和后台系统，包括没有信号也能用的扫码应用。',
  belief: ['我相信，目前没有', '“人 + AI”办不到的工作。'],
  beliefText: 'AI 带来速度和广度，我负责判断、验证，并对结果负责。',
  contact: '给我发邮件',
  strengths: [
    {
      title: '攻坚克难',
      text: '再乱的问题，也能拆到每一块都可以验证。做离线同步时，我把 40 多种状态和操作的组合逐个理清楚。',
      link: '看我怎么做离线同步',
      path: 'Inform_Ag_Offline_Sync/',
    },
    {
      title: '稳定交付',
      text: '先验证再切换，先内测再全量。上线之前，先想好怎么退回来。',
      link: '看我怎么做发布',
      path: 'Inform_Ag_Releases/',
    },
    {
      title: '搭建 AI 自动化工作流',
      text: '我可以把重复的工作变成自动化流程：拆清步骤，接上工具和数据，加上自动检查，重要的地方由人确认。',
      link: '看我怎么用 AI Agent',
      path: 'Inform_Ag_AI_Workflow/',
    },
    {
      title: '懂模型的原理',
      text: '我在墨尔本大学读硕士时专注人工智能方向，理解机器学习和深度学习的基础，也亲手训练过模型。我做的肾脏肿瘤分割模型，在 KiTS2019 排行榜上排第 23 名。',
      link: '看这个模型',
      path: 'Medical_Image_Segmentation_conference_paper_publishment/',
    },
    {
      title: '从用户出发',
      text: '写代码之前，我会先问：谁在用，在哪里用，出错了怎么办。一件事要跳好几个页面，我就想办法把它连成一个流程。',
      link: '看批量扫码的例子',
      path: 'Inform_Ag_Batch_Scanning/',
    },
  ],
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
    {
      school: '墨尔本大学',
      degree: '信息技术硕士，人工智能方向',
      note: '以优异成绩（with Distinction）毕业，入选 2023 年院长荣誉名单，成绩在授课型硕士中排前 5%。',
      proof: '查看院长来信',
    },
    { school: '莫纳什大学', degree: '信息技术学士，软件开发专业', note: '', proof: '' },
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
