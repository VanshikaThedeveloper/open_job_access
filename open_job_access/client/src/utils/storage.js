// LocalStorage utility for Open Job Access
const KEYS = {
  ADMINS: 'oja_admins',
  JOBS: 'oja_jobs',
  APPLICATIONS: 'oja_applications',
  QUERIES: 'oja_queries',
  CURRENT_ADMIN: 'oja_current_admin',
  BOOKMARKS: 'oja_bookmarks',
};

// Generic helpers
const get = (key) => {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
};
const set = (key, val) => localStorage.setItem(key, JSON.stringify(val));
const getOne = (key) => {
  try { return JSON.parse(localStorage.getItem(key)) || null; } catch { return null; }
};

// Admin Auth
export const registerAdmin = (data) => {
  const admins = get(KEYS.ADMINS);
  if (admins.find(a => a.email === data.email)) return { error: 'Email already registered' };
  const admin = { ...data, id: Date.now().toString() };
  set(KEYS.ADMINS, [...admins, admin]);
  return { success: true, admin };
};

export const loginAdmin = (email, password) => {
  const admins = get(KEYS.ADMINS);
  const admin = admins.find(a => a.email === email && a.password === password);
  if (!admin) return { error: 'Invalid credentials' };
  set(KEYS.CURRENT_ADMIN, admin);
  return { success: true, admin };
};

export const logoutAdmin = () => localStorage.removeItem(KEYS.CURRENT_ADMIN);
export const getCurrentAdmin = () => getOne(KEYS.CURRENT_ADMIN);

// Jobs
export const getJobs = () => get(KEYS.JOBS);

export const addJob = (job) => {
  const jobs = get(KEYS.JOBS);
  const newJob = {
    ...job,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    company: job.company || 'Open Job Access',
    logoData: job.logoData || '',
  };
  set(KEYS.JOBS, [...jobs, newJob]);
  return newJob;
};

export const updateJob = (id, updates) => {
  const jobs = get(KEYS.JOBS);
  const updated = jobs.map(j => j.id === id ? { ...j, ...updates } : j);
  set(KEYS.JOBS, updated);
};

export const deleteJob = (id) => {
  const jobs = get(KEYS.JOBS);
  set(KEYS.JOBS, jobs.filter(j => j.id !== id));
};

// Applications
export const getApplications = () => get(KEYS.APPLICATIONS);

export const submitApplication = (data) => {
  const apps = get(KEYS.APPLICATIONS);
  const app = {
    ...data,
    id: Date.now().toString(),
    status: 'Pending',
    submittedAt: new Date().toISOString(),
  };
  set(KEYS.APPLICATIONS, [...apps, app]);
  return app;
};

export const updateApplicationStatus = (id, status) => {
  const apps = get(KEYS.APPLICATIONS);
  set(KEYS.APPLICATIONS, apps.map(a => a.id === id ? { ...a, status } : a));
};

// ── Resume Download ────────────────────────────────────────────
/**
 * Triggers a browser download of the stored base64 resume.
 * @param {Object} application - the application object from storage
 */
export const downloadResume = (application) => {
  const { resumeData, resumeName, name } = application;
  if (!resumeData) {
    throw new Error('No resume stored for this application.');
  }
  const link = document.createElement('a');
  link.href = resumeData;                             // base64 data URL
  link.download = resumeName || `${name}_resume.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Queries
export const getQueries = () => get(KEYS.QUERIES);

export const submitQuery = (data) => {
  const queries = get(KEYS.QUERIES);
  const query = {
    ...data,
    id: Date.now().toString(),
    resolved: false,
    submittedAt: new Date().toISOString(),
  };
  set(KEYS.QUERIES, [...queries, query]);
  return query;
};

export const resolveQuery = (id) => {
  const queries = get(KEYS.QUERIES);
  set(KEYS.QUERIES, queries.map(q => q.id === id ? { ...q, resolved: true } : q));
};

// Bookmarks
export const getBookmarks = () => get(KEYS.BOOKMARKS);
export const toggleBookmark = (jobId) => {
  const bm = get(KEYS.BOOKMARKS);
  if (bm.includes(jobId)) {
    set(KEYS.BOOKMARKS, bm.filter(id => id !== jobId));
    return false;
  } else {
    set(KEYS.BOOKMARKS, [...bm, jobId]);
    return true;
  }
};

// Seed demo data
export const seedDemoData = () => {
  if (get(KEYS.JOBS).length > 0) return;
  const jobs = [
    { title: 'Senior Frontend Developer', company: 'TechCorp Solutions', location: 'Mumbai, MH', salary: '₹15–22 LPA', description: 'We are looking for an experienced React developer to lead our frontend team. You will architect scalable UI components, mentor junior devs, and collaborate with designers.', experience: '4+ years', skills: ['React', 'TypeScript', 'Tailwind CSS'], type: 'Full-time' },
    { title: 'Backend Engineer – Node.js', company: 'CloudBase Inc.', location: 'Bangalore, KA', salary: '₹12–18 LPA', description: 'Build robust APIs and microservices using Node.js and Express. Experience with MongoDB and AWS is a plus.', experience: '3+ years', skills: ['Node.js', 'MongoDB', 'AWS'], type: 'Full-time' },
    { title: 'UI/UX Designer', company: 'PixelMind Agency', location: 'Remote', salary: '₹8–14 LPA', description: 'Create stunning user experiences for web and mobile apps. Strong portfolio in Figma/Adobe XD required.', experience: '2+ years', skills: ['Figma', 'Adobe XD', 'Prototyping'], type: 'Contract' },
    { title: 'DevOps Engineer', company: 'InfraScale', location: 'Hyderabad, TS', salary: '₹18–28 LPA', description: 'Manage CI/CD pipelines, Kubernetes clusters on AWS/GCP. Experience with Terraform and Docker required.', experience: '5+ years', skills: ['Kubernetes', 'Docker', 'Terraform'], type: 'Full-time' },
    { title: 'Full Stack Developer', company: 'StartupHub', location: 'Pune, MH', salary: '₹10–16 LPA', description: 'Join our fast-growing startup to build end-to-end features across React frontend and Python/Node backend.', experience: '2+ years', skills: ['React', 'Python', 'PostgreSQL'], type: 'Full-time' },
    { title: 'Data Analyst', company: 'InsightMetrics', location: 'Chennai, TN', salary: '₹7–12 LPA', description: 'Analyze business data, build dashboards and drive data-backed decisions using Python, SQL, and Power BI.', experience: '1–3 years', skills: ['Python', 'SQL', 'Power BI'], type: 'Full-time' },
  ];
  jobs.forEach(j => addJob(j));
};
