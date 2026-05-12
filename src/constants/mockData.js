// Static mock data matching the BerriBot dashboard design

export const STATS = [
  {
    label: 'Active Candidates',
    value: '25',
    suffix: 'of 166',
    icon: 'active',
    iconBg: '#e8f5f3',
    iconColor: '#1a9e8f',
    trend: '+5 this week',
    trendUp: true,
  },
  {
    label: 'At-Risk Candidates',
    value: '3',
    icon: 'risk',
    iconBg: '#fde8e8',
    iconColor: '#ef4444',
    trend: null,
  },
  {
    label: 'Courses Deployed',
    value: '5',
    icon: 'courses',
    iconBg: '#e8f5f3',
    iconColor: '#1a9e8f',
    trend: null,
  },
  {
    label: 'Avg. Completion Rate',
    value: '34%',
    icon: 'completion',
    iconBg: '#e8f5f3',
    iconColor: '#1a9e8f',
    trend: '-2.4% vs last week',
    trendUp: false,
  },
];

export const SKILL_GAP_DATA = [
  { skill: 'Python', percentage: 78 },
  { skill: 'SQL & Database', percentage: 35 },
  { skill: 'ML Concepts', percentage: 65 },
  { skill: 'Cloud (AWS/GCP)', percentage: 85 },
  { skill: 'Data Visualization', percentage: 45 },
];

export const PERFORMANCE_DATA = [
  { name: 'Priya Raj', course: 'SQL Bootcamp', score: 98, avatar: 'PS', avatarBg: '#e8f5f3', avatarColor: '#1a9e8f' },
  { name: 'Rahul Das', course: 'Python', score: 94, avatar: 'RD', avatarBg: '#e8eaf6', avatarColor: '#5c6bc0' },
  { name: 'Arjun Mehta', course: 'AI/ML', score: 94, avatar: 'AM', avatarBg: '#fce4ec', avatarColor: '#c2185b' },
  { name: 'Meena Pillai', course: 'AWS', score: 93, avatar: 'MP', avatarBg: '#ede7f6', avatarColor: '#7b1fa2' },
  { name: 'Mike Bea', course: 'Cloud AWS', score: 91, avatar: 'SV', avatarBg: '#fce4ec', avatarColor: '#e91e63' },
  { name: 'Daniel Raj', course: 'Javascript', score: 90, avatar: 'DR', avatarBg: '#fff8e1', avatarColor: '#f9a825' },
  { name: 'Sharath K', course: 'Cloud AWS', score: 90, avatar: 'SP', avatarBg: '#e8f5e9', avatarColor: '#388e3c' },
];

// Engagement trend — bell curve peaking at Sat
export const ENGAGEMENT_TREND = [
  { day: 'Mon', value: 25 },
  { day: 'Tue', value: 28 },
  { day: 'Wed', value: 26 },
  { day: 'Thu', value: 42 },
  { day: 'Fri', value: 60 },
  { day: 'Sat', value: 65 },
  { day: 'Sun', value: 22 },
];

// Heatmap: rows = time slots, cols = Mon-Sun
// Values 0-4: 0 = no progress (gray), 1-4 = teal shades
export const HEATMAP_TIME_SLOTS = ['9am', '12pm', '3pm', '6pm', '9pm'];
export const HEATMAP_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const HEATMAP_WEEKS = 8;

// Each row = one time slot, 7 values (Mon-Sun). Sun (index 6) = 0 (gray/no progress)
export const HEATMAP_DATA = [
  // 9am
  [3, 4, 3, 2, 3, 2, 0],
  // 12pm
  [4, 3, 4, 3, 4, 2, 0],
  // 3pm
  [2, 3, 2, 1, 4, 3, 0],
  // 6pm
  [1, 2, 4, 2, 1, 3, 0],
  // 9pm
  [2, 3, 3, 4, 2, 3, 0],
];

