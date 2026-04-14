import { useState, useEffect, useReducer, useRef, useCallback, useMemo } from 'react';
import {
  Menu, X, ChevronRight, ChevronDown, ArrowRight, ExternalLink,
  Search, Code, Palette, Globe, TrendingUp, Shield, Zap, Star,
  Users, Award, Target, BarChart3, Send, Mail, Phone, MapPin,
  MessageSquare, Briefcase, Layers, Database, Smartphone,
  Monitor, Settings, Plus, Edit3, Trash2, Save, XCircle,
  CheckCircle, ArrowUp, Rocket, Sparkles, Eye, Heart,
  Clock, Calendar, Tag, FileText, Link2, Coffee,
  ChevronUp, Play, PenTool, Layout, Cpu, GitBranch,
  Lock, ArrowLeft, Terminal
} from 'lucide-react';

const Twitter = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;
const Linkedin = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
const Github = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>;
const Dribbble = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>;

// ═══════════════════════════════════════════════════════════════
// ██  STATE MANAGEMENT — Centralized useReducer store
// ═══════════════════════════════════════════════════════════════

const initialState = {
  projects: [
    {
      id: 1, title: 'NexaFlow',
      description: 'Enterprise SaaS platform with real-time analytics dashboard and AI-driven insights engine.',
      category: 'Web Development', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      tags: ['React', 'Node.js', 'PostgreSQL'], client: 'TechVentures Inc.', year: '2025',
      results: '340% increase in user engagement'
    },
    {
      id: 2, title: 'VoltEdge',
      description: 'Complete brand identity and e-commerce platform for sustainable energy products.',
      category: 'Branding', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      tags: ['Figma', 'Shopify', 'Branding'], client: 'VoltEdge Energy', year: '2025',
      results: '280% revenue growth in Q1'
    },
    {
      id: 3, title: 'HealthSync',
      description: 'HIPAA-compliant telemedicine platform connecting patients with specialists worldwide.',
      category: 'Custom Software', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
      tags: ['React Native', 'AWS', 'WebRTC'], client: 'MedNet Solutions', year: '2024',
      results: '50K+ patients served monthly'
    },
    {
      id: 4, title: 'UrbanPulse',
      description: 'Smart city IoT dashboard with predictive analytics for urban planning decisions.',
      category: 'Web Development', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop',
      tags: ['Vue.js', 'Python', 'MongoDB'], client: 'CityDev Corp.', year: '2024',
      results: '65% faster decision-making'
    },
    {
      id: 5, title: 'Artisan Market',
      description: 'Multi-vendor marketplace with AI-powered product recommendations and instant checkout.',
      category: 'E-Commerce', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      tags: ['Next.js', 'Stripe', 'AI/ML'], client: 'ArtisanHub LLC', year: '2025',
      results: '€2.1M GMV in first quarter'
    },
    {
      id: 6, title: 'CloudForge',
      description: 'DevOps automation toolkit reducing deployment times from hours to seconds.',
      category: 'Custom Software', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
      tags: ['Go', 'Docker', 'K8s'], client: 'DevForge Systems', year: '2024',
      results: '99.99% uptime achieved'
    },
    {
      id: 7, title: 'LearnPath',
      description: 'Adaptive e-learning platform with gamification and progress tracking for enterprise training.',
      category: 'Web Development', image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop',
      tags: ['React', 'GraphQL', 'Firebase'], client: 'EduScale Global', year: '2025',
      results: '92% course completion rate'
    },
    {
      id: 8, title: 'FinTrack Pro',
      description: 'Real-time financial analytics with automated compliance reporting and risk assessment.',
      category: 'Custom Software', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
      tags: ['TypeScript', 'Redis', 'AWS'], client: 'FinCore Capital', year: '2024',
      results: '$12M processed daily'
    },
    {
      id: 9, title: 'GreenGro',
      description: 'Sustainable agriculture monitoring system with drone integration and yield prediction.',
      category: 'E-Commerce', image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop',
      tags: ['IoT', 'Python', 'TensorFlow'], client: 'AgriTech Partners', year: '2025',
      results: '40% reduced water usage'
    },
  ],
  blogs: [
    {
      id: 1, title: 'The Modern Approach to Modern Web Design',
      excerpt: 'How weightless interfaces and floating elements create memorable digital experiences that defy convention.',
      category: 'Design', readTime: '5 min', date: 'Mar 2025',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=300&fit=crop'
    },
    {
      id: 2, title: 'Building Scalable SaaS: Lessons from the Trenches',
      excerpt: 'Real-world architectural patterns we use to handle millions of requests without breaking a sweat.',
      category: 'Engineering', readTime: '8 min', date: 'Feb 2025',
      image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=600&h=300&fit=crop'
    },
    {
      id: 3, title: 'SEO in 2025: Beyond Keywords and Backlinks',
      excerpt: 'The new frontier of search optimization — AI-first indexing, voice search, and semantic authority.',
      category: 'Marketing', readTime: '6 min', date: 'Jan 2025',
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=300&fit=crop'
    },
  ],
  testimonials: [
    {
      id: 1, name: 'Sarah Chen', role: 'CTO, TechVentures Inc.',
      quote: 'Fulfilledge didn\'t just build our platform — they reimagined what was possible. The weightless design approach made our dashboard feel like magic.',
      rating: 5, avatar: '👩‍💻'
    },
    {
      id: 2, name: 'Marcus Williams', role: 'Founder, VoltEdge Energy',
      quote: 'Working with Fulfilledge was transformative. They understood our vision and delivered something far beyond our expectations. Revenue tripled.',
      rating: 5, avatar: '👨‍💼'
    },
    {
      id: 3, name: 'Dr. Amira Patel', role: 'CEO, MedNet Solutions',
      quote: 'The telemedicine platform they built operates flawlessly under heavy load. Their engineering excellence is unmatched in the industry.',
      rating: 5, avatar: '👩‍⚕️'
    },
  ],
  team: [
    { id: 1, name: 'Elyse Nguyen', role: 'Creative Director', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', bio: 'Former Lead at Apple. Obsessed with elegant interaction design.' },
    { id: 2, name: 'Jamal Dubois', role: 'Lead Engineer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', bio: 'System architecture wizard specializing in Next.js and Go.' },
    { id: 3, name: 'Sarah Chen', role: 'Head of Growth', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop', bio: 'Data-driven marketing expert driving exponential organic growth.' }
  ],
  careers: [
    { id: 1, title: 'Senior React Engineer', department: 'Engineering', location: 'Remote', type: 'Full-Time', description: 'Join our elite squad building robust and beautiful React applications using cutting-edge performance patterns.' },
    { id: 2, title: 'UX/UI Designer', department: 'Design', location: 'Addis Ababa', type: 'Full-Time', description: 'Craft "weightless" experiences with Figma. Deep knowledge of micro-animations required.' }
  ],
  newsletterSubscribers: [],
  jobApplications: [],
  presskit: [
    { id: 1, assetName: 'Primary Logo (SVG)', type: 'Vector Graphic', fileLink: '#', description: 'Our official lockup for light and dark backgrounds.' },
    { id: 2, assetName: 'Brand Guidelines', type: 'PDF Document', fileLink: '#', description: 'Typography, padding rules, and color palettes.' }
  ]
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, { ...action.payload, id: Date.now() }] };
    case 'UPDATE_PROJECT':
      return { ...state, projects: state.projects.map(p => p.id === action.payload.id ? action.payload : p) };
    case 'DELETE_PROJECT':
      return { ...state, projects: state.projects.filter(p => p.id !== action.payload) };
    case 'ADD_BLOG':
      return { ...state, blogs: [...state.blogs, { ...action.payload, id: Date.now() }] };
    case 'UPDATE_BLOG':
      return { ...state, blogs: state.blogs.map(b => b.id === action.payload.id ? action.payload : b) };
    case 'DELETE_BLOG':
      return { ...state, blogs: state.blogs.filter(b => b.id !== action.payload) };
    case 'ADD_TESTIMONIAL':
      return { ...state, testimonials: [...state.testimonials, { ...action.payload, id: Date.now() }] };
    case 'UPDATE_TESTIMONIAL':
      return { ...state, testimonials: state.testimonials.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TESTIMONIAL':
      return { ...state, testimonials: state.testimonials.filter(t => t.id !== action.payload) };

    case 'ADD_TEAM': return { ...state, team: [...state.team, { ...action.payload, id: Date.now() }] };
    case 'UPDATE_TEAM': return { ...state, team: state.team.map(i => i.id === action.payload.id ? action.payload : i) };
    case 'DELETE_TEAM': return { ...state, team: state.team.filter(i => i.id !== action.payload) };

    case 'ADD_CAREER': return { ...state, careers: [...state.careers, { ...action.payload, id: Date.now() }] };
    case 'UPDATE_CAREER': return { ...state, careers: state.careers.map(i => i.id === action.payload.id ? action.payload : i) };
    case 'DELETE_CAREER': return { ...state, careers: state.careers.filter(i => i.id !== action.payload) };

    case 'ADD_NEWSLETTER_SUBSCRIBER': return { ...state, newsletterSubscribers: [...state.newsletterSubscribers, { ...action.payload, id: Date.now() }] };
    case 'DELETE_NEWSLETTER_SUBSCRIBER': return { ...state, newsletterSubscribers: state.newsletterSubscribers.filter(i => i.id !== action.payload) };

    case 'ADD_JOB_APPLICATION': return { ...state, jobApplications: [...state.jobApplications, { ...action.payload, id: Date.now() }] };
    case 'DELETE_JOB_APPLICATION': return { ...state, jobApplications: state.jobApplications.filter(i => i.id !== action.payload) };

    case 'ADD_PRESSKIT': return { ...state, presskit: [...state.presskit, { ...action.payload, id: Date.now() }] };
    case 'UPDATE_PRESSKIT': return { ...state, presskit: state.presskit.map(i => i.id === action.payload.id ? action.payload : i) };
    case 'DELETE_PRESSKIT': return { ...state, presskit: state.presskit.filter(i => i.id !== action.payload) };

    default:
      return state;
  }
}

// ═══════════════════════════════════════════════════════════════
// ██  INTERSECTION OBSERVER HOOK
// ═══════════════════════════════════════════════════════════════

function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); observer.unobserve(el); } },
      { threshold: 0.15, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, isInView];
}

