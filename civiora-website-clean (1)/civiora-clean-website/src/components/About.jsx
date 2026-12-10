import { Link } from 'react-router-dom';
import {
  Compass,
  Target,
  ArrowRight,
  Lightbulb,
  GraduationCap,
  Landmark,
  Building,
  CheckCircle2,
  Search,
  PenSquare,
  Link2,
  ShieldCheck,
  BarChart3,
  Users,
  Layers,
  Calendar,
  LineChart,
  FileSpreadsheet,
  Clock,
  Building2,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';
import SpotlightCard from './effects/SpotlightCard';
import whyWeExistImg from '../assets/selected-client-images/A02-Who-we-are.webp';
import missionImg from '../assets/selected-client-images/A03-Mission.webp';
import schoolsImg from '../assets/selected-client-images/P02-Schools-partnership.webp';
import collegeMentoringImg from '../assets/selected-client-images/P03-College-partnership.webp';
import universityCampusImg from '../assets/selected-client-images/P04-University-partnership.webp';
import programmeSessionImg from '../assets/selected-client-images/HOW-03-programme-session.webp';
import studentOutcomesImg from '../assets/selected-client-images/W04-Outcomes-Indian.webp';
import studentEngagementImg from '../assets/selected-client-images/ECO-03-student-engagement.webp';

const SECTION_JUMPS = [
  { href: '#who-we-work-with', label: 'Who We Work With' },
  { href: '#how-we-work', label: 'How We Work' },
  { href: '#why-civiora', label: 'Why Civiora' },
  { href: '#partnership-ecosystem', label: 'Partnership Ecosystem' },
];

const INSTITUTION_GROUPS = [
  {
    id: 'schools',
    icon: GraduationCap,
    eyebrow: 'School Partnerships',
    title: 'Schools — Build Capabilities Alongside Academic Learning',
    image: schoolsImg,
    imageAlt: 'School students collaborating and participating in learning initiatives.',
    paragraphs: [
      'Civiora works with schools to identify opportunities that strengthen thinking, communication, participation, collaboration and informed exploration.',
      'Engagements are shaped around student age groups, school priorities and the academic calendar, with responsibilities and review expectations agreed before implementation.',
    ],
    highlights: [
      'Thinking & reasoning capabilities',
      'Expression & collaboration',
      'Age-appropriate exploration',
    ],
  },
  {
    id: 'colleges',
    icon: Landmark,
    eyebrow: 'College Partnerships',
    title: 'Colleges — Connect Career Aspirations with Informed Direction',
    image: collegeMentoringImg,
    imageAlt: 'College students discussing career direction with a mentor.',
    paragraphs: [
      'Civiora supports colleges understand student interests and coordinate relevant guidance, specialist expertise and sustained engagement.',
      'Our approach complements existing career-support activities and reflects student readiness, institutional priorities and academic commitments.',
    ],
    highlights: [
      'Aspiration & interest mapping',
      'Specialist mentor alignment',
      'Complementary institutional support',
    ],
  },
  {
    id: 'universities',
    icon: Building,
    eyebrow: 'University Partnerships',
    title: 'Universities — Coordinate Student Development Across Departments and Campuses',
    image: universityCampusImg,
    imageAlt: 'University representatives coordinating student-development priorities.',
    paragraphs: [
      'Civiora works with university leadership to connect central priorities with department and campus requirements.',
      'An agreed framework can include designated coordinators, shared specialist resources, local implementation and consolidated reviews. A defined pilot supports informed decisions about wider adoption.',
    ],
    highlights: [
      'Cross-campus coordinator framework',
      'Shared specialist resources',
      'Defined pilot to wider adoption',
    ],
  },
];

const PATHWAY_FAQS = [
  {
    q: 'Are engagements fixed?',
    a: 'No. Scope, delivery arrangements and review expectations are developed around institutional requirements.',
  },
  {
    q: 'Can Civiora work alongside existing initiatives?',
    a: 'Yes. The engagement is planned with the institution’s existing support and academic commitments in mind.',
  },
  {
    q: 'How does a partnership begin?',
    a: 'With a discussion of priorities, student context and implementation requirements.',
  },
];

const DELIVERY_STAGES = [
  {
    step: '01',
    name: 'Discover',
    icon: Search,
    desc: 'Understand institutional priorities, student needs, existing support and practical constraints.',
  },
  {
    step: '02',
    name: 'Design',
    icon: PenSquare,
    desc: 'Agree the engagement scope, schedule, responsibilities and review indicators.',
  },
  {
    step: '03',
    name: 'Connect',
    icon: Link2,
    desc: 'Align suitable educators, mentors and specialist partners with the requirement.',
  },
  {
    step: '04',
    name: 'Govern',
    icon: ShieldCheck,
    desc: 'Coordinate implementation, communication, designated contacts and issue escalation.',
  },
  {
    step: '05',
    name: 'Measure',
    icon: BarChart3,
    desc: 'Review participation, feedback and relevant progress indicators to inform subsequent decisions.',
  },
];

const COLLABORATION_PILLARS = [
  {
    icon: Target,
    title: 'Institution-specific planning',
    desc: 'An approach shaped around your objectives, student profile and implementation environment.',
  },
  {
    icon: Users,
    title: 'Relevant expertise',
    desc: 'Specialists considered against the requirement, learner group and delivery capacity.',
  },
  {
    icon: Layers,
    title: 'Clear coordination',
    desc: 'Designated contacts and agreed communication responsibilities.',
  },
  {
    icon: Calendar,
    title: 'Academic alignment',
    desc: 'Implementation planned with existing institutional commitments.',
  },
  {
    icon: Compass,
    title: 'Continued engagement',
    desc: 'Follow-up and support within the agreed scope.',
  },
  {
    icon: LineChart,
    title: 'Progress visibility',
    desc: 'Participation, feedback and relevant indicators reviewed with your team.',
  },
];

const STAKEHOLDERS = [
  {
    icon: Building2,
    role: 'Institution',
    responsibilities: 'Defines priorities, nominates contacts and supports local implementation.',
    accent: 'bg-navy-900 text-gold-400',
  },
  {
    icon: Layers,
    role: 'Civiora',
    responsibilities: 'Coordinates planning, specialist alignment, communication and agreed reviews.',
    accent: 'bg-gold-500 text-navy-950',
    highlight: true,
  },
  {
    icon: Users,
    role: 'Academic & Specialist Partners',
    responsibilities: 'Contribute expertise and fulfil agreed delivery responsibilities.',
    accent: 'bg-navy-900 text-gold-400',
  },
  {
    icon: GraduationCap,
    role: 'Students',
    responsibilities: 'Participate, engage with guidance and provide feedback.',
    accent: 'bg-navy-900 text-gold-400',
  },
  {
    icon: HeartHandshake,
    role: 'Parents, where relevant',
    responsibilities: 'Receive appropriate communication and development information within the agreed scope.',
    accent: 'bg-navy-900 text-gold-400',
  },
];

export default function About() {
  return (
    <div id="about" className="bg-white font-body">
      {/* 1. About Civiora Introduction + Why Civiora Exists + Vision & Mission */}
      <section className="relative bg-white py-16 md:py-24 border-b border-navy-100">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-stretch">
            <Reveal className="flex flex-col justify-between">
              <div>
                <p className="text-navy-900 text-lg md:text-xl font-medium leading-relaxed text-justify-prose">
                  Civiora Education &amp; Institutional Services is a Bengaluru-based partnership firm working with schools, colleges, universities and specialist education partners.
                </p>
                <div className="gold-rule mt-5" />
                <p className="mt-6 text-navy-700 text-base md:text-lg leading-relaxed text-justify-prose">
                  We support institutions to identify student-development priorities, establish appropriate engagement frameworks and coordinate implementation. Our role brings together consultation, planning, specialist alignment, student engagement, stakeholder communication and progress review.
                </p>
                <p className="mt-4 text-navy-700 text-base md:text-lg leading-relaxed text-justify-prose">
                  Each partnership reflects the institution’s objectives, student community and academic environment.
                </p>

                {/* Direct In-Page Section Jump Links */}
                <div className="mt-8 pt-6 border-t border-navy-100">
                  <p className="text-xs uppercase tracking-wider font-semibold text-navy-600 mb-3">
                    Explore This Page
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {SECTION_JUMPS.map((jump) => (
                      <a
                        key={jump.href}
                        href={jump.href}
                        className="min-h-[40px] inline-flex items-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-mist text-navy-800 border border-navy-100 hover:border-gold-500 hover:text-gold-700 transition-colors"
                      >
                        {jump.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="flex h-full">
              <SpotlightCard className="flex flex-col justify-between w-full bg-mist rounded-2xl p-4 sm:p-9 border border-navy-100 shadow-[0_2px_8px_rgba(11,42,84,0.03)]">
                <div>
                  <div className="overflow-hidden rounded-xl mb-6 aspect-[16/10] border border-navy-100 bg-white shadow-sm">
                    <img
                      src={whyWeExistImg}
                      alt="Civiora team and students in purposeful discussion on career pathways."
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="500"
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 shadow-sm icon-box icon-entrance">
                      <Lightbulb size={20} />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl text-navy-900 font-semibold leading-snug">
                      Why Civiora exists
                    </h3>
                  </div>
                  <div className="gold-rule mt-4" />
                  <p className="mt-5 text-navy-700 text-base sm:text-lg leading-relaxed text-justify-prose">
                    Meaningful student development requires continuity between awareness, participation, guidance and follow-up.
                  </p>
                  <p className="mt-4 text-navy-900 text-base sm:text-lg leading-relaxed font-semibold text-justify-prose">
                    Civiora supports institutions to create that continuity through relevant expertise, clear responsibilities and organised execution.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-navy-100/70 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs sm:text-sm">
                  <a
                    href="#partnership-ecosystem"
                    className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:text-gold-700 transition-colors group"
                  >
                    <span>Partnership Ecosystem</span>
                    <ArrowRight size={13} className="text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  <span className="text-navy-300 hidden sm:inline" aria-hidden="true">•</span>
                  <Link
                    to="/founder"
                    className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:text-gold-700 transition-colors group"
                  >
                    <span>Founder &amp; Leadership</span>
                    <ArrowRight size={13} aria-hidden="true" className="text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>

          {/* Vision & Mission */}
          <div className="mt-16 md:mt-20">
            <Reveal className="text-center max-w-2xl mx-auto">
              <h3 className="section-heading">Vision &amp; Mission</h3>
              <div className="gold-rule mx-auto mt-5" />
            </Reveal>

            <div className="mt-10 md:mt-12 grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
              <Reveal delay={100} className="flex h-full">
                <SpotlightCard
                  className="flex flex-col justify-between w-full bg-navy-900 text-white rounded-2xl p-5 sm:p-9 border border-white/10 shadow-lg"
                  spotlightColor="rgba(0, 242, 254, 0.2)"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-400 mb-6 icon-box icon-entrance">
                      <Compass size={22} />
                    </div>
                    <h4 className="font-display text-xl sm:text-2xl text-gold-400 font-semibold">
                      Vision
                    </h4>
                    <p className="mt-4 text-navy-100 text-base leading-relaxed">
                      To support educational institutions to develop capable, confident and responsible students who can make informed choices and pursue meaningful careers.
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>

              <Reveal delay={180} className="flex h-full">
                <SpotlightCard
                  className="flex flex-col justify-between w-full bg-navy-900 text-white rounded-2xl p-5 sm:p-9 border border-white/10 shadow-lg"
                  spotlightColor="rgba(0, 242, 254, 0.2)"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-400 mb-6 icon-box icon-entrance">
                      <Target size={22} />
                    </div>
                    <h4 className="font-display text-xl sm:text-2xl text-gold-400 font-semibold">
                      Mission
                    </h4>
                    <p className="mt-4 text-navy-100 text-base leading-relaxed">
                      To strengthen student capabilities and career direction through institution-specific planning, specialist expertise, coordinated implementation and agreed progress reviews.
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            </div>

            <Reveal delay={200} className="mt-8 max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-sm bg-white aspect-[2/1]">
                <img
                  src={missionImg}
                  alt="Civiora mission and student capability development engagement."
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="600"
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* H2 Section 1: Who We Work With */}
      <section id="who-we-work-with" className="scroll-mt-28 bg-mist py-16 md:py-24 border-b border-navy-100">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="eyebrow">Institutional Scope</span>
            <h2 className="section-heading mt-3">Who We Work With</h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-5 text-navy-700 text-base md:text-lg leading-relaxed">
              Every institution has its own student community, academic commitments and development priorities. Civiora begins by understanding that context and works with institutional leadership to develop an appropriate engagement approach.
            </p>
          </Reveal>

          <div className="mt-14 space-y-10 md:space-y-12">
            {INSTITUTION_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.id}>
                  <div className="bg-white rounded-3xl p-5 sm:p-8 md:p-10 border border-navy-100 shadow-sm hover:border-gold-400 transition-all duration-300">
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 shadow-md icon-box icon-entrance">
                        <Icon size={22} />
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider font-semibold text-gold-700">
                          {group.eyebrow}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-navy-900 font-semibold leading-snug">
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    <div className="gold-rule mt-6" />

                    <div className="mt-6 grid lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7 space-y-4 text-navy-700 text-base md:text-lg leading-relaxed text-justify-prose">
                        {group.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                        <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm text-navy-800">
                          {group.highlights.map((h) => (
                            <div key={h} className="flex items-center gap-2">
                              <CheckCircle2 size={16} className="text-gold-600 shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-md bg-mist">
                          <img
                            src={group.image}
                            alt={group.imageAlt}
                            loading="lazy"
                            decoding="async"
                            width="800"
                            height="450"
                            className="w-full h-52 sm:h-60 object-cover object-center hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Pathway FAQs */}
          <div className="mt-14 max-w-4xl mx-auto">
            <Reveal className="text-center mb-8">
              <h3 className="font-display text-2xl md:text-3xl text-navy-900 font-semibold">
                Frequently Asked Questions
              </h3>
              <div className="gold-rule mx-auto mt-4" />
            </Reveal>
            <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
              {PATHWAY_FAQS.map((faq, idx) => (
                <Reveal key={faq.q} delay={idx * 60}>
                  <SpotlightCard className="h-full bg-white rounded-2xl p-5 border border-navy-100">
                    <h4 className="font-display text-base sm:text-lg font-semibold text-navy-900">
                      {faq.q}
                    </h4>
                    <p className="mt-2.5 text-navy-700 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H2 Section 2: How We Work */}
      <section id="how-we-work" className="scroll-mt-28 bg-white py-16 md:py-24 border-b border-navy-100">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="eyebrow">Delivery Framework</span>
            <h2 className="section-heading mt-3">How We Work</h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-4 font-display italic text-gold-700 text-lg sm:text-xl">
              Clarity from the First Discussion to the Progress Review
            </p>
            <p className="mt-3 text-navy-700 text-base md:text-lg leading-relaxed">
              Our five-stage engagement framework provides structure, clarity and accountability throughout the institutional partnership.
            </p>
          </Reveal>

          {/* 5 Stages Grid */}
          <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 items-stretch">
            {DELIVERY_STAGES.map((s, i) => (
              <Reveal key={s.name} delay={i * 70} className="flex h-full">
                <SpotlightCard className="flex flex-col justify-between w-full bg-mist rounded-2xl p-4 sm:p-6 border border-navy-100 hover:border-gold-400 hover:shadow-lg hover:shadow-navy-950/5 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-display text-xs font-semibold text-navy-900 bg-white px-2.5 py-1 rounded-md border border-navy-100/70">
                        Stage {s.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shadow-sm icon-box icon-entrance">
                        <s.icon size={18} />
                      </div>
                    </div>
                    <h3 className="font-display text-xl text-navy-900 font-semibold leading-snug">
                      {s.name}
                    </h3>
                    <p className="mt-3 text-navy-700 text-xs sm:text-sm leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Supporting Programme Session + Expectations */}
          <div className="mt-14 grid lg:grid-cols-12 gap-8 items-stretch">
            <Reveal delay={100} className="lg:col-span-8 flex">
              <SpotlightCard className="w-full bg-mist rounded-3xl p-4 sm:p-8 border border-navy-100 shadow-sm overflow-hidden grid md:grid-cols-12 gap-7 items-center">
                <div className="md:col-span-6 overflow-hidden rounded-2xl shadow-md border border-navy-100/80 bg-white">
                  <img
                    src={programmeSessionImg}
                    alt="Poovendhan Anbarasu conducting structured on-campus programme delivery in an auditorium."
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                    className="w-full h-56 sm:h-64 object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="md:col-span-6 space-y-4">
                  <h3 className="font-display text-2xl text-navy-900 font-semibold leading-snug">
                    Structured Implementation on Campus
                  </h3>
                  <p className="text-navy-700 text-sm sm:text-base leading-relaxed text-justify-prose">
                    Engagements translate agreed design into structured on-campus sessions. From student orientation to interactive mentoring, delivery is aligned to institutional schedules, designated points of contact, and continuous session reviews.
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold-700">
                    <CheckCircle2 size={16} className="text-gold-600 shrink-0" />
                    <span>Coordinated execution &amp; institutional review</span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={160} className="lg:col-span-4 flex">
              <SpotlightCard
                className="w-full bg-navy-900 text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl flex flex-col justify-center"
                spotlightColor="rgba(0, 242, 254, 0.2)"
              >
                <Sparkles size={24} className="text-gold-400 mb-3" />
                <h3 className="font-display text-2xl text-white font-semibold">
                  What your institution can expect
                </h3>
                <div className="gold-rule mt-4" />
                <p className="mt-4 text-navy-200 text-sm sm:text-base leading-relaxed">
                  A documented scope, agreed implementation arrangements, designated contacts and a review process suited to the engagement.
                </p>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* H2 Section 3: Why Civiora */}
      <section id="why-civiora" className="scroll-mt-28 bg-mist py-16 md:py-24 border-b border-navy-100">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="eyebrow">Institutional Collaboration</span>
            <h2 className="section-heading mt-3">Why Civiora</h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-4 font-display italic text-gold-700 text-lg sm:text-xl">
              Six Core Pillars of Institutional Collaboration
            </p>
            <p className="mt-3 text-navy-700 text-base md:text-lg leading-relaxed">
              Structured frameworks designed to support long-term academic excellence, transparent governance, and measurable student progress.
            </p>
          </Reveal>

          <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 items-stretch">
            {COLLABORATION_PILLARS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60} className="flex h-full">
                <SpotlightCard className="bg-white rounded-2xl p-4 sm:p-7 border border-navy-100 hover:border-gold-400 hover:shadow-lg hover:shadow-navy-950/5 transition-all duration-300 flex flex-col justify-between w-full">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shadow-sm mb-6 icon-box icon-entrance">
                      <item.icon size={20} />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl text-navy-900 font-semibold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-navy-700 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Student Outcomes Showcase */}
          <Reveal delay={120} className="mt-14">
            <SpotlightCard className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-3xl p-4 sm:p-8 md:p-10 border border-navy-100 shadow-sm">
              <div className="overflow-hidden rounded-2xl border border-navy-100 bg-mist shadow-md">
                <img
                  src={studentOutcomesImg}
                  alt="Students actively engaging in capability development and career outcomes."
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="450"
                  className="w-full h-64 sm:h-72 object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-display text-2xl sm:text-3xl text-navy-900 font-semibold leading-snug">
                  Student-Centred Development &amp; Clear Outcomes
                </h3>
                <p className="text-navy-700 text-sm sm:text-base leading-relaxed text-justify-prose">
                  By aligning planning with institutional priorities, students receive purposeful capability enhancement and structured career exposure that complements academic learning.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Transparent Review & Implementation Cadence */}
          <Reveal delay={150} className="mt-12">
            <div className="bg-navy-950 text-white rounded-3xl p-4 sm:p-8 md:p-12 border border-white/10 shadow-2xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-gold-500/15 text-gold-300 border border-gold-400/30">
                    <FileSpreadsheet size={13} /> Illustrative Reporting Format
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-semibold text-white mt-2">
                    Transparent Review &amp; Implementation Cadence
                  </h3>
                </div>
                <span className="text-xs text-navy-300 italic">
                  *Illustrative framework format — customised per institutional agreement
                </span>
              </div>

              <div className="mt-8 grid sm:grid-cols-3 gap-6">
                <SpotlightCard className="p-4 sm:p-5 rounded-xl bg-navy-900/90 border border-white/10" spotlightColor="rgba(0, 242, 254, 0.18)">
                  <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <Clock size={14} /> Phase 1: Planning
                  </div>
                  <h4 className="text-sm font-semibold text-white">Baseline Assessment &amp; Scope</h4>
                  <p className="text-xs text-navy-300 mt-2 leading-relaxed">
                    Agreed delivery calendar aligned to institutional exams and holiday schedule.
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-[11px] text-gold-300">
                    <CheckCircle2 size={12} /> Milestone sign-off
                  </div>
                </SpotlightCard>

                <SpotlightCard className="p-4 sm:p-5 rounded-xl bg-navy-900/90 border border-white/10" spotlightColor="rgba(0, 242, 254, 0.18)">
                  <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <Clock size={14} /> Phase 2: Active Delivery
                  </div>
                  <h4 className="text-sm font-semibold text-white">Cohort Engagement Logs</h4>
                  <p className="text-xs text-navy-300 mt-2 leading-relaxed">
                    Regular attendance reporting, student question logs and mentor coordination.
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-[11px] text-gold-300">
                    <CheckCircle2 size={12} /> Bi-weekly status check
                  </div>
                </SpotlightCard>

                <SpotlightCard className="p-4 sm:p-5 rounded-xl bg-navy-900/90 border border-white/10" spotlightColor="rgba(0, 242, 254, 0.18)">
                  <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <Clock size={14} /> Phase 3: Review
                  </div>
                  <h4 className="text-sm font-semibold text-white">Consolidated Progress Dossier</h4>
                  <p className="text-xs text-navy-300 mt-2 leading-relaxed">
                    Aggregated learner feedback, participation insights and institutional recommendations.
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-[11px] text-gold-300">
                    <CheckCircle2 size={12} /> Final governance review
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* H2 Section 4: Partnership Ecosystem */}
      <section id="partnership-ecosystem" className="scroll-mt-28 bg-white py-16 md:py-24 overflow-hidden">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="eyebrow">Connected Framework</span>
            <h2 className="section-heading mt-3">Partnership Ecosystem</h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-4 font-display italic text-gold-700 text-lg sm:text-xl">
              A Connected Framework with Clear Responsibilities
            </p>
            <p className="mt-3 text-navy-700 text-base md:text-lg leading-relaxed">
              An effective institutional engagement brings together leadership priorities, relevant specialist expertise and student participation. Civiora coordinates these relationships around an agreed requirement and implementation plan.
            </p>
          </Reveal>

          {/* Five-Stakeholder Governance Matrix */}
          <Reveal delay={100} className="mt-14">
            <div className="bg-navy-950 text-white rounded-3xl p-4 sm:p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="text-center max-w-2xl mx-auto relative z-10 mb-10 md:mb-14">
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                  Architecture of Collaboration
                </span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-semibold text-white mt-2">
                  Five-Stakeholder Governance Matrix
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-2">
                  How priorities, delivery, and student participation intersect through central coordination.
                </p>
              </div>

              <div className="relative z-10 grid md:grid-cols-12 gap-5 sm:gap-6 items-center">
                <SpotlightCard className="md:col-span-4 bg-navy-900/90 rounded-2xl p-4 sm:p-6 border border-white/10 shadow-lg flex flex-col justify-between" spotlightColor="rgba(0, 242, 254, 0.18)">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0 icon-box icon-entrance">
                      <Building2 size={20} />
                    </div>
                    <h4 className="text-base sm:text-lg font-display font-semibold text-white">Institution</h4>
                  </div>
                  <p className="text-slate-200 text-xs sm:text-sm mt-3 leading-relaxed">
                    Defines priorities, nominates contacts and supports local implementation.
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-gold-300">
                    <CheckCircle2 size={12} />
                    <span>Strategic direction &amp; campus resources</span>
                  </div>
                </SpotlightCard>

                <SpotlightCard className="md:col-span-4 bg-gradient-to-b from-navy-800 to-navy-900 rounded-2xl p-4 sm:p-7 border-2 border-gold-500/80 shadow-2xl text-center relative" spotlightColor="rgba(201, 150, 42, 0.25)">
                  <div className="w-12 h-12 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center mx-auto shadow-md font-bold icon-box icon-entrance">
                    <Layers size={24} />
                  </div>
                  <span className="inline-block mt-3 px-3 py-0.5 rounded-full bg-gold-500/20 text-gold-300 text-[11px] font-semibold uppercase tracking-wider">
                    Coordinating Partner
                  </span>
                  <h4 className="text-xl font-display font-bold text-white mt-2">Civiora</h4>
                  <p className="text-white text-xs sm:text-sm mt-3 leading-relaxed font-medium">
                    Coordinates planning, specialist alignment, communication and agreed reviews.
                  </p>
                  <div className="mt-5 pt-3 border-t border-white/10 text-[11px] text-gold-300 font-medium">
                    Single Point of Accountability
                  </div>
                </SpotlightCard>

                <SpotlightCard className="md:col-span-4 bg-navy-900/90 rounded-2xl p-4 sm:p-6 border border-white/10 shadow-lg flex flex-col justify-between" spotlightColor="rgba(0, 242, 254, 0.18)">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0 icon-box icon-entrance">
                      <Users size={20} />
                    </div>
                    <h4 className="text-base sm:text-lg font-display font-semibold text-white">Academic &amp; Specialist Partners</h4>
                  </div>
                  <p className="text-slate-200 text-xs sm:text-sm mt-3 leading-relaxed">
                    Contribute expertise and fulfil agreed delivery responsibilities.
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-gold-300">
                    <CheckCircle2 size={12} />
                    <span>Domain curriculum &amp; mentorship delivery</span>
                  </div>
                </SpotlightCard>

                <SpotlightCard className="md:col-span-6 bg-navy-900/90 rounded-2xl p-4 sm:p-6 border border-white/10 shadow-lg" spotlightColor="rgba(0, 242, 254, 0.18)">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0 icon-box icon-entrance">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-display font-semibold text-white">Students</h4>
                      <span className="text-[11px] text-gold-400 font-medium">Primary Beneficiaries</span>
                    </div>
                  </div>
                  <p className="text-slate-200 text-xs sm:text-sm mt-3 leading-relaxed">
                    Participate, engage with guidance and provide feedback.
                  </p>
                </SpotlightCard>

                <SpotlightCard className="md:col-span-6 bg-navy-900/90 rounded-2xl p-4 sm:p-6 border border-white/10 shadow-lg" spotlightColor="rgba(0, 242, 254, 0.18)">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0 icon-box icon-entrance">
                      <HeartHandshake size={20} />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-display font-semibold text-white">Parents, where relevant</h4>
                      <span className="text-[11px] text-gold-400 font-medium">Informed Stakeholders</span>
                    </div>
                  </div>
                  <p className="text-slate-200 text-xs sm:text-sm mt-3 leading-relaxed">
                    Receive appropriate communication and development information within the agreed scope.
                  </p>
                </SpotlightCard>
              </div>
            </div>
          </Reveal>

          {/* Defined Stakeholder Roles Cards */}
          <div className="mt-16">
            <div className="text-center mb-10">
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-navy-900">
                Defined Stakeholder Roles
              </h3>
              <p className="mt-2 text-navy-600 text-sm md:text-base">
                Clear roles make collaboration easier to implement and review.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
              {STAKEHOLDERS.map((s, idx) => {
                const colClass =
                  idx === 3
                    ? 'col-span-1 sm:col-span-1 lg:col-span-2 lg:col-start-2'
                    : idx === 4
                      ? 'col-span-1 sm:col-span-2 sm:max-w-md sm:mx-auto sm:w-full lg:col-span-2 lg:max-w-none'
                      : 'col-span-1 sm:col-span-1 lg:col-span-2';

                return (
                  <Reveal key={s.role} delay={idx * 60} className={`flex h-full ${colClass}`}>
                    <SpotlightCard
                      className={`flex flex-col justify-between w-full rounded-2xl p-5 sm:p-7 border transition-all duration-300 ${
                        s.highlight
                          ? 'bg-navy-900 text-white border-gold-400/50 shadow-xl'
                          : 'bg-mist text-navy-900 border-navy-100 hover:border-gold-400 hover:shadow-lg'
                      }`}
                      spotlightColor={s.highlight ? 'rgba(201, 150, 42, 0.25)' : 'rgba(0, 242, 254, 0.16)'}
                    >
                      <div>
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${s.accent}`}>
                          <s.icon size={22} />
                        </div>
                        <h4 className={`font-display text-xl font-semibold ${s.highlight ? 'text-gold-300' : 'text-navy-900'}`}>
                          {s.role}
                        </h4>
                        <p className={`mt-3 text-sm leading-relaxed ${s.highlight ? 'text-navy-100' : 'text-navy-700'}`}>
                          {s.responsibilities}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Active Student Participation & Progress */}
          <div className="mt-14 max-w-4xl mx-auto">
            <Reveal delay={100}>
              <SpotlightCard className="bg-mist rounded-3xl p-4 sm:p-8 md:p-10 border border-navy-100 shadow-sm overflow-hidden grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 overflow-hidden rounded-2xl shadow-md border border-navy-100/80 bg-white">
                  <img
                    src={studentEngagementImg}
                    alt="Poovendhan Anbarasu presenting active student development and career insights during an institutional session."
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                    className="w-full h-72 sm:h-80 object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <h3 className="font-display text-2xl text-navy-900 font-semibold leading-snug">
                    Active Student Participation &amp; Progress
                  </h3>
                  <p className="text-navy-700 text-sm sm:text-base leading-relaxed">
                    Students are the core of every institutional engagement. Through structured guidance, collaborative exploration, and constructive feedback, learners are supported in developing key capabilities, discovering career pathways, and building long-term academic confidence.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm text-navy-800">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-gold-600 shrink-0" />
                      <span>Constructive participation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-gold-600 shrink-0" />
                      <span>Feedback &amp; progress review</span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>

          {/* Single Unified Closing CTA */}
          <Reveal delay={140} className="mt-16 md:mt-20 text-center">
            <div className="max-w-2xl mx-auto bg-navy-950 text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-xl">
              <ShieldCheck size={28} className="text-gold-400 mx-auto mb-3" />
              <h3 className="font-display text-2xl sm:text-3xl text-white leading-snug font-semibold">
                Clear roles make collaboration easier to implement and review.
              </h3>
              <p className="mt-3 text-navy-200 text-sm sm:text-base leading-relaxed">
                Share your institution’s priorities and explore how Civiora can coordinate student development and career direction with your team.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="btn-primary w-full sm:w-auto text-center justify-center group"
                >
                  <span>Connect With Us</span>
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