export const COMPLETION_FUNNEL = [
  { stage: 'Assigned', count: 284, color: '#e8f7f5' },
  { stage: 'Started', count: 233, color: '#b2e8e2' },
  { stage: 'In Progress', count: 173, color: '#4fd1c5' },
  { stage: 'Completed', count: 120, color: '#1a9e8f' },
];

export const MODULE_DROPOFF = [
  { module: 'Intro to Python', label: 'M1', dropoff: 94, color: 'text-[#1a9e8f]' },
  { module: 'Intro to Python', label: 'M1', dropoff: 84, color: 'text-[#1a9e8f]' },
  { module: 'Intro to Python', label: 'M1', dropoff: 31, color: 'text-red-500' },
  { module: 'Intro to Python', label: 'M1', dropoff: 94, color: 'text-[#1a9e8f]' },
  { module: 'Intro to Python', label: 'M1', dropoff: 45, color: 'text-orange-500' },
  { module: 'Intro to Python', label: 'M1', dropoff: 28, color: 'text-red-500' },
];

export const SKILL_DISTRIBUTION = [
  { name: 'Beginner', value: 18, color: '#0ea5e9' },
  { name: 'Intermediate', value: 38, color: '#f59e0b' },
  { name: 'Advance', value: 44, color: '#22c55e' },
];

// Candidate detail page data
export const CANDIDATE = {
  name: 'Anya Sharma',
  email: 'anyasharma@gmail.com',
  enrolled: 'March 2, 2026',
  sessions: '5/6',
  verifications: 2,
  alias: '4/25 Alias',
  progress: 75,
  status: 'In Progress',
  avatar: 'AS',
};

export const JOURNEY_STEPS = [
  { id: 1, label: 'Calibration\nMock Test', status: 'completed', sub: 'Completed',  connector: 'solid-green' },
  { id: 2, label: 'Module 1\nLearning',     status: 'completed', sub: 'Completed',  connector: 'solid-green' },
  { id: 3, label: 'Module 1\nMock Test',    status: 'fail',      sub: '62% Score',  connector: 'dashed-red'  },
  { id: 4, label: 'Module 2\nLearning',     status: 'inprogress',sub: 'In Progress',connector: 'dashed-gray' },
  { id: 5, label: 'Module 2\nMock Test',    status: 'locked',    sub: 'Locked',     connector: 'dashed-gray' },
  { id: 6, label: 'Main Mock\nTest',        status: 'locked',    sub: 'Locked',     connector: null          },
];

export const CALIBRATION_DATA = {
  title: 'Calibration Mock Test',
  score: 78,
  label: 'Overall Score',
  skillGaps: [
    { skill: 'Python', pct: 45 },
    { skill: 'SQL & Database', pct: 45 },
    { skill: 'ML Concepts', pct: 45 },
  ],
};

export const MODULE1_LEARN = {
  title: 'Module 1 - Learning',
  sessions: '3 Sessions • 4h 43m',
  skillsCovered: [
    { skill: 'Python', pct: 85 },
    { skill: 'AI ML', pct: 85 },
    { skill: 'Data Pipeline by Python', pct: 85 },
    { skill: 'Machine Learning', pct: 85 },
  ],
};

export const MODULE1_MOCK = {
  title: 'Module 1 - Mock Test',
  belowThreshold: true,
  skillGaps: [
    { skill: 'Python', pct: 45 },
    { skill: 'SQL & Database', pct: 45 },
    { skill: 'ML Concepts', pct: 45 },
  ],
};

export const MODULE2_LEARN = {
  title: 'Module 2 - Learning',
  sessions: '1/4 Sessions • 25%',
  skillsCovered: [
    { skill: 'Python', pct: 85 },
    { skill: 'AI ML', pct: 85 },
    { skill: 'Data Pipeline by Python', pct: 85 },
    { skill: 'Machine Learning', pct: 85 },
  ],
};