// ═══════════════════════════════════════════════════════════════
// ██  CUSTOM CURSOR
// ═══════════════════════════════════════════════════════════════

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0, dx = 0, dy = 0, rdx = 0, rdy = 0;
    let isClicking = false;
    let isHovering = false;
    let currentScaleDot = 1;
    let currentScaleRing = 1;

    const move = (e) => { mx = e.clientX; my = e.clientY; };
    const down = () => { isClicking = true; };
    const up = () => { isClicking = false; };
    const checkHover = (e) => {
      const t = e.target;
      isHovering = (
        t.tagName === 'A' || t.tagName === 'BUTTON' || t.closest('a') || t.closest('button') ||
        t.classList.contains('cursor-pointer') || t.closest('.cursor-pointer') || t.dataset.hover === 'true'
      );
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousemove', checkHover);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    let raf;
    const animate = () => {
      dx += (mx - dx) * 0.15;
      dy += (my - dy) * 0.15;
      rdx += (mx - rdx) * 0.08;
      rdy += (my - rdy) * 0.08;

      const targetScaleDot = isClicking ? 0.5 : 1;
      const targetScaleRing = isHovering ? 1.5 : isClicking ? 0.8 : 1;
      currentScaleDot += (targetScaleDot - currentScaleDot) * 0.15;
      currentScaleRing += (targetScaleRing - currentScaleRing) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dx - 4}px, ${dy - 4}px) scale(${currentScaleDot})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rdx - 20}px, ${rdy - 20}px) scale(${currentScaleRing})`;
        ringRef.current.style.borderColor = isHovering ? 'rgba(6,182,212,0.8)' : 'rgba(59,130,246,0.4)';
        ringRef.current.style.backgroundColor = isHovering ? 'rgba(6,182,212,0.05)' : 'transparent';
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousemove', checkHover);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="fixed top-0 left-0 w-2 h-2 rounded-full z-[9999] pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #3B82F6, #06B6D4)', boxShadow: '0 0 10px rgba(59,130,246,0.6)' }} />
      <div ref={ringRef} className="fixed top-0 left-0 w-10 h-10 rounded-full z-[9998] pointer-events-none"
        style={{
          border: '2px solid rgba(59,130,246,0.4)',
          transition: 'border-color 0.3s, background-color 0.3s'
        }} />
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  FLOATING SHAPES — 3D SVG shapes with float animations
// ═══════════════════════════════════════════════════════════════

const spin3dStyles = `
  @keyframes spin3d {
    0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
    100% { transform: rotateX(360deg) rotateY(360deg) rotateZ(180deg); }
  }
