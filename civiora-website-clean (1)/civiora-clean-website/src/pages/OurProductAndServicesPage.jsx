import {
  ArrowRight,
  GraduationCap,
  Landmark,
  BookOpen,
  Sun,
  Users,
  Clock,
  Layers,
  CheckCircle2,
  Building2,
  Briefcase,
  Cpu,
  Compass,
  CalendarClock,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/effects/SpotlightCard';
import WaveCanvas from '../components/effects/WaveCanvas';
import AmbientShapes from '../components/effects/AmbientShapes';
import heroSectionImg from '../assets/our-product-and-services-hero.jpg';
import schoolsCardImg from '../assets/selected-client-images/H03-Schools-card.webp';
import collegesCardImg from '../assets/selected-client-images/H04-Colleges-card-Undergraduate-students.webp';

const SCHOOL_PROGRAMMES = [
  {
    icon: Users,
    badge: 'Timetable-Integrated',
    title: 'Curriculum-Integrated Leadership Programme',
    summary:
      'Scheduled within the school timetable for all students in participating classes, helping students rotate team roles, lead group discussions and explain and present decisions.',
    fields: [
      { label: 'Eligible classes', value: 'Classes 6–9 and 11–12' },
      { label: 'Participation format', value: 'Scheduled within the school timetable for all students in participating classes' },
      { label: 'Student activities', value: 'Rotating team roles, structured group discussions and team presentations' },
      { label: 'Deliverables', value: 'Guided group challenges where students plan, present and review how they worked together' },
    ],
  },
  {
    icon: BookOpen,
    badge: 'Optional Foundation',
    title: 'UPSC CSE & Other Government Examinations Foundation',
    summary:
      'An optional enrichment track introducing students to current affairs, public institutions and government career pathways through age-appropriate classroom activities.',
    fields: [
      { label: 'Eligible classes', value: 'Confirmed by format with the participating school' },
      { label: 'Participation format', value: 'Optional enrolment alongside regular school academics' },
      { label: 'Student activities', value: 'Age-appropriate discussions on current affairs, public institutions and public-service roles' },
      { label: 'Deliverables', value: 'Structured exploration connecting civic life and public service with classroom learning' },
    ],
  },
  {
    icon: Sun,
    badge: 'Holiday Programme',
    title: 'Leadership Summer Camp',
    summary:
      'A project-based holiday programme organised into Junior and Senior groups with Core and Extended participation options.',
    fields: [
      { label: 'Eligible classes', value: 'Junior and Senior student groups' },
      { label: 'Participation format', value: 'Project-based holiday programme offered in Core and Extended options' },
      { label: 'Student activities', value: 'Team-based planning, collaborative problem-solving and student presentations' },
      { label: 'Deliverables', value: 'Completed group projects across Core and Extended camp tracks' },
    ],
  },
];

const ROLE_ROTATION = [
  {
    role: 'Facilitator',
    desc: 'Guides the group discussion, keeps everyone included and ensures different viewpoints are heard.',
  },
  {
    role: 'Recorder',
    desc: 'Captures the group’s key points, options considered and final reasoning during the task.',
  },
  {
    role: 'Timekeeper',
    desc: 'Tracks the allotted time for planning, review and preparing the group presentation.',
  },
  {
    role: 'Presenter',
    desc: 'Presents the group’s decision clearly to the class and explains how they reached it.',
  },
];

const CAREER_CELL_STEPS = [
  {
    step: '01',
    title: 'Career awareness',
    desc: 'Campus sessions introduce civil services, banking, public-sector recruitment and technical roles.',
  },
  {
    step: '02',
    title: 'Interest mapping',
    desc: 'A short interest check identifies which pathways students want to understand and what questions they have.',
  },
  {
    step: '03',
    title: 'Counselling',
    desc: 'Group or individual conversations help students weigh readiness, timelines and degree commitments.',
  },
  {
    step: '04',
    title: 'Programme connection',
    desc: 'Interested students are connected to structured on-campus exam preparation matched to their track.',
  },
  {
    step: '05',
    title: 'Follow-up',
    desc: 'Campus teams review participation and recurring questions to plan ongoing student support.',
  },
];

const EXAM_TRACKS = [
  {
    icon: Landmark,
    badge: 'Civil Services',
    title: 'UPSC CSE & State PSC',
    desc: 'For students exploring civil services examinations, including State PSC tracks such as KPSC where applicable, planned alongside their undergraduate or postgraduate studies.',
    audience: 'College and university students exploring civil services pathways',
  },
  {
    icon: Briefcase,
    badge: 'Public-Sector Recruitment',
    title: 'Banking & Recruitment',
    desc: 'For students considering banking and government recruitment examinations, covering SSC and banking exam pathways with structured orientation and practice.',
    audience: 'Students considering SSC, banking and public-sector recruitment exams',
  },
  {
    icon: Cpu,
    badge: 'Engineering Track',
    title: 'GATE Technical Mastery',
    desc: 'For pre-final and final-year engineering students preparing for GATE, focusing on core technical mastery, structured problem-solving and exam readiness.',
    audience: 'Pre-final and final-year engineering students',
  },
];

const DELIVERY_OPTIONS = [
  {
    icon: Layers,
    title: 'Stand-alone on-campus batch',
    desc: 'Interested students enrol in a dedicated on-campus cohort organised around an agreed campus schedule.',
  },
  {
    icon: CalendarClock,
    title: 'Semester-integrated programme',
    desc: 'Sessions are planned alongside the degree timetable so preparation fits within the academic calendar.',
  },
];

export default function OurProductAndServicesPage() {
  return (
    <div className="bg-mist text-ink font-body">
      <SEO
        title="Our product and services | Civiora"
        description="Explore Civiora’s leadership programmes for schools and Government Career Cells and on-campus exam preparation for colleges and universities."
        canonicalUrl="/our-product-and-services"
        preloadImage={heroSectionImg}
        preloadMobileImage={heroSectionImg}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Our product and services | Civiora',
          url: 'https://civiora.co.in/our-product-and-services',
          description:
            'Explore Civiora’s leadership programmes for schools and Government Career Cells and on-campus exam preparation for colleges and universities.',
          publisher: {
            '@id': 'https://civiora.co.in/#organization',
          },
        }}
      />

      {/* Hero Section */}
      <section className="relative bg-navy-950 text-white overflow-hidden pt-20">
        <div className="relative w-full min-h-[460px] sm:min-h-[500px] md:min-h-[540px] flex items-center overflow-hidden">
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src={heroSectionImg}
              alt="Indian students collaborating at a seminar table with a faculty mentor in warm classroom light."
              loading="eager"
              decoding="async"
              fetchpriority="high"
              width="1600"
              height="900"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/55 to-navy-950/25" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-transparent max-w-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,_rgba(201,150,42,0.18),_transparent_65%)] pointer-events-none" />
          <WaveCanvas opacity={0.45} blendMode="screen" className="z-[2]" />
          <AmbientShapes className="z-[3]" />

          <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-16 w-full">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm uppercase tracking-widest text-gold-300 font-semibold mb-2.5">
                Connecting Institutions. Building Future-Ready Ecosystems.
              </p>

              <h1 className="font-display text-white text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.16] tracking-tight">
                Our product and services
              </h1>

              <div className="w-14 sm:w-16 h-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full mt-4" />

              <p className="mt-4 font-display italic text-gold-300 text-lg sm:text-2xl max-w-2xl leading-snug">
                Leadership programmes for schools. Government career pathways for colleges and universities.
              </p>

              <p className="mt-4 text-navy-100 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
                Civiora helps schools build leadership into the timetable. We help colleges and universities set up Government Career Cells and organise on-campus exam preparation, counselling and follow-up.
              </p>

              {/* Two In-Page Links: Schools & Colleges & Universities */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-md sm:max-w-none">
                <a
                  href="#schools"
                  className="btn-primary w-full sm:w-auto justify-center group"
                >
                  <GraduationCap size={17} className="shrink-0" aria-hidden="true" />
                  <span>Schools</span>
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#colleges-universities"
                  className="btn-ghost w-full sm:w-auto justify-center group"
                >
                  <Landmark size={17} className="text-gold-400 shrink-0" aria-hidden="true" />
                  <span>Colleges &amp; Universities</span>
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Schools */}
      <section id="schools" className="scroll-mt-28 bg-white py-16 md:py-24 border-b border-navy-100">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="eyebrow">For Schools</span>
                <h2 className="section-heading mt-3">
                  School Leadership and Student Development Programmes
                </h2>
                <div className="gold-rule mt-4" />
                <p className="mt-4 text-navy-700 text-base md:text-lg leading-relaxed">
                  Civiora works with schools to give students regular opportunities to lead, collaborate and speak with confidence. Schools can also offer an optional government examinations foundation programme and a project-based summer camp.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-navy-100 shadow-md bg-mist">
                  <img
                    src={schoolsCardImg}
                    alt="School students working together at a table during a classroom group leadership activity."
                    width="800"
                    height="533"
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[3/2] object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Three School Programme Cards */}
          <div className="mt-12 grid lg:grid-cols-3 gap-6 md:gap-8">
            {SCHOOL_PROGRAMMES.map((prog, idx) => {
              const Icon = prog.icon;
              return (
                <Reveal key={prog.title} delay={idx * 90} className="h-full">
                  <SpotlightCard className="h-full bg-mist rounded-3xl p-6 sm:p-7 border border-navy-100 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 icon-box icon-entrance">
                        <Icon size={22} aria-hidden="true" />
                      </div>
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-gold-800 bg-gold-100/80 px-3 py-1 rounded-full">
                        {prog.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl text-navy-900 font-semibold leading-snug">
                      {prog.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-navy-700 leading-relaxed">
                      {prog.summary}
                    </p>

                    <dl className="mt-5 pt-5 border-t border-navy-200/70 space-y-3.5 text-sm flex-grow">
                      {prog.fields.map((field) => (
                        <div key={field.label}>
                          <dt className="text-xs uppercase tracking-wider font-semibold text-navy-600">
                            {field.label}
                          </dt>
                          <dd className="mt-0.5 text-navy-900 leading-relaxed">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          {/* Role-Rotation Example + How It Fits Your School Timetable */}
          <Reveal delay={120}>
            <div className="mt-10 grid lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
              <div className="lg:col-span-7 bg-mist rounded-3xl p-6 sm:p-8 border border-navy-100 shadow-sm">
                <span className="text-xs uppercase tracking-wider font-semibold text-gold-700">
                  Classroom Role-Rotation Example
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-navy-900 font-semibold mt-1.5">
                  Taking Responsibility in Class
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-navy-700 leading-relaxed">
                  Students rotate roles across group tasks, listen to different views and explain how their group reached a decision. Each student practises every role over successive sessions:
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {ROLE_ROTATION.map((item) => (
                    <div
                      key={item.role}
                      className="bg-white rounded-2xl p-4 border border-navy-100 shadow-xs"
                    >
                      <h4 className="font-display text-base font-semibold text-navy-900 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-gold-500 shrink-0" aria-hidden="true" />
                        {item.role}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-navy-700 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-navy-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-navy-800 text-gold-400 flex items-center justify-center mb-4">
                    <Clock size={22} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-white font-semibold">
                    How It Fits Your School Timetable
                  </h3>
                  <div className="w-12 h-0.5 bg-gold-500 mt-3" />
                  <p className="mt-4 text-sm sm:text-base text-navy-100 leading-relaxed">
                    Engagements are scheduled directly within participating class periods around student age groups, school priorities and the academic calendar. Responsibilities and review expectations are agreed with school leadership before implementation.
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-gold-200 leading-relaxed">
                    Schools can also involve parents in conversations about students’ interests and how those interests develop over time.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <Link
                    to="/contact?type=School"
                    state={{ institutionType: 'School' }}
                    className="btn-primary w-full justify-center group"
                  >
                    <span>Request School Programme Details &amp; Fees</span>
                    <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: Colleges & Universities */}
      <section id="colleges-universities" className="scroll-mt-28 bg-mist py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="eyebrow">For Colleges &amp; Universities</span>
                <h2 className="section-heading mt-3">
                  Government Career Cells and On-Campus Exam Preparation
                </h2>
                <div className="gold-rule mt-4" />
                <p className="mt-4 text-navy-700 text-base md:text-lg leading-relaxed">
                  Civiora helps institutions give students a clear next step after a career awareness session. Colleges and universities can start with a Government Career Cell or plan on-campus exam preparation around their academic calendar.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-navy-100 shadow-md bg-white">
                  <img
                    src={collegesCardImg}
                    alt="Undergraduate college students engaged in an on-campus career guidance and seminar discussion."
                    width="800"
                    height="533"
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[3/2] object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Government Career Cell 5-Step Process */}
          <Reveal delay={90}>
            <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-navy-100 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-gold-700">
                    Government Career Cell
                  </span>
                  <h3 className="font-display text-2xl text-navy-900 font-semibold mt-1">
                    From First Session to Sustained Student Follow-Up
                  </h3>
                </div>
              </div>

              <ol className="mt-7 grid grid-cols-1 md:grid-cols-5 gap-4">
                {CAREER_CELL_STEPS.map((item, idx) => (
                  <li
                    key={item.step}
                    className="relative bg-mist rounded-2xl p-4 sm:p-5 border border-navy-100 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-gold-700 tracking-wider">
                        STEP {item.step}
                      </span>
                      {idx < CAREER_CELL_STEPS.length - 1 && (
                        <ArrowRight
                          size={15}
                          className="hidden md:block text-gold-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-navy-900">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-navy-700 leading-relaxed">
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ol>

              {/* Post-seminar example + CTA */}
              <div className="mt-7 pt-6 border-t border-navy-100 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-3xl">
                  <h4 className="font-display text-lg font-semibold text-navy-900">
                    Giving Career Interest a Practical Next Step
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base text-navy-700 leading-relaxed">
                    A student can leave a campus talk interested in public service and still be unsure where to begin. Civiora helps college teams capture that interest through a short interest check, discuss realistic options alongside the degree, connect interested students to structured support and follow up on participation.
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    to="/contact?type=College"
                    state={{ institutionType: 'College' }}
                    className="btn-primary w-full sm:w-auto justify-center group"
                  >
                    <span>Discuss a Government Career Cell</span>
                    <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Three On-Campus Exam Preparation Cards */}
          <div className="mt-10 grid lg:grid-cols-3 gap-6 md:gap-8">
            {EXAM_TRACKS.map((track, idx) => {
              const Icon = track.icon;
              return (
                <Reveal key={track.title} delay={idx * 90} className="h-full">
                  <SpotlightCard className="h-full bg-white rounded-3xl p-6 sm:p-7 border border-navy-100 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 icon-box icon-entrance">
                        <Icon size={22} aria-hidden="true" />
                      </div>
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-gold-800 bg-gold-100/80 px-3 py-1 rounded-full">
                        {track.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl text-navy-900 font-semibold leading-snug">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-navy-700 leading-relaxed flex-grow">
                      {track.desc}
                    </p>
                    <p className="mt-4 pt-4 border-t border-navy-100 text-xs font-medium text-navy-600 flex items-start gap-2">
                      <CheckCircle2 size={15} className="text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{track.audience}</span>
                    </p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          {/* Starting With One Department + Delivery Options */}
          <Reveal delay={120}>
            <div className="mt-10 grid lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-navy-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center mb-4">
                    <Building2 size={22} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-navy-900 font-semibold">
                    Starting With One Department
                  </h3>
                  <div className="gold-rule mt-3" />
                  <p className="mt-4 text-sm sm:text-base text-navy-700 leading-relaxed">
                    Begin with a defined student group and a designated campus coordinator. Agree on the academic window, the support students will receive and what the university team will review — including student participation, recurring questions, follow-up needs and feasibility across departments — before deciding whether to extend the approach.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-navy-100 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-gold-700">
                    Delivery Options
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-navy-900 font-semibold mt-1">
                    Flexible Formats Around Your Academic Calendar
                  </h3>
                  <div className="mt-5 grid sm:grid-cols-2 gap-4">
                    {DELIVERY_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <div
                          key={opt.title}
                          className="bg-mist rounded-2xl p-4 sm:p-5 border border-navy-100"
                        >
                          <div className="w-9 h-9 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mb-3">
                            <Icon size={18} aria-hidden="true" />
                          </div>
                          <h4 className="font-display text-base font-semibold text-navy-900">
                            {opt.title}
                          </h4>
                          <p className="mt-1.5 text-xs sm:text-sm text-navy-700 leading-relaxed">
                            {opt.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-navy-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-navy-600 flex items-center gap-2">
                    <Compass size={16} className="text-gold-600 shrink-0" aria-hidden="true" />
                    <span>Discuss cohort structure, academic timing and institutional requirements.</span>
                  </p>
                  <Link
                    to="/contact?type=College"
                    state={{ institutionType: 'College' }}
                    className="btn-primary w-full sm:w-auto justify-center shrink-0 group"
                  >
                    <span>Request Programme Details &amp; Fees</span>
                    <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
