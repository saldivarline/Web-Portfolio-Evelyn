/**
 * ============================================================================
 * PORTFOLIO DATA & CONFIGURATION
 * ============================================================================
 * Edit this single file to update Evelyn's portfolio content, toggle optional
 * personal details, swap the profile photo, customize skills, or update
 * social links and project screenshots.
 */

export interface PrivacyConfig {
  /** Set to false to hide the mobile phone number across the site */
  showPhone: boolean;
  /** Set to false to hide religion in the Personal Info window */
  showReligion: boolean;
  /** Set to false to hide civil status in the Personal Info window */
  showCivilStatus: boolean;
}

export interface EducationItem {
  id: string;
  level: 'Tertiary' | 'Secondary' | 'Primary';
  program?: string;
  school: string;
  location: string;
  period: string;
  statusBadge: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  /** [EDITABLE] Replace images in /public/images/ with real screenshots */
  image: string;
  imageAlt: string;
  liveUrl?: string;
  comingSoon?: boolean;
  windowFile: string;
}

export interface SeminarItem {
  id: string;
  title: string;
  date: string;
  venue: string;
  category: 'Competition' | 'Security' | 'Open Source' | 'IT & Career' | 'Leadership' | 'Productivity';
  mode: 'In-Person' | 'via Zoom';
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    level: string;
  }[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  /** [EDITABLE] Replace placeholder URLs with your real profiles */
  isPlaceholder: boolean;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  bpm: string;
  freqHz: number;
}

/**
 * ----------------------------------------------------------------------------
 * 1. PRIVACY TOGGLES (Easily hide sensitive personal details)
 * ----------------------------------------------------------------------------
 */
export const privacyConfig: PrivacyConfig = {
  showPhone: true,
  showReligion: true,
  showCivilStatus: true,
};

/**
 * ----------------------------------------------------------------------------
 * 2. OWNER & PERSONAL INFORMATION
 * ----------------------------------------------------------------------------
 */