`;

function FloatingShape({ type = 'sphere', size = 60, color = '#3B82F6', x, y, animation = 'animate-float-1', delay = '0s', opacity = 0.15 }) {
  const shapes = {
    sphere: (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <defs>
          <radialGradient id={`sg-${x}-${y}`} cx="35%" cy="35%">
            <stop offset="0%" stopColor={color} stopOpacity="0.6" />
            <stop offset="100%" stopColor={color} stopOpacity="0.1" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="45" fill={`url(#sg-${x}-${y})`} stroke={color} strokeWidth="1" strokeOpacity="0.3" />
      </svg>
    ),
    cube: (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" stroke={color} strokeWidth="1.5" strokeOpacity="0.4" fill={color} fillOpacity="0.08" />
        <line x1="50" y1="10" x2="50" y2="50" stroke={color} strokeWidth="1" strokeOpacity="0.2" />
        <line x1="90" y1="30" x2="50" y2="50" stroke={color} strokeWidth="1" strokeOpacity="0.2" />
        <line x1="10" y1="30" x2="50" y2="50" stroke={color} strokeWidth="1" strokeOpacity="0.2" />
      </svg>
    ),
    torus: (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="50" rx="40" ry="20" stroke={color} strokeWidth="2" strokeOpacity="0.3" fill="none" />
        <ellipse cx="50" cy="50" rx="25" ry="40" stroke={color} strokeWidth="1" strokeOpacity="0.15" fill="none" transform="rotate(30 50 50)" />
      </svg>
    ),
    ring: (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="40" stroke={color} strokeWidth="2" strokeOpacity="0.3" fill="none" />
        <circle cx="50" cy="50" r="30" stroke={color} strokeWidth="1" strokeOpacity="0.15" fill="none" strokeDasharray="8 4" />
      </svg>
    ),
    triangle: (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <polygon points="50,10 90,80 10,80" stroke={color} strokeWidth="1.5" strokeOpacity="0.4" fill={color} fillOpacity="0.05" />
      </svg>
    ),
    cross: (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <line x1="20" y1="50" x2="80" y2="50" stroke={color} strokeWidth="2" strokeOpacity="0.3" />
        <line x1="50" y1="20" x2="50" y2="80" stroke={color} strokeWidth="2" strokeOpacity="0.3" />
      </svg>
    ),
  };

  return (
    <div className={`absolute ${animation} pointer-events-none`}
      style={{ left: x, top: y, animationDelay: delay, opacity, zIndex: 0, perspective: '1000px', transformStyle: 'preserve-3d' }}>
      <style>{spin3dStyles}</style>
      <div style={{
        animation: `spin3d ${(size % 10) * 2 + 15}s linear infinite ${size % 2 === 0 ? 'reverse' : ''}`,
        transformStyle: 'preserve-3d'
      }} className="w-full h-full drop-shadow-[0_0_15px_rgba(34,211,238,0.2)]">
        {shapes[type] || shapes.sphere}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  GLASS CARD — Glassmorphic card with 3D tilt on hover
// ═══════════════════════════════════════════════════════════════

function GlassCard({ children, className = '', hover3d = true, glowColor = 'rgba(59,130,246,0.1)', onClick, ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!hover3d || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    cardRef.current.style.boxShadow = `${-x * 20}px ${y * 20}px 40px ${glowColor}`;
  }, [hover3d, glowColor]);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
    cardRef.current.style.boxShadow = 'none';
  }, []);

  return (
    <div ref={cardRef} className={`glass-card ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onClick={onClick} {...props}
      style={{ transition: 'transform 0.15s ease, box-shadow 0.3s ease' }}>
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  ROBOT MASCOT — "Edge" the floating robot
// ═══════════════════════════════════════════════════════════════

function RobotMascot({ size = 120, className = '' }) {
  return (
    <div className={`animate-bob ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Antenna */}
        <line x1="60" y1="8" x2="60" y2="28" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="60" cy="6" r="4" fill="#22D3EE" className="animate-glow-pulse" />
        {/* Head */}
        <rect x="30" y="28" width="60" height="40" rx="12" fill="url(#robotGrad)" stroke="#3B82F6" strokeWidth="1.5" />
        {/* Eyes */}
        <circle cx="45" cy="48" r="6" fill="#0B0F19" />
        <circle cx="75" cy="48" r="6" fill="#0B0F19" />
        <circle cx="46" cy="46" r="2.5" fill="#22D3EE" className="animate-glow-pulse" />
        <circle cx="76" cy="46" r="2.5" fill="#22D3EE" className="animate-glow-pulse" />
        {/* Mouth */}
        <rect x="44" y="58" width="32" height="3" rx="1.5" fill="#3B82F6" opacity="0.6" />
        {/* Body */}
        <rect x="35" y="72" width="50" height="45" rx="8" fill="url(#robotGrad2)" stroke="#3B82F6" strokeWidth="1.5" />
        {/* Chest light */}
        <circle cx="60" cy="90" r="6" fill="#0B0F19" stroke="#06B6D4" strokeWidth="1.5" />
        <circle cx="60" cy="90" r="3" fill="#22D3EE" className="animate-glow-pulse" />
        {/* Arms */}
        <rect x="18" y="78" width="14" height="30" rx="7" fill="url(#robotGrad)" stroke="#3B82F6" strokeWidth="1" />
        <rect x="88" y="78" width="14" height="30" rx="7" fill="url(#robotGrad)" stroke="#3B82F6" strokeWidth="1" />
        {/* Legs */}
        <rect x="40" y="118" width="14" height="18" rx="5" fill="url(#robotGrad)" stroke="#3B82F6" strokeWidth="1" />
        <rect x="66" y="118" width="14" height="18" rx="5" fill="url(#robotGrad)" stroke="#3B82F6" strokeWidth="1" />
        <defs>
          <linearGradient id="robotGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A5F" />
            <stop offset="100%" stopColor="#0F2442" />
          </linearGradient>
          <linearGradient id="robotGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A5F" />
            <stop offset="100%" stopColor="#162D50" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  PAPER AIRPLANE — Animated flying SVG
// ═══════════════════════════════════════════════════════════════

function PaperAirplane({ flying = false }) {
  return (
    <div className={`transition-all duration-1000 ${flying ? 'translate-x-[200%] -translate-y-[200%] opacity-0 scale-50 rotate-12' : ''}`}>
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="animate-bob">
        <path d="M5 30 L55 5 L35 30 L55 55 Z" fill="url(#planeGrad)" stroke="#60A5FA" strokeWidth="1" opacity="0.9" />
        <path d="M35 30 L20 45 L5 30" fill="#1E3A5F" stroke="#3B82F6" strokeWidth="0.5" opacity="0.7" />
        <defs>
          <linearGradient id="planeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  SECTION WRAPPER — With intersection reveal
// ═══════════════════════════════════════════════════════════════

function Section({ children, className = '', id }) {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} id={id}
      className={`relative py-20 md:py-28 px-4 md:px-8 overflow-hidden transition-all duration-1000
        ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}>
      <div className="max-w-7xl mx-auto relative z-10">{children}</div>
    </section>
  );
}

function SectionTitle({ badge, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase
          bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-cyan-400 mb-4">
          <Sparkles size={12} /> {badge}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-4">
        <span className="neon-text">{title}</span>
      </h2>
      {subtitle && <p className="text-slate-400 text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  HEADER / NAVIGATION
// ═══════════════════════════════════════════════════════════════

function Header({ currentPage, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', action: () => setPage('portfolio') },
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '#insights' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNav = (link) => {
    setMobileOpen(false);
    if (link.action) {
      link.action();
    } else if (currentPage !== 'home') {
      setPage('home');
      setTimeout(() => {
        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${scrolled ? 'glass-nav py-3' : 'py-5 bg-transparent'}`} id="header">
      <div className="relative z-50 max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">

        {/* Logo */}
        <button onClick={() => setPage('home')} className="flex items-center gap-3 group" data-hover="true">
          <div className="relative w-10 h-10 rounded-lg overflow-hidden"
            style={{ background: '#0B0F19' }}>
            <img src="/fulfilledge/logo.png" alt="Fulfilledge" className="w-full h-full object-contain"
              style={{ mixBlendMode: 'multiply' }} />
          </div>
          <span className="font-display font-bold text-xl tracking-tight group-hover:text-cyan-400 transition-colors">
            Fulfill<span className="neon-text">edge</span>
          </span>
        </button>

        {/* Nav Links - Desktop */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button key={link.label} onClick={() => handleNav(link)}
              className="text-sm font-medium text-slate-300 hover:text-white relative group transition-colors" data-hover="true">
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button className="neon-btn hidden md:inline-flex items-center gap-2 text-sm" data-hover="true"
            onClick={() => {
              if (currentPage !== 'home') setPage('home');
              setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }}>
            <span className="flex items-center gap-2"><Rocket size={16} /> Start Project</span>
          </button>

          <button className="lg:hidden text-slate-300 hover:text-white p-2" data-hover="true"
            onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Immersive Fullscreen Takeover */}
      <div className={`lg:hidden fixed inset-0 z-40 bg-[#0B0F19]/95 backdrop-blur-2xl transition-all duration-500 flex flex-col
        ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>

        {/* Animated Background Orbs inside menu */}
        <div className="absolute top-1/4 -right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none transition-transform duration-1000 delay-300" style={{ transform: mobileOpen ? 'scale(1)' : 'scale(0.5)' }} />
        <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none transition-transform duration-1000 delay-500" style={{ transform: mobileOpen ? 'scale(1)' : 'scale(0.5)' }} />

        <div className="flex-1 flex flex-col justify-center px-8 pt-20">
          <nav className="flex flex-col gap-8">
            {navLinks.map((link, i) => (
              <button key={link.label} onClick={() => handleNav(link)}
                className={`text-left font-display text-4xl sm:text-5xl font-black tracking-tight text-white/70 hover:text-white transition-all duration-300 w-fit group`}
                style={{
                  transitionDelay: mobileOpen ? `${i * 100}ms` : '0ms',
                  transform: mobileOpen ? 'translateY(0)' : 'translateY(40px)',
                  opacity: mobileOpen ? 1 : 0
                }}
                data-hover="true">
                <span className="text-cyan-500 text-lg md:text-xl font-mono mr-5 opacity-50 group-hover:opacity-100 transition-opacity">0{i + 1}</span>
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-16 flex flex-col gap-6"
            style={{
              transitionDelay: mobileOpen ? `${navLinks.length * 100}ms` : '0ms',
              transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
              opacity: mobileOpen ? 1 : 0,
              transition: 'all 500ms ease'
            }}>
            <button className="neon-btn w-full py-5 text-lg" data-hover="true"
              onClick={() => { setMobileOpen(false); setPage('home'); setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>
              <span className="flex items-center justify-center gap-2"><Rocket size={20} /> Start Project</span>
            </button>

            <div className="flex items-center justify-center gap-8 text-slate-400 mt-4">
              <a href="#" className="hover:text-cyan-400 transition-colors" data-hover="true"><Mail size={24} /></a>
              <a href="#" className="hover:text-cyan-400 transition-colors" data-hover="true"><Globe size={24} /></a>
              <a href="#" className="hover:text-cyan-400 transition-colors" data-hover="true"><MessageSquare size={24} /></a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  HERO SECTION
// ═══════════════════════════════════════════════════════════════

function HeroSection({ setPage, setModalOpen }) {
  const [ref, inView] = useInView();
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  const phrases = [
    'Digital Experiences That Defy Gravity',
    'Brands That Command Attention',
    'Software That Scales Effortlessly',
    'Marketing That Drives Revenue'
  ];

  useEffect(() => {
    if (!inView) return;
    const currentPhrase = phrases[phraseIndex];
    let timeout;

    if (!isDeleting && typedText === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      timeout = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length + (isDeleting ? -1 : 1)));
      }, isDeleting ? 30 : 60);
    }
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIndex, inView]);

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Background shapes */}
      <FloatingShape type="sphere" size={80} color="#3B82F6" x="10%" y="15%" animation="animate-float-1" delay="0s" opacity={0.12} />
      <FloatingShape type="cube" size={60} color="#06B6D4" x="85%" y="20%" animation="animate-float-2" delay="1s" opacity={0.1} />
      <FloatingShape type="torus" size={100} color="#60A5FA" x="75%" y="60%" animation="animate-float-3" delay="2s" opacity={0.08} />
      <FloatingShape type="ring" size={50} color="#22D3EE" x="15%" y="70%" animation="animate-float-4" delay="0.5s" opacity={0.1} />
      <FloatingShape type="triangle" size={70} color="#3B82F6" x="60%" y="80%" animation="animate-float-5" delay="1.5s" opacity={0.07} />
      <FloatingShape type="cross" size={40} color="#06B6D4" x="90%" y="75%" animation="animate-float-6" delay="3s" opacity={0.1} />
      <FloatingShape type="sphere" size={50} color="#22D3EE" x="5%" y="45%" animation="animate-float-2" delay="2.5s" opacity={0.06} />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full animate-glow-pulse"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full animate-glow-pulse"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)', animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 text-center">
        {/* Badge */}
        <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase
          bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-cyan-400 mb-8
          transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Sparkles size={14} className="animate-pulse" /> Digital Agency of the Future
        </div>

        {/* Headline */}
        <h1 className={`font-display text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-8 min-h-[160px] md:min-h-[100px]
          transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="text-white">We Build </span>
          <br className="md:hidden" />
          <span className="neon-text text-shadow-neon">{typedText}</span>
          <span className="inline-block w-[4px] h-[0.9em] bg-cyan-400 animate-pulse ml-2 align-middle shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
        </h1>

        {/* Subtitle */}
        <p className={`text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed
          transition-all duration-700 delay-400 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          We are <span className="text-white font-semibold">Fulfilledge</span> — recognized as the best digital agency in Addis Ababa. From Custom Web Development to Enterprise SEO and UI/UX Design, we craft experiences that elevate your brand beyond the ordinary.
        </p>

        {/* CTAs */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16
          transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <button className="neon-btn text-lg px-8 py-4 rounded-xl" data-hover="true"
            onClick={() => setModalOpen(true)}>
            <span className="flex items-center gap-3"><Rocket size={20} /> Launch Your Project</span>
          </button>
          <button className="px-8 py-4 rounded-xl border border-white/10 text-slate-300 hover:text-white
            hover:border-cyan-500/30 transition-all duration-300 font-medium" data-hover="true"
            onClick={() => setPage('portfolio')}>
            <span className="flex items-center gap-3"><Eye size={20} /> View Our Work</span>
          </button>
        </div>

        {/* Robot mascot - floating beside content */}
        <div className={`flex justify-center transition-all duration-1000 delay-700
          ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
          <RobotMascot size={100} />
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  STATS STRIP
// ═══════════════════════════════════════════════════════════════

function StatsStrip() {
  const stats = [
    { icon: Briefcase, value: '150+', label: 'Projects Shipped', color: '#3B82F6' },
    { icon: Users, value: '80+', label: 'Happy Clients', color: '#06B6D4' },
    { icon: Target, value: '98%', label: 'Success Rate', color: '#8B5CF6' },
    { icon: Globe, value: '24', label: 'Countries Served', color: '#10B981' },
  ];

  return (
    <Section id="stats">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <GlassCard key={i} className="p-6 md:p-8 text-center group" glowColor={stat.color + '20'}>
            <div className={`animate-float-${(i % 6) + 1}`} style={{ animationDelay: `${i * 0.3}s` }}>
              <stat.icon size={28} className="mx-auto mb-3 transition-transform group-hover:scale-110" style={{ color: stat.color }} />
              <div className="font-display text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  JOURNEY SECTION — 3-step interactive questionnaire
// ═══════════════════════════════════════════════════════════════

function JourneySection() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({});

  const mainCategories = [
    { icon: TrendingUp, label: 'SEO & Marketing', desc: 'Dominate search rankings & drive organic traffic', value: 'SEO & Marketing' },
    { icon: Palette, label: 'Web Design and Dev', desc: 'Stunning visuals that capture your brand essence', value: 'Web Design and Dev' },
    { icon: Code, label: 'Custom Software', desc: 'Bespoke solutions engineered for your workflow', value: 'Custom Software' },
  ];

  const subCategories = {
    'SEO & Marketing': [
      { icon: Search, label: 'Organic SEO', desc: 'Long-term search visibility and content strategy', value: 'Organic SEO' },
      { icon: Target, label: 'Paid Ads & Funnels', desc: 'High-converting campaigns and lead generation', value: 'Paid Ads & Funnels' },
      { icon: Smartphone, label: 'TikTok & Social', desc: 'Viral content creation and community management', value: 'TikTok & Social' },
    ],
    'Web Design and Dev': [
      { icon: Layout, label: 'Landing Page', desc: 'High-converting single pages tailored for campaigns', value: 'Landing page' },
      { icon: PenTool, label: 'Revamp Design', desc: 'Complete modernization of your existing site', value: 'Revamp design' },
      { icon: Code, label: 'Complex Web App', desc: 'Full-stack application with custom business logic', value: 'Complex web app' },
    ],
    'Custom Software': [
      { icon: Settings, label: 'Internal Tool', desc: 'Streamline operations for your team', value: 'Internal tool' },
      { icon: Globe, label: 'SaaS App', desc: 'Build and launch your own software product', value: 'SaaS app' },
      { icon: Zap, label: 'Process Automation', desc: 'Automate repetitive tasks with custom scripts', value: 'Process automation' },
    ]
  };

  const budgetOptions = [
    { icon: Coffee, label: '$5K - $15K', desc: 'Perfect for startups & MVPs', value: 'starter' },
    { icon: Rocket, label: '$15K - $50K', desc: 'Full-featured builds with polish', value: 'growth' },
    { icon: Shield, label: '$50K+', desc: 'Enterprise-grade solutions', value: 'enterprise' },
  ];

  const getStep1Question = () => {
    switch (selections[0]) {
      case 'SEO & Marketing': return 'Which digital channel should we dominate?';
      case 'Web Design and Dev': return 'What type of digital presence are we building?';
      case 'Custom Software': return 'What kind of solution does your team need?';
      default: return 'What specific area do you need help with?';
    }
  };

  const getStep2Question = () => {
    switch (selections[0]) {
      case 'SEO & Marketing': return 'What is your monthly marketing budget?';
      case 'Web Design and Dev': return 'What is your allocated budget for the build?';
      case 'Custom Software': return 'What is your software development budget?';
      default: return 'What\'s your budget range?';
    }
  };

  const steps = [
    {
      question: 'What are you looking to achieve?',
      options: mainCategories
    },
    {
      question: getStep1Question(),
      options: selections[0] && subCategories[selections[0]] ? subCategories[selections[0]] : mainCategories
    },
    {
      question: getStep2Question(),
      options: budgetOptions
    }
  ];

  const handleSelect = (value) => {
    setSelections({ ...selections, [step]: value });
    if (step < 3) setStep(step + 1);
  };

  return (
    <Section id="journey" className="bg-space-800/50">
      <SectionTitle badge="Your Journey" title="Let's Find Your Path" subtitle="Tell us about your project in 3 quick steps" />

      {/* Progress bar */}
      <div className="flex items-center justify-center gap-2 mb-12">
        {[0, 1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500
              ${s < step ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white scale-100' :
                s === step ? 'border-2 border-cyan-400 text-cyan-400 animate-pulse' :
                  'border border-white/10 text-slate-500'}`}>
              {s < step ? <CheckCircle size={18} /> : s === 3 ? '✦' : s + 1}
            </div>
            {s < 3 && <div className={`w-12 h-0.5 transition-all duration-500 ${s < step ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-white/10'}`} />}
          </div>
        ))}
      </div>

      {/* Steps Content */}
      {step < 3 ? (
        <div className="max-w-3xl mx-auto">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-center text-white mb-8">{steps[step].question}</h3>
          <div className="grid gap-4">
            {steps[step].options.map((opt) => (
              <button key={opt.value} className="glass-card p-6 flex items-center gap-5 text-left group hover:border-cyan-500/30 transition-all"
                data-hover="true" onClick={() => handleSelect(opt.value)}>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20
                  flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-500/40 transition-all">
                  <opt.icon size={24} className="text-cyan-400" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-white text-lg group-hover:text-cyan-300 transition-colors">{opt.label}</div>
                  <div className="text-slate-400 text-sm mt-1">{opt.desc}</div>
                </div>
                <ChevronRight size={20} className="text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto text-center">
          <div className="animate-scale-in">
            <RobotMascot size={80} className="mx-auto mb-6" />
            <h3 className="font-display text-3xl font-bold text-white mb-4">We've Got Your Blueprint!</h3>
            <p className="text-slate-400 text-lg mb-8">
              Based on your answers, we're ready to align. Book a discovery session below to explore your
              <strong className="text-cyan-400 ml-1 block mt-2 text-xl">{selections[1]}</strong>
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {Object.values(selections).map((val, i) => (
                <span key={i} className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-cyan-400">
                  {val}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/fulfilledge/30min" target="_blank" rel="noopener noreferrer" className="neon-btn text-lg py-4 px-6 rounded-xl inline-flex" data-hover="true">
                <span className="flex items-center gap-2"><Calendar size={18} /> Book Discovery Call</span>
              </a>
              <button className="px-6 py-4 rounded-xl border border-white/10 text-slate-300 hover:text-white
                hover:border-cyan-500/30 transition-all duration-300 font-medium whitespace-nowrap" data-hover="true"
                onClick={() => { setStep(0); setSelections({}); }}>
                <span className="flex items-center gap-2"><ArrowRight size={18} /> Restart Journey</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  SERVICES GRID
// ═══════════════════════════════════════════════════════════════

function ServicesGrid() {
  const services = [
    {
      icon: Globe, title: 'Enterprise SEO', color: '#3B82F6',
      desc: 'Dominate search rankings in Addis Ababa and globally with our advanced Enterprise SEO strategies.',
      features: ['Technical SEO Audits', 'Core Web Vitals', 'Link Building', 'Local SEO in Addis Ababa']
    },
    {
      icon: Palette, title: 'UI/UX Design', color: '#8B5CF6',
      desc: 'Stunning, intuitive interfaces that make users feel weightless — the best UI/UX design in the industry.',
      features: ['Design Systems', 'Wireframing', 'Prototyping', 'User Research']
    },
    {
      icon: Code, title: 'Custom Web Development', color: '#06B6D4',
      desc: 'From landing pages to complex applications, we provide top-tier Custom Web Development.',
      features: ['React / Next.js', 'Core Web Vitals Optimization', 'Performance Optimization', 'PWA Development']
    },
    {
      icon: Smartphone, title: 'Digital Marketing', color: '#10B981',
      desc: 'Comprehensive Digital Marketing services to establish your brand authority and maximize ROI.',
      features: ['Performance Marketing (PPC)', 'Social Media Management', 'Campaign Strategy', 'Analytics']
    },
    {
      icon: Database, title: 'Custom Software', color: '#F59E0B',
      desc: 'Enterprise-grade solutions precisely engineered for your unique business processes and workflows.',
      features: ['ERP Systems', 'CRM Platforms', 'Automation Tools', 'API Integrations']
    },
    {
      icon: TrendingUp, title: 'Performance Marketing', color: '#EF4444',
      desc: 'Data-driven Performance Marketing (PPC) and Social Media Management that scales revenue.',
      features: ['PPC Management', 'Social Media Management', 'Email Marketing', 'Conversion Optimization']
    },
  ];

  return (
    <Section id="services">
      <SectionTitle badge="What We Do" title="Services That Elevate" subtitle="Six pillars of digital excellence, each crafted to propel your brand into orbit" />

      {/* Background shapes */}
      <FloatingShape type="ring" size={120} color="#3B82F6" x="0%" y="20%" animation="animate-float-2" opacity={0.06} />
      <FloatingShape type="sphere" size={80} color="#06B6D4" x="95%" y="60%" animation="animate-float-4" delay="1s" opacity={0.05} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc, i) => (
          <GlassCard key={i} className="p-7 group" glowColor={svc.color + '15'}>
            <div className={`animate-float-${(i % 6) + 1}`} style={{ animationDelay: `${i * 0.2}s` }}>
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 group-hover:rotate-3"
                style={{ background: `linear-gradient(135deg, ${svc.color}15, ${svc.color}05)`, border: `1px solid ${svc.color}30` }}>
                <svc.icon size={26} style={{ color: svc.color }} />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{svc.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{svc.desc}</p>
              <ul className="space-y-2">
                {svc.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-slate-500 text-sm">
                    <ChevronRight size={12} style={{ color: svc.color }} /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  TECH STACK CLOUD
// ═══════════════════════════════════════════════════════════════

function TechItem({ name, index }) {
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btnRef.current.style.setProperty('--mouse-x', `${x}px`);
    btnRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden px-6 py-3 rounded-full text-sm font-medium glass-card border border-white/10
        text-slate-300 transition-all duration-300 transform-gpu
        hover:scale-110 hover:-translate-y-1 hover:border-cyan-500/50 hover:text-white group animate-float-${(index % 6) + 1}`}
      data-hover="true"
      style={{ animationDelay: `${index * 0.1}s`, animationDuration: `${5 + (index % 4)}s` }}>

      {/* Spotlight glow effect */}
      <div
        className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-full"
        style={{
          background: `radial-gradient(80px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(34,211,238,0.4) 0%, transparent 100%)`,
          zIndex: 0
        }}
      />
      <span className="relative z-10">{name}</span>
    </div>
  );
}

function TechStack() {
  const techs = [
    'React', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'Python',
    'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker', 'Kubernetes',
    'GraphQL', 'Figma', 'Tailwind', 'Firebase', 'Stripe', 'Vercel',
    'Go', 'Rust', 'TensorFlow', 'WebGL', 'Three.js', 'Prisma',
  ];

  return (
    <Section id="techstack" className="bg-space-800/30">
      <SectionTitle badge="Our Arsenal" title="Technology Stack"
        subtitle="We wield the most powerful tools in the digital universe" />
      <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
        {techs.map((tech, i) => (
          <TechItem key={tech} name={tech} index={i} />
        ))}
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  ABOUT SECTION
// ═══════════════════════════════════════════════════════════════

function AboutSection() {
  return (
    <Section id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — Text */}
        <div>
          <SectionTitle badge="Who We Are" title="About Fulfilledge" />
          <div className="space-y-5 text-slate-400 leading-relaxed text-left">
            <p>
              Founded in 2020, <span className="text-white font-semibold">Fulfilledge</span> emerged from a simple belief:
              digital experiences should feel <span className="text-cyan-400">weightless</span>. No friction, no clutter —
              just pure, floating elegance that makes users feel like they're soaring.
            </p>
            <p>
              Our team of 30+ designers, engineers, and strategists operates from the intersection of creativity and technology.
              We don't just build — we <span className="text-cyan-400">elevate</span>.
            </p>
            <p>
              Every project begins with deep research, moves through iterative design, and culminates in code that's as beautiful
              under the hood as it is on screen. That's the Fulfilledge promise.
            </p>
            
            <div className="mt-8 p-6 glass-card rounded-2xl border-white/5">
              <h4 className="font-display font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles size={18} className="text-cyan-400" /> The Story Behind Our Logo
              </h4>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed">
                Our custom logo is the visual embodiment of <strong className="text-cyan-400 font-semibold">Cutting-Edge Fulfillment</strong>—the fundamental philosophy that drives our agency. The interlocking geometries represent the seamless flow of our digital supply chain, where Strategy, Design, and Engineering converge without friction to fulfill your brand's ultimate potential. 
              </p>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed mt-4">
                The delicate balance between gravity and lift symbolizes our ability to ground the most ambitious, high-flying ideas in robust, cutting-edge technology while letting the user experience soar weightlessly. Furthermore, its continuous, precision-crafted structure is a nod to our relentless commitment to continuous iteration, boundless growth, and delivering digital products that defy expectations at every single touchpoint.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { label: 'Founded', value: '2020' },
              { label: 'Team Size', value: '30+' },
              { label: 'Projects', value: '150+' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-2xl font-bold neon-text">{item.value}</div>
                <div className="text-slate-500 text-sm mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Spinning Logo */}
        <div className="flex items-center justify-center perspective-3d">
          <div className="animate-spin-slow relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden neon-glow"
              style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(6,182,212,0.05))' }}>
              <img src="/fulfilledge/logo.png" alt="Fulfilledge Logo" className="w-full h-full object-contain p-8"
                style={{ mixBlendMode: 'multiply', filter: 'drop-shadow(0 0 20px rgba(59,130,246,0.3))' }} />
            </div>
            {/* Orbiting dots */}
            <div className="absolute inset-0 animate-orbit">
              <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 absolute -top-1.5 left-1/2" />
            </div>
            <div className="absolute inset-0 animate-orbit" style={{ animationDelay: '-6.67s' }}>
              <div className="w-2 h-2 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50 absolute -top-1 left-1/2" />
            </div>
            <div className="absolute inset-0 animate-orbit" style={{ animationDelay: '-13.33s' }}>
              <div className="w-2.5 h-2.5 rounded-full bg-blue-300 shadow-lg shadow-blue-300/50 absolute -top-1 left-1/2" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  TESTIMONIALS
// ═══════════════════════════════════════════════════════════════

function TestimonialsSection({ testimonials }) {
  return (
    <Section id="testimonials" className="bg-space-800/50">
      <SectionTitle badge="Client Love" title="What They Say"
        subtitle="Don't take our word for it — hear from the brands we've launched into orbit" />

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <GlassCard key={t.id} className="p-7 flex flex-col" glowColor="rgba(6,182,212,0.1)">
            <div className={`animate-float-${(i % 3) + 1} flex-1`} style={{ animationDelay: `${i * 0.5}s` }}>
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }, (_, j) => (
                  <Star key={j} size={16} fill="#F59E0B" stroke="#F59E0B" />
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                <span className="text-3xl">{t.avatar}</span>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  INSIGHTS / BLOG SECTION
// ═══════════════════════════════════════════════════════════════

function InsightsSection({ blogs, onOpenDetail }) {
  return (
    <Section id="insights">
      <SectionTitle badge="Insights" title="From the Edge"
        subtitle="Thoughts, tutorials, and tales from our journey through the digital cosmos" />

      <div className="grid md:grid-cols-3 gap-6">
        {blogs.map((blog, i) => (
          <GlassCard key={blog.id} className="overflow-hidden group cursor-pointer" onClick={() => onOpenDetail && onOpenDetail(blog)}>
            <div className={`animate-float-${(i % 3) + 2}`} style={{ animationDelay: `${i * 0.4}s` }}>
              <div className="h-48 overflow-hidden relative">
                <img src={blog.image} alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-space-900/80 to-transparent" />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-medium
                  bg-blue-500/20 border border-blue-500/30 text-cyan-300">
                  {blog.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-slate-500 text-xs mb-3">
                  <span className="flex items-center gap-1"><Clock size={12} /> {blog.readTime}</span>
                  <span className="flex items-center gap-1"><Calendar size={12} /> {blog.date}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                  {blog.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{blog.excerpt}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  FAQ SECTION
// ═══════════════════════════════════════════════════════════════

function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);
  const faqs = [
    {
      q: 'What makes Fulfilledge different from other agencies?',
      a: 'Our "Anti-Gravity" design philosophy isn\'t just a buzzword — it\'s a proven methodology that creates weightless, frictionless digital experiences. We combine cutting-edge technology with artistic design to deliver products that feel magical, not mechanical.'
    },
    {
      q: 'How long does a typical project take?',
      a: 'Project timelines vary based on scope and complexity. A landing page or brand identity may take 2-4 weeks, while full-stack web applications typically require 2-4 months. We provide detailed timelines during our discovery phase.'
    },
    {
      q: 'Do you offer ongoing support and maintenance?',
      a: 'Absolutely. We offer flexible retainer packages that include priority support, performance monitoring, feature updates, and regular security patches. Most of our clients become long-term partners.'
    },
    {
      q: 'What technologies do you work with?',
      a: 'We\'re technology-agnostic and choose the best stack for each project. Our core expertise includes React, Next.js, Node.js, Python, AWS, and modern mobile frameworks. We also have deep expertise in AI/ML integration.'
    },
    {
      q: 'Can you help with both design and development?',
      a: 'Yes! We\'re a full-service agency. Our team includes UI/UX designers, full-stack engineers, DevOps specialists, and marketing strategists. We handle everything from initial concept to post-launch optimization.'
    },
  ];

  return (
    <Section id="faq" className="bg-space-800/30">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <SectionTitle badge="FAQ" title="Questions & Answers" />
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden">
                <button className="w-full p-5 flex items-center justify-between text-left" data-hover="true"
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                  <span className="font-medium text-white pr-4">{faq.q}</span>
                  <ChevronDown size={20}
                    className={`text-cyan-400 transition-transform duration-300 flex-shrink-0 ${openIdx === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openIdx === i ? 'max-h-60 pb-5' : 'max-h-0'}`}>
                  <p className="px-5 text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Robot peeking */}
        <div className="hidden lg:flex items-center justify-center relative">
          <div className="relative">
            <RobotMascot size={200} />
            {/* Speech bubble */}
            <div className="absolute -top-4 -right-8 glass-card px-4 py-2 rounded-xl text-sm text-cyan-300 font-medium animate-bob"
              style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <MessageSquare size={14} /> Got questions?
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  CTA / CONTACT SECTION
// ═══════════════════════════════════════════════════════════════

function CTASection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [flying, setFlying] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFlying(true);
    setTimeout(() => {
      setSent(true);
      setFlying(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <Section id="contact" className="bg-space-800/50">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionTitle badge="Contact" title="Ready for Liftoff?" />
          <p className="text-slate-400 text-lg mb-8 text-left">
            Whether you have a fully formed idea or just a spark of inspiration, we're ready to help you defy gravity.
            Drop us a message and let's create something extraordinary together.
          </p>

          <div className="space-y-4">
            {[
              { icon: Mail, label: 'hello@fulfilledge.com' },
              { icon: Phone, label: '+251710515131' },
              { icon: MapPin, label: 'Addis Ababa, Ethiopia' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 text-slate-300 group" data-hover="true">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20
                  flex items-center justify-center group-hover:border-cyan-500/40 transition-all">
                  <item.icon size={18} className="text-cyan-400" />
                </div>
                <span className="group-hover:text-cyan-300 transition-colors">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <PaperAirplane flying={flying} />
          </div>
        </div>

        {/* Contact Form */}
        <GlassCard className="p-8">
          {sent ? (
            <div className="text-center py-12 animate-scale-in">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-slate-400">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Name</label>
                <input type="text" required value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500
                    focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                  placeholder="John Doe" id="contact-name" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Email</label>
                <input type="email" required value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500
                    focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                  placeholder="john@example.com" id="contact-email" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Message</label>
                <textarea required rows="4" value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500
                    focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none"
                  placeholder="Tell us about your project..." id="contact-message" />
              </div>
              <button type="submit" className="neon-btn w-full text-base py-4" data-hover="true">
                <span className="flex items-center justify-center gap-2"><Send size={18} /> Send Message</span>
              </button>
            </form>
          )}
        </GlassCard>
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  FOOTER
// ═══════════════════════════════════════════════════════════════

function Footer({ setPage, setLegalModal }) {
  const columns = [
    {
      title: 'Services',
      links: ['SEO & Growth', 'UI/UX Design', 'Web Development', 'Mobile Apps', 'Custom Software', 'Digital Marketing'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Our Team', 'Careers', 'Blog', 'Press Kit', 'Contact'],
    },
    {
      title: 'Resources',
      links: ['Case Studies', 'Documentation', 'API Reference', 'Community', 'Newsletter', 'Support'],
    },
  ];

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 px-4 md:px-8 bg-space-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden" style={{ background: '#0B0F19' }}>
                <img src="/fulfilledge/logo.png" alt="Fulfilledge" className="w-full h-full object-contain" style={{ mixBlendMode: 'multiply' }} />
              </div>
              <span className="font-display font-bold text-xl">Fulfill<span className="neon-text">edge</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-6">
              Crafting weightless digital experiences that elevate brands beyond the ordinary. The Modern Approach to modern digital agency.
            </p>
            <div className="flex gap-3">
              <a href="https://twitter.com/fulfilledge" target="_blank" rel="noreferrer" data-hover="true" className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                <Twitter size={16} />
              </a>
              <a href="https://linkedin.com/company/fulfilledge" target="_blank" rel="noreferrer" data-hover="true" className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                <Linkedin size={16} />
              </a>
              <a href="https://github.com/fulfilledge" target="_blank" rel="noreferrer" data-hover="true" className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                <Github size={16} />
              </a>
              <a href="https://dribbble.com/fulfilledge" target="_blank" rel="noreferrer" data-hover="true" className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                <Dribbble size={16} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-white text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => {
                  const handleLinkClick = (e) => {
                    e.preventDefault();
                    const routeMap = { 'Our Team': 'team', 'Careers': 'careers', 'Newsletter': 'newsletter', 'Press Kit': 'presskit' };
                    if (routeMap[link]) { setPage(routeMap[link]); return; }
                    if (link === 'Contact' || link === 'About Us') setPage('home'); 
                  };
                  return (
                    <li key={link}>
                      <a href="#" onClick={handleLinkClick} className="text-slate-500 text-sm hover:text-cyan-400 transition-colors" data-hover="true">{link}</a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">© 2025 Fulfilledge. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setLegalModal && setLegalModal({ open: true, type: 'privacy' })} className="text-slate-600 text-xs hover:text-cyan-400 transition-colors" data-hover="true">Privacy</button>
            <button onClick={() => setLegalModal && setLegalModal({ open: true, type: 'terms' })} className="text-slate-600 text-xs hover:text-cyan-400 transition-colors" data-hover="true">Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  LEGAL MODAL — Privacy Policy & Terms of Service
// ═══════════════════════════════════════════════════════════════

function LegalModal({ open, type, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto animate-scale-in glass-card p-6 md:p-10 border border-cyan-500/20 shadow-[0_0_50px_rgba(34,211,238,0.05)]" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors" data-hover="true">
          <XCircle size={24} />
        </button>
        <h2 className="text-3xl font-display font-bold text-white mb-6">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        </h2>
        <div className="text-slate-300 space-y-4 text-sm md:text-base leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p><strong className="text-cyan-400">Last Updated:</strong> April 2026</p>
              <p>At Fulfilledge, your privacy is a top priority. We collect minimal data required to provide our weightless digital experiences. Any personal information shared with us through our contact forms or admin portal is strictly protected and never sold to third parties.</p>
              <p>We utilize standard analytics to understand website traffic, but we respect Do Not Track requests. If you have any concerns regarding how your data is handled, please contact us directly.</p>
            </>
          ) : (
            <>
              <p><strong className="text-cyan-400">Last Updated:</strong> April 2026</p>
              <p>Welcome to Fulfilledge. By accessing our website and utilizing our services, you agree to comply with our Terms of Service. All content on this site, including designs, text, and graphics, is the intellectual property of Fulfilledge.</p>
              <p>Our project deliverables and specific terms of engagement will be outlined in individualized client contracts. Fulfilledge reserves the right to update these terms at any time.</p>
            </>
          )}
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
          <button onClick={onClose} className="neon-btn px-6 py-2.5 text-sm" data-hover="true">Understood</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  APPLY MODAL
// ═══════════════════════════════════════════════════════════════

function ApplyModal({ open, onClose, dispatch, jobTitle }) {
  const [formData, setFormData] = useState({ name: '', email: '', coverLetter: '', cvFile: null });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) { setSent(false); setFormData({ name: '', email: '', coverLetter: '', cvFile: null }); }
  }, [open]);

  if (!open) return null;

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, cvFile: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_JOB_APPLICATION',
      payload: {
        applicantName: formData.name,
        email: formData.email,
        jobTitle: jobTitle,
        coverLetter: formData.coverLetter,
        cvFile: formData.cvFile
      }
    });
    setSent(true);
    setTimeout(onClose, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4" style={{ backdropFilter: 'blur(12px)', backgroundColor: 'rgba(11, 15, 25, 0.8)' }}>
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-lg z-10 animate-scale-in">
        <GlassCard className="p-8 border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
          </div>

          {sent ? (
            <div className="text-center py-12 animate-scale-in">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-white mb-2">Application Received</h3>
              <p className="text-slate-400">We'll review your profile and get back to you shortly.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center"><Briefcase size={20} className="text-cyan-400" /></div>
                <div><h3 className="font-display text-xl font-bold text-white">Apply for {jobTitle}</h3><p className="text-slate-400 text-sm">Join the Anti-Gravity era.</p></div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all text-sm" placeholder="Your Name" /></div>
                  <div><input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all text-sm" placeholder="Email Address" /></div>
                </div>
                <textarea required rows="4" value={formData.coverLetter} onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all text-sm resize-none" placeholder="Cover Letter - Tell us why you're a great fit..." />
                <div>
                  <label className="text-sm text-slate-400 mb-2 block font-medium">Upload CV (PDF, DOCX)</label>
                  <input type="file" required onChange={handleFile} className="w-full text-slate-400 text-sm file:cursor-pointer file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border file:border-white/10 file:text-xs file:font-semibold file:bg-white/5 file:text-cyan-400 hover:file:border-cyan-500/50 hover:file:bg-cyan-500/10 transition-all focus:outline-none" />
                </div>
                <button type="submit" className="neon-btn w-full py-3.5 text-sm" data-hover="true"><span className="flex items-center justify-center gap-2"><Send size={16} /> Submit Application</span></button>
              </form>
            </>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  PROJECT MODAL — Floating lead form
// ═══════════════════════════════════════════════════════════════

function ProjectModal({ open, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', description: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); onClose(); setFormData({ name: '', email: '', company: '', description: '' }); }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <GlassCard className="p-8 border border-cyan-500/20 neon-glow">
          <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors" data-hover="true">
            <XCircle size={24} />
          </button>

          {submitted ? (
            <div className="text-center py-8 animate-scale-in">
              <CheckCircle size={56} className="text-green-400 mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-white mb-2">Application Received!</h3>
              <p className="text-slate-400">We'll craft your personalized proposal within 24 hours.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30
                  flex items-center justify-center">
                  <Rocket size={20} className="text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Start Your Project</h3>
                  <p className="text-slate-400 text-sm">Tell us about your vision</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input type="text" required value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500
                        focus:outline-none focus:border-cyan-500/50 transition-all text-sm"
                      placeholder="Your Name" id="modal-name" />
                  </div>
                  <div>
                    <input type="email" required value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500
                        focus:outline-none focus:border-cyan-500/50 transition-all text-sm"
                      placeholder="Email" id="modal-email" />
                  </div>
                </div>
                <input type="text" value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500
                    focus:outline-none focus:border-cyan-500/50 transition-all text-sm"
                  placeholder="Company Name (optional)" id="modal-company" />
                <textarea required rows="3" value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500
                    focus:outline-none focus:border-cyan-500/50 transition-all text-sm resize-none"
                  placeholder="Describe your project vision..." id="modal-description" />
                <button type="submit" className="neon-btn w-full py-3.5 text-sm" data-hover="true">
                  <span className="flex items-center justify-center gap-2"><Send size={16} /> Submit Application</span>
                </button>
              </form>
            </>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  PORTFOLIO VIEW — Full SPA page
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// ██  DETAIL VIEW (Blogs & Projects)
// ═══════════════════════════════════════════════════════════════

function DetailView({ item, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [item]);

  if (!item) return null;
  const isProject = item.type === 'project';
  const data = item.data;

  // Generic fallback image if none provided
  const placeholderImage = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop';
  const displayImage = data.image || placeholderImage;

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-5xl mx-auto min-h-screen animate-fade-in relative z-40">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors group" data-hover="true">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6">
          <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{data.category || 'Uncategorized'}</span>
          {data.readTime && <span className="text-slate-400 text-sm flex items-center gap-2"><Clock size={16} /> {data.readTime}</span>}
          {data.date && <span className="text-slate-400 text-sm flex items-center gap-2"><Calendar size={16} /> {data.date}</span>}
          {data.year && <span className="text-slate-400 text-sm flex items-center gap-2"><Calendar size={16} /> {data.year}</span>}
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-black text-white leading-tight mb-6">{data.title || data.name}</h1>
      </div>

      {/* Featured Image */}
      <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.05)] mb-16 border border-white/10 relative group">
        <div className="absolute inset-0 bg-gradient-to-t from-space-900/40 to-transparent z-10 mix-blend-overlay" />
        <img src={displayImage} alt={data.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
      </div>

      {/* Content grid for projects */}
      {isProject && (
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2 space-y-8">
            <div className="glass-card p-8 rounded-2xl border-white/5">
              <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-3"><Terminal size={24} className="text-cyan-400" /> Project Overview</h3>
              <p className="text-slate-300 leading-relaxed text-lg">{data.description || 'No description provided.'}</p>
            </div>

            {data.results && (
              <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-cyan-500/20 shadow-[0_0_30px_rgba(34,211,238,0.1)]">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="text-cyan-400" size={28} />
                  <h4 className="font-display text-xl font-bold text-white">Impact & Results</h4>
                </div>
                <p className="text-cyan-100 text-xl font-medium tracking-wide">{data.results}</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 rounded-2xl border-white/5">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Client</h4>
              <p className="font-display font-bold text-white text-xl">{data.client || 'Internal'}</p>
            </div>
            <div className="glass-card p-6 rounded-2xl border-white/5">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {data.tags && data.tags.map(t => (
                  <span key={t} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 font-mono">{t}</span>
                ))}
              </div>
            </div>
            <button onClick={onBack} className="neon-btn w-full py-4 mt-4" data-hover="true">
              <span className="flex items-center justify-center gap-2"><ArrowLeft size={18} /> Exit Project View</span>
            </button>
          </div>
        </div>
      )}

      {/* Content for Blogs */}
      {!isProject && (
        <div className="glass-card p-8 md:p-14 rounded-3xl border-white/5 mx-auto max-w-4xl">
          <p className="text-2xl text-cyan-300 font-light leading-relaxed mb-10 border-b border-white/10 pb-8">{data.excerpt || 'No excerpt available.'}</p>

          <div className="space-y-6">
            <p className="text-lg text-slate-400 leading-relaxed">
              This is a premium detailed view of the insight. In a full production environment, this space would be populated with rich text content generated from your headless CMS, rendering full HTML or Markdown natively.
            </p>

            <h3 className="text-2xl font-bold text-white mt-12 mb-6">The Philosophy</h3>
            <p className="text-lg text-slate-400 leading-relaxed">
              Our agency focuses on weightless digital experiences, ensuring that every piece of content loads blazing fast and looks spectacular on all devices.
            </p>

            <blockquote className="border-l-4 border-cyan-400 pl-8 my-12 relative py-2">
              <div className="absolute -left-3 top-0 bottom-0 w-1 bg-cyan-400 blur-sm brightness-150" />
              <p className="text-3xl font-light italic text-white leading-relaxed m-0">
                "Design is not just what it looks like and feels like. Design is how it works — especially in a gravity-free digital cosmos."
              </p>
            </blockquote>

            <h3 className="text-2xl font-bold text-white mt-12 mb-6">Next-Generation Routing</h3>
            <p className="text-lg text-slate-400 leading-relaxed">
              We've implemented next-generation SPA routing to make reading our insights an absolute joy. Notice how the page transition felt instantaneous? That's the power of localized React architecture combined with dynamic component rendering. No pageloading required.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function PortfolioView({ projects, setPage, onOpenDetail }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back button */}
        <button onClick={() => setPage('home')} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors" data-hover="true">
          <ChevronRight size={16} className="rotate-180" /> Back to Home
        </button>

        <SectionTitle badge="Portfolio" title="Our Work" subtitle="Every project is a mission — here are our greatest launches" />

        {/* Filter bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button key={cat} data-hover="true"
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
                ${filter === cat
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                  : 'glass-card text-slate-300 hover:border-cyan-500/30 hover:text-cyan-300'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <GlassCard key={project.id} className="overflow-hidden group cursor-pointer" onClick={() => onOpenDetail && onOpenDetail(project)}>
              <div className="h-52 overflow-hidden relative">
                <img src={project.image} alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-space-900 via-space-900/20 to-transparent" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium
                  bg-blue-500/20 border border-blue-500/30 text-cyan-300 backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="absolute bottom-3 right-3 text-xs text-slate-400">{project.year}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags && project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/5 border border-white/5 text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-xs text-slate-500">{project.client}</span>
                  <span className="text-xs text-green-400 font-medium">{project.results}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  TEAM VIEW
// ═══════════════════════════════════════════════════════════════

function TeamView({ team, setPage }) {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => setPage('home')} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors" data-hover="true">
          <ChevronRight size={16} className="rotate-180" /> Back to Home
        </button>
        <SectionTitle badge="The Minds Behind The Magic" title="Meet Our Team" subtitle="The people crafting weightless digital experiences every single day." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map(member => (
            <GlassCard key={member.id} className="text-center p-8 group overflow-hidden relative">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-cyan-500/30 mb-6 group-hover:scale-110 transition-transform duration-500">
                <img src={member.avatar || 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop'} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">{member.name}</h3>
              <p className="text-cyan-400/80 text-sm font-medium mb-4 uppercase tracking-widest">{member.role}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  CAREERS VIEW
// ═══════════════════════════════════════════════════════════════

function CareersView({ careers, setPage, setApplyModal }) {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
         <button onClick={() => setPage('home')} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors" data-hover="true">
          <ChevronRight size={16} className="rotate-180" /> Back to Home
        </button>
        <SectionTitle badge="Join The Mission" title="Open Positions" subtitle="Help us build the next generation of premium, high-performance web applications." />
        <div className="space-y-4">
          {careers.map(job => (
            <GlassCard key={job.id} className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-cyan-500/30 transition-colors">
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{job.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4">
                  <span className="flex items-center gap-1"><Briefcase size={14}/> {job.department}</span>
                  <span className="flex items-center gap-1"><MapPin size={14}/> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={14}/> {job.type}</span>
                </div>
                <p className="text-slate-500 text-sm max-w-2xl">{job.description}</p>
              </div>
              <button className="neon-btn py-3 px-6 whitespace-nowrap" onClick={() => setApplyModal({ open: true, jobTitle: job.title })} data-hover="true">Apply Now</button>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  NEWSLETTER VIEW
// ═══════════════════════════════════════════════════════════════

function NewsletterView({ dispatch, setPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (!email) return;
    dispatch({ type: 'ADD_NEWSLETTER_SUBSCRIBER', payload: { email, date: new Date().toLocaleDateString() } });
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => setPage('home')} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors" data-hover="true">
          <ChevronRight size={16} className="rotate-180" /> Back to Home
        </button>
        <SectionTitle badge="Stay Updated" title="The Anti-Gravity Newsletter" subtitle="Insights on advanced React engineering, motion design, and scalable architectures." />
        
        <GlassCard className="p-8 mb-16 text-center border-cyan-500/30 animate-pulse-slow relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          {subscribed ? (
            <div className="py-8 relative z-10 animate-scale-in">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-white mb-2">Subscribed!</h3>
              <p className="text-slate-400">You're on the list.</p>
            </div>
          ) : (
            <>
              <Mail size={48} className="mx-auto text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Subscribe to our dispatch</h3>
              <p className="text-slate-400 mb-6 max-w-md mx-auto relative z-10">Get one high-quality email a month. No spam, only signal.</p>
              <div className="flex max-w-md mx-auto gap-2 relative z-10">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" className="flex-1 px-4 py-3 rounded-xl bg-[#0B0F19]/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 backdrop-blur-sm" />
                <button onClick={handleSubscribe} className="neon-btn flex-shrink-0" data-hover="true">Subscribe</button>
              </div>
            </>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  PRESSKIT VIEW
// ═══════════════════════════════════════════════════════════════

function PresskitView({ presskit, setPage }) {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => setPage('home')} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors" data-hover="true">
          <ChevronRight size={16} className="rotate-180" /> Back to Home
        </button>
        <SectionTitle badge="Official Brand Assets" title="Press Kit & Media" subtitle="Logos, guidelines, and visual assets for press and partnerships." />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {presskit.map(asset => (
            <GlassCard key={asset.id} className="p-6 flex items-start gap-4 hover:border-cyan-500/30 transition-colors cursor-pointer group" data-hover="true">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-400 group-hover:scale-110 transition-transform">
                <Link2 size={20} />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">{asset.assetName}</h3>
                <span className="inline-block px-2 py-0.5 rounded text-[10px] uppercase font-semibold bg-white/5 text-slate-400 mb-2">{asset.type}</span>
                <p className="text-slate-500 text-sm leading-relaxed">{asset.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  ADMIN DASHBOARD — Full CRUD for Projects/Blogs/Testimonials

// ═══════════════════════════════════════════════════════════════

function AdminDashboard({ state, dispatch, setPage }) {
  const handleImageUpload = (e, field, isEdit) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isEdit) {
          setEditForm(prev => ({ ...prev, [field]: reader.result }));
        } else {
          setAddForm(prev => ({ ...prev, [field]: reader.result }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const [activeTab, setActiveTab] = useState('projects');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({});

  const tabs = [
    { key: 'projects', label: 'Projects', icon: Briefcase, count: state.projects.length },
    { key: 'blogs', label: 'Blog Posts', icon: FileText, count: state.blogs.length },
    { key: 'testimonials', label: 'Testimonials', icon: MessageSquare, count: state.testimonials.length },
    { key: 'team', label: 'Team', icon: Users, count: state.team.length },
    { key: 'careers', label: 'Careers', icon: Target, count: state.careers.length },
    { key: 'newsletterSubscribers', label: 'Subscribers', icon: Mail, count: state.newsletterSubscribers.length },
    { key: 'jobApplications', label: 'Applications', icon: Layers, count: state.jobApplications.length },
    { key: 'presskit', label: 'Press Kit', icon: Link2, count: state.presskit.length },
  ];

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({ 
      ...item,
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags
    });
  };

  const saveEdit = () => {
    const typeMap = { projects: 'UPDATE_PROJECT', blogs: 'UPDATE_BLOG', testimonials: 'UPDATE_TESTIMONIAL', team: 'UPDATE_TEAM', careers: 'UPDATE_CAREER', newsletterSubscribers: 'UPDATE_NEWSLETTER_SUBSCRIBER', jobApplications: 'UPDATE_JOB_APPLICATION', presskit: 'UPDATE_PRESSKIT' };
    const payload = { ...editForm };
    if (payload.tags && typeof payload.tags === 'string') {
      payload.tags = payload.tags.split(',').map(t => t.trim()).filter(Boolean);
    }
    dispatch({ type: typeMap[activeTab], payload });
    setEditingId(null);
    setEditForm({});
  };

  const deleteItem = (id) => {
    const typeMap = { projects: 'DELETE_PROJECT', blogs: 'DELETE_BLOG', testimonials: 'DELETE_TESTIMONIAL', team: 'DELETE_TEAM', careers: 'DELETE_CAREER', newsletterSubscribers: 'DELETE_NEWSLETTER_SUBSCRIBER', jobApplications: 'DELETE_JOB_APPLICATION', presskit: 'DELETE_PRESSKIT' };
    dispatch({ type: typeMap[activeTab], payload: id });
  };

  const addItem = () => {
    const typeMap = { projects: 'ADD_PROJECT', blogs: 'ADD_BLOG', testimonials: 'ADD_TESTIMONIAL', team: 'ADD_TEAM', careers: 'ADD_CAREER', newsletterSubscribers: 'ADD_NEWSLETTER_SUBSCRIBER', jobApplications: 'ADD_JOB_APPLICATION', presskit: 'ADD_PRESSKIT' };
    const payload = { ...addForm };
    if (payload.tags && typeof payload.tags === 'string') {
      payload.tags = payload.tags.split(',').map(t => t.trim()).filter(Boolean);
    }
    dispatch({ type: typeMap[activeTab], payload });
    setShowAddForm(false);
    setAddForm({});
  };

  const getFields = () => {
    switch (activeTab) {
      case 'projects': return ['title', 'image', 'description', 'category', 'client', 'year', 'results', 'tags'];
      case 'blogs': return ['title', 'image', 'excerpt', 'description', 'category', 'readTime', 'date'];
      case 'testimonials': return ['name', 'avatar', 'role', 'quote', 'rating'];
      case 'team': return ['name', 'avatar', 'role', 'bio'];
      case 'careers': return ['title', 'department', 'location', 'type', 'description'];
      case 'newsletterSubscribers': return ['email', 'date'];
      case 'jobApplications': return ['applicantName', 'email', 'jobTitle', 'coverLetter', 'cvFile'];
      case 'presskit': return ['assetName', 'type', 'description', 'fileLink'];
      default: return [];
    }
  };

  const items = state[activeTab];
  const fields = getFields();

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back */}
        <button onClick={() => setPage('home')} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors" data-hover="true">
          <ChevronRight size={16} className="rotate-180" /> Back to Site
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30
            flex items-center justify-center">
            <Settings size={24} className="text-cyan-400" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 text-sm">Manage your content in real-time</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button key={tab.key} data-hover="true"
              onClick={() => { setActiveTab(tab.key); setEditingId(null); setShowAddForm(false); }}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap
                ${activeTab === tab.key
                  ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-cyan-500/30 text-cyan-300'
                  : 'glass-card text-slate-400 hover:text-white'}`}>
              <tab.icon size={16} />
              {tab.label}
              <span className="ml-1 px-2 py-0.5 rounded-full text-xs bg-white/5">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Add button */}
        <button data-hover="true"
          onClick={() => { setShowAddForm(!showAddForm); setEditingId(null); setAddForm({}); }}
          className="neon-btn mb-6 text-sm">
          <span className="flex items-center gap-2"><Plus size={16} /> Add {activeTab.slice(0, -1)}</span>
        </button>

        {/* Add Form */}
        {showAddForm && (
          <GlassCard className="p-6 mb-6 border border-cyan-500/20 animate-scale-in">
            <h3 className="font-display text-lg font-bold text-white mb-4">Add New {activeTab.slice(0, -1)}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div key={field}>
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 block">
                    {field} {field === 'tags' && <span className="text-[10px] lowercase text-cyan-400/50 float-right mt-0.5">(comma separated)</span>}
                  </label>
                  {field === 'description' || field === 'excerpt' || field === 'quote' ? (
                    <textarea rows="3" value={addForm[field] || ''}
                      onChange={(e) => setAddForm({ ...addForm, [field]: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm
                        focus:outline-none focus:border-cyan-500/50 transition-all resize-none"
                      placeholder={field} />
                  ) : field === 'image' || field === 'avatar' ? (
                    <div className="flex flex-col gap-2">
                      {addForm[field] && typeof addForm[field] === 'string' && <img src={addForm[field]} alt="preview" className="w-16 h-16 object-cover rounded-lg border border-white/10" />}
                      <input type="file" accept="image/*"
                        onChange={(e) => handleImageUpload(e, field, false)}
                        className="w-full text-slate-400 text-sm file:cursor-pointer file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-white/10 file:text-xs file:font-semibold file:bg-white/5 file:text-cyan-400 hover:file:border-cyan-500/50 hover:file:bg-cyan-500/10 transition-all focus:outline-none" />
                    </div>
                  ) : (
                    <input type={field === 'rating' ? 'number' : 'text'} value={addForm[field] || ''}
                      onChange={(e) => setAddForm({ ...addForm, [field]: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm
                        focus:outline-none focus:border-cyan-500/50 transition-all"
                      placeholder={field} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={addItem} className="neon-btn text-sm" data-hover="true">
                <span className="flex items-center gap-2"><Save size={14} /> Save</span>
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 rounded-lg border border-white/10 text-slate-400 hover:text-white text-sm transition-colors" data-hover="true">
                Cancel
              </button>
            </div>
          </GlassCard>
        )}

        {/* Items list */}
        <div className="space-y-4">
          {items.map((item) => (
            <GlassCard key={item.id} className="p-5">
              {editingId === item.id ? (
                <div>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    {fields.map((field) => (
                      <div key={field}>
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 block">
                          {field} {field === 'tags' && <span className="text-[10px] lowercase text-cyan-400/50 float-right mt-0.5">(comma separated)</span>}
                        </label>
                        {field === 'description' || field === 'excerpt' || field === 'quote' ? (
                          <textarea rows="3" value={editForm[field] || ''}
                            onChange={(e) => setEditForm({ ...editForm, [field]: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm
                              focus:outline-none focus:border-cyan-500/50 transition-all resize-none" />
                        ) : field === 'image' || field === 'avatar' ? (
                          <div className="flex flex-col gap-2">
                            {editForm[field] && typeof editForm[field] === 'string' && <img src={editForm[field]} alt="preview" className="w-16 h-16 object-cover rounded-lg border border-white/10" />}
                            <input type="file" accept="image/*"
                              onChange={(e) => handleImageUpload(e, field, true)}
                              className="w-full text-slate-400 text-sm file:cursor-pointer file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-white/10 file:text-xs file:font-semibold file:bg-white/5 file:text-cyan-400 hover:file:border-cyan-500/50 hover:file:bg-cyan-500/10 transition-all focus:outline-none" />
                          </div>
                        ) : (
                          <input type={field === 'rating' ? 'number' : 'text'} value={editForm[field] || ''}
                            onChange={(e) => setEditForm({ ...editForm, [field]: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm
                              focus:outline-none focus:border-cyan-500/50 transition-all" />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={saveEdit} className="neon-btn text-sm" data-hover="true">
                      <span className="flex items-center gap-2"><Save size={14} /> Save Changes</span>
                    </button>
                    <button onClick={() => setEditingId(null)} className="px-4 py-2 rounded-lg border border-white/10 text-slate-400 hover:text-white text-sm transition-colors" data-hover="true">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-white text-lg truncate">{item.title || item.name}</h4>
                    <p className="text-slate-400 text-sm mt-1 line-clamp-2">{item.description || item.excerpt || item.quote}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {item.category && <span className="px-2 py-0.5 rounded text-xs bg-blue-500/10 text-cyan-400">{item.category}</span>}
                      {item.client && <span className="px-2 py-0.5 rounded text-xs bg-white/5 text-slate-400">{item.client}</span>}
                      {item.role && <span className="px-2 py-0.5 rounded text-xs bg-white/5 text-slate-400">{item.role}</span>}
                      {item.rating && <span className="px-2 py-0.5 rounded text-xs bg-yellow-500/10 text-yellow-400">★ {item.rating}</span>}
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => startEdit(item)} title="Edit"
                      className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center
                        text-blue-400 hover:bg-blue-500/20 transition-all" data-hover="true">
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => deleteItem(item.id)} title="Delete"
                      className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center
                        text-red-400 hover:bg-red-500/20 transition-all" data-hover="true">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  SCROLL-TO-TOP BUTTON
// ═══════════════════════════════════════════════════════════════

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  if (!visible) return null;

  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl neon-btn flex items-center justify-center animate-bob" data-hover="true">
      <span className="relative z-10"><ArrowUp size={20} /></span>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════
// ██  APP ROOT — Router + State + Everything
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// ██  LOGIN SCREEN
// ═══════════════════════════════════════════════════════════════

function LoginScreen({ onLogin, setPage }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-space-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <button onClick={() => setPage('home')} className="mb-8 text-slate-400 flex items-center gap-2 hover:text-white transition-colors" data-hover="true">
          <ArrowLeft size={16} /> Back to Website
        </button>

        <div className="glass-card p-8 rounded-2xl border border-white/10 shadow-2xl shadow-cyan-500/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400" />
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#0B0F19]/50 rounded-2xl mx-auto mb-4 border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.1)]">
              <Lock size={28} className="text-cyan-400" />
            </div>
            <h2 className="text-2xl font-display font-bold text-white mb-2">Admin Access</h2>
            <p className="text-slate-400 text-sm">Authorized personnel only</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Passcode</label>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-[#0B0F19]/50 border ${error ? 'border-red-500/50' : 'border-white/10'} rounded-xl py-4 px-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors`}
                  placeholder="••••••••"
                  data-hover="true"
                />
              </div>
              {error && <p className="text-red-400 text-xs mt-2 transition-opacity">Access denied. Invalid passcode.</p>}
            </div>

            <button type="submit" className="neon-btn w-full py-4 text-lg mt-2" data-hover="true">
              <span className="flex items-center justify-center gap-2">Authenticate <ArrowRight size={18} /></span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const getInitialPage = () => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path.includes('/admin') || hash.includes('/admin') || hash === '#admin') return 'admin';
    if (path.includes('/portfolio') || hash.includes('/portfolio') || hash === '#portfolio') return 'portfolio';
    if (path.includes('/team') || hash.includes('/team') || hash === '#team') return 'team';
    if (path.includes('/careers') || hash.includes('/careers') || hash === '#careers') return 'careers';
    if (path.includes('/newsletter') || hash.includes('/newsletter') || hash === '#newsletter') return 'newsletter';
    if (path.includes('/presskit') || hash.includes('/presskit') || hash === '#presskit') return 'presskit';
    return 'home';
  };

  const [currentPage, _setPage] = useState(getInitialPage);
  const [modalOpen, setModalOpen] = useState(false);
  const [applyModal, setApplyModal] = useState({ open: false, jobTitle: null });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeDetail, setActiveDetail] = useState(null);
  const [legalModal, setLegalModal] = useState({ open: false, type: 'privacy' });

  const setPage = (page) => {
    _setPage(page);
    window.history.pushState({}, '', page === 'home' ? '/' : `/${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => _setPage(getInitialPage());
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  useEffect(() => {
    const titles = {
      home: 'Fulfilledge | Premium Digital Agency',
      portfolio: 'Our Work | Fulfilledge',
      admin: 'Admin Dashboard | Fulfilledge',
      team: 'Our Team | Fulfilledge',
      careers: 'Careers | Fulfilledge',
      newsletter: 'Newsletter | Fulfilledge',
      presskit: 'Press Kit | Fulfilledge',
    };
    document.title = activeDetail ? `${activeDetail.data?.title || activeDetail.data?.name || "View"} | Fulfilledge` : (titles[currentPage] || 'Fulfilledge');

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = activeDetail ? (activeDetail.data?.description || activeDetail.data?.excerpt || 'Premium digital agency experiences.') : 'Weightless digital experiences that elevate your brand beyond the ordinary.';
  }, [currentPage, activeDetail]);

  return (
    <div className="relative min-h-screen bg-space-900 text-slate-100 font-sans overflow-x-hidden">
      <CustomCursor />

      <Header currentPage={currentPage} setPage={setPage} />

      {activeDetail ? (
        <DetailView item={activeDetail} onBack={() => setActiveDetail(null)} />
      ) : (
        <>
          {currentPage === 'home' && (
            <>
              <HeroSection setPage={setPage} setModalOpen={setModalOpen} />
              <StatsStrip />
              <JourneySection />
              <ServicesGrid />
              <TechStack />
              <AboutSection />
              <TestimonialsSection testimonials={state.testimonials} />
              <InsightsSection blogs={state.blogs} onOpenDetail={(b) => setActiveDetail({ type: 'blog', data: b })} />
              <FAQSection />
              <CTASection />
              <Footer setPage={setPage} setLegalModal={setLegalModal} />
            </>
          )}

          {currentPage === 'portfolio' && (
            <>
              <PortfolioView projects={state.projects} setPage={setPage} onOpenDetail={(p) => setActiveDetail({ type: 'project', data: p })} />
              <Footer setPage={setPage} setLegalModal={setLegalModal} />
            </>
          )}

          {currentPage === 'team' && (
            <>
              <TeamView team={state.team} setPage={setPage} />
              <Footer setPage={setPage} setLegalModal={setLegalModal} />
            </>
          )}

          {currentPage === 'careers' && (
            <>
              <CareersView careers={state.careers} setPage={setPage} setApplyModal={setApplyModal} />
              <Footer setPage={setPage} setLegalModal={setLegalModal} />
            </>
          )}

          {currentPage === 'newsletter' && (
            <>
              <NewsletterView dispatch={dispatch} setPage={setPage} />
              <Footer setPage={setPage} setLegalModal={setLegalModal} />
            </>
          )}

          {currentPage === 'presskit' && (
            <>
              <PresskitView presskit={state.presskit} setPage={setPage} />
              <Footer setPage={setPage} setLegalModal={setLegalModal} />
            </>
          )}
        </>
      )}

      {currentPage === 'admin' && (
        isAuthenticated ? (
          <AdminDashboard state={state} dispatch={dispatch} setPage={setPage} />
        ) : (
          <LoginScreen onLogin={() => setIsAuthenticated(true)} setPage={setPage} />
        )
      )}

      <ProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <ApplyModal open={applyModal.open} jobTitle={applyModal.jobTitle} onClose={() => setApplyModal({ open: false, jobTitle: null })} dispatch={dispatch} />
      <LegalModal open={legalModal.open} type={legalModal.type} onClose={() => setLegalModal({ ...legalModal, open: false })} />
      <ScrollToTop />
    </div>
  );
}