export const portfolioData = {
  owner: {
    name: 'Evelyn N. Saldivar',
    shortName: 'Evelyn',
    role: 'BS Information Technology Student',
    tagline:
      'Building thoughtful web and cross-platform solutions from Bukidnon — blending curiosity, clean code, and human-centered design.',
    greetingBubble: 'Have a nice day! ★',
    statusText: 'Open to internships & collabs',
    address: 'Zone 4, Kiabo, Malitbog, Bukidnon',
    phone: '09706933836',
    institutionalEmail: '20231914@nbsc.edu.ph',
    personalEmail: 'evelinesaldivar@gmail.com',
    /**
     * [EDITABLE] Profile Photo
     * Extracted from VET.docx into `public/images/evelyn-profile.jpg`.
     */
    profilePhoto: '/images/evelyn-profile.jpg',
    profilePhotoAlt: 'Portrait photo of Evelyn N. Saldivar',
    personalInfo: {
      age: '21',
      birthDate: 'August 27, 2005',
      birthPlace: 'Poblacion, Malitbog, Bukidnon',
      nationality: 'Filipino',
      religion: 'Pentecostal',
      civilStatus: 'Single',
    },
  },

  /**
   * --------------------------------------------------------------------------
   * 3. ABOUT BIO
   * --------------------------------------------------------------------------
   */
  about: {
    headline: 'Hello, World! I am Evelyn.',
    paragraphs: [
      'I am a 21-year-old Bachelor of Science in Information Technology student at Northern Bukidnon State College, born in Poblacion and raised in Zone 4, Kiabo, Malitbog, Bukidnon.',
      'My journey in tech is driven by solving everyday community problems through software — from agricultural monitoring dashboards like GreenGrow to inclusive learning tools like EarlyLearn Hub for early childhood education in Manolo Fortich.',
      'Outside coursework, I actively join campus tech competitions, open-source community events like Software Freedom Day, and webinars on cybersecurity, AI engineering, leadership, and productivity.',
    ],
    highlights: [
      { label: 'Focus', value: 'Web & Cross-Platform Dev' },
      { label: 'Campus', value: 'NBSC • BSIT (2023–Present)' },
      { label: 'Location', value: 'Malitbog, Bukidnon, PH' },
    ],
  },

  /**
   * --------------------------------------------------------------------------
   * 4. EDUCATION TIMELINE
   * --------------------------------------------------------------------------
   */
  education: [
    {
      id: 'edu-tertiary',
      level: 'Tertiary',
      program: 'Bachelor of Science in Information Technology',
      school: 'Northern Bukidnon State College',
      location: 'Manolo Fortich, Bukidnon',
      period: '2023–Present',
      statusBadge: 'Current',
    },
    {
      id: 'edu-secondary',
      level: 'Secondary',
      school: 'San Luis National High School',
      location: 'San Luis, Malitbog, Bukidnon',
      period: '2017–2023',
      statusBadge: 'Completed',
    },
    {
      id: 'edu-primary',
      level: 'Primary',
      school: 'Kiabo Elementary School',
      location: 'Kiabo, Malitbog, Bukidnon',
      period: '2011–2017',
      statusBadge: 'Completed',
    },
  ] as EducationItem[],

  /**
   * --------------------------------------------------------------------------
   * 5. PROJECTS
   * [EDITABLE] Add extra project screenshots inside `public/images/` and
   * update each project's `image` path below.
   * --------------------------------------------------------------------------
   */
  projects: [
    {
      id: 'proj-greengrow',
      title: 'GreenGrow: Tomato Monitoring System',
      subtitle: 'Smart Agriculture & Crop Telemetry Web App',
      description:
        'A monitoring dashboard designed to track tomato plant health, environmental readings, and growth conditions to support smarter, data-informed cultivation.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Web Dashboard', 'GitHub Pages'],
      image: '/images/greengrow-preview.png',
      imageAlt: 'Screenshot of GreenGrow: Tomato Monitoring System interface',
      liveUrl: 'https://bearbrand-sy.github.io/TOMATO_MONITORING_SYSTEM/',
      comingSoon: false,
      windowFile: 'greengrow.exe',
    },
    {
      id: 'proj-earlylearn',
      title: 'EarlyLearn Hub',
      subtitle: 'Cross-Platform LMS for Early Childhood Education',
      description:
        'A Cross-Platform Learning Management System for Early Childhood Education in Manolo Fortich, Bukidnon — built to make early learning resources accessible and engaging.',
      techStack: ['Cross-Platform', 'LMS', 'Education Tech', 'Vercel'],
      image: '/images/earlylearn-preview.png',
      imageAlt: 'Screenshot of EarlyLearn Hub learning management system portal',
      liveUrl: 'https://early-learn-hub.vercel.app/login',
      comingSoon: false,
      windowFile: 'earlylearn_hub.app',
    },
    {
      id: 'proj-weather',
      title: 'Ebelen Weather (BloomSense)',
      subtitle: 'ESP32 + DHT11 Live Environment Monitor',
      description:
        'A real-time IoT weather monitoring dashboard built for ESP32 and DHT11 sensors to track temperature, humidity, heat index, and live reading charts.',
      techStack: ['ESP32', 'DHT11 Sensor', 'JavaScript', 'IoT Dashboard'],
      image: '/images/weather-preview.png',
      imageAlt: 'Screenshot of BloomSense Ebelen Weather ESP32 DHT11 live monitor',
      liveUrl: 'https://saldivarline.github.io/ebelen-weather/',
      comingSoon: false,
      windowFile: 'ebelen_weather.app',
    },
    {
      id: 'proj-trapiklayt',
      title: 'Ebelen Trapiklayt',
      subtitle: 'ESP32 + Supabase Realtime Intersection Control',
      description:
        'A real-time traffic light controller and intersection simulator powered by ESP32 and Supabase, featuring manual/auto cycle timers, GPIO status, and pedestrian signals.',
      techStack: ['ESP32', 'Supabase Realtime', 'JavaScript', 'IoT Control'],
      image: '/images/trapiklayt-preview.png',
      imageAlt: 'Screenshot of Ebelen Trapiklayt ESP32 intersection control dashboard',
      liveUrl: 'https://saldivarline.github.io/ebelen-trapiklayt/',
      comingSoon: false,
      windowFile: 'ebelen_trapiklayt.sim',
    },
    {
      id: 'proj-led',
      title: 'Ebelen LED',
      subtitle: 'ESP32 Built-in LED & Supabase Telemetry',
      description:
        'A real-time hardware control web dashboard connected to an ESP32 built-in LED and Supabase backend with live power toggling, poll metrics, and activity logs.',
      techStack: ['ESP32', 'Supabase', 'JavaScript', 'Real-Time UI'],
      image: '/images/led-preview.png',
      imageAlt: 'Screenshot of Ebelen LED ESP32 real-time monitoring dashboard',
      liveUrl: 'https://saldivarline.github.io/ebelen-LED/',
      comingSoon: false,
      windowFile: 'ebelen_led.ctrl',
    },
  ] as ProjectItem[],

  /**
   * --------------------------------------------------------------------------
   * 6. CONFERENCES / TRAININGS / SEMINARS
   * --------------------------------------------------------------------------
   */
  seminars: [
    {
      id: 'sem-frontendforge',
      title:
        'FrontendForge: AI Engineering – BUKCODENON 2: Tech Arena (Inter Campus Technology Competition)',
      date: 'September 25, 2026',
      venue: 'Northern Bukidnon State College',
      category: 'Competition',
      mode: 'In-Person',
    },
    {
      id: 'sem-sfd',
      title: 'Software Freedom Day Bukidnon 2026',
      date: 'September 19, 2026',
      venue: 'Northern Bukidnon State College',
      category: 'Open Source',
      mode: 'In-Person',
    },
    {
      id: 'sem-cybersecurity',
      title: 'Cybersecurity 101: From Threat Detection and Digital Protection',
      date: 'September 7, 2026',
      venue: 'via Zoom',
      category: 'Security',
      mode: 'via Zoom',
    },
    {
      id: 'sem-it101',
      title: 'Information Technology 101: Webinar on the Importance of IT in the Modern Workplace',
      date: 'November 10, 2026',
      venue: 'via Zoom',
      category: 'IT & Career',
      mode: 'via Zoom',
    },
    {
      id: 'sem-productivity',
      title: 'Productivity Systems for Busy Professionals: Work Smarter. Manage Better. Achieve More.',
      date: 'November 10, 2026',
      venue: 'via Zoom',
      category: 'Productivity',
      mode: 'via Zoom',
    },
    {
      id: 'sem-leadership',
      title: 'Leadership Skills for the Next Generation: Inspire. Influence. Empower. Create Impact.',
      date: 'November 8, 2026',
      venue: 'via Zoom',
      category: 'Leadership',
      mode: 'via Zoom',
    },
  ] as SeminarItem[],

  /**
   * --------------------------------------------------------------------------
   * 7. SKILLS ([EDITABLE PLACEHOLDER LIST])
   * Replace, add, or remove skill chips below to match your current stack.
   * --------------------------------------------------------------------------
   */
  skillsConfig: {
    isEditablePlaceholder: true,
    helperNote:
      'Editable starter skill chips — customize this list anytime in src/data/portfolio.ts.',
    groups: [
      {
        category: 'Frontend & Web',
        items: [
          { name: 'HTML', level: 'Editable' },
          { name: 'CSS', level: 'Editable' },
          { name: 'JavaScript', level: 'Editable' },
          { name: 'React', level: 'Editable' },
          { name: 'Tailwind CSS', level: 'Editable' },
        ],
      },
      {
        category: 'Backend & Tools',
        items: [
          { name: 'Firebase', level: 'Editable' },
          { name: 'Git & GitHub', level: 'Editable' },
          { name: 'Responsive UI', level: 'Editable' },
          { name: 'VS Code', level: 'Editable' },
          { name: 'UI Prototyping', level: 'Editable' },
        ],
      },
    ] as SkillGroup[],
  },

  /**
   * --------------------------------------------------------------------------
   * 8. SOCIAL LINKS ([EDITABLE PLACEHOLDERS])
   * Update the `url` and `handle` values with your real social profile links.
   * --------------------------------------------------------------------------
   */
  socialLinks: [
    {
      id: 'social-github',
      label: 'GitHub',
      handle: '@saldivarline',
      url: 'https://github.com/saldivarline',
      isPlaceholder: false,
    },
    {
      id: 'social-linkedin',
      label: 'LinkedIn',
      handle: 'Evelyn N. Saldivar (placeholder)',
      url: 'https://www.linkedin.com/',
      isPlaceholder: true,
    },
    {
      id: 'social-facebook',
      label: 'Facebook',
      handle: 'Evelyn Saldivar (placeholder)',
      url: 'https://www.facebook.com/',
      isPlaceholder: true,
    },
  ] as SocialLink[],

  /**
   * --------------------------------------------------------------------------
   * 9. RETRO MINI MUSIC PLAYER TRACKS (Playful Y2K OS Widget)
   * --------------------------------------------------------------------------
   */
  playlist: [
    {
      id: 'track-1',
      title: 'peach_clouds.mid',
      artist: 'EvelynOS Synth',
      bpm: '96 BPM',
      freqHz: 523.25,
    },
    {
      id: 'track-2',
      title: 'bukidnon_sunrise.wav',
      artist: 'Lo-Fi Chiptune',
      bpm: '84 BPM',
      freqHz: 440.0,
    },
    {
      id: 'track-3',
      title: 'late_night_coding.mp3',
      artist: 'Y2K Dreamwave',
      bpm: '108 BPM',
      freqHz: 587.33,
    },
  ] as PlaylistTrack[],

  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'seminars', label: 'Seminars' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],
};
