import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Landmark, 
  Building,
  ArrowRight,
  CheckCircle2,
  Layers,
  Workflow,
  Award
} from 'lucide-react';
import Hero from '../components/Hero';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import SpotlightCard from '../components/effects/SpotlightCard';
import schoolsCardImg from '../assets/selected-client-images/H03-Schools-card.webp';
import collegesCardImg from '../assets/selected-client-images/H04-Colleges-card-Undergraduate-students.webp';
import universitiesCardImg from '../assets/selected-client-images/H05-Universities.webp';
import logo from '../assets/civiora-logo-full-lockup-transparent.png';

const AUDIENCES = [
  {
    id: 'schools',
    icon: GraduationCap,
    title: 'Schools',
    summary: 'Build capabilities alongside academics.',
    description: 'Work with schools to identify opportunities that strengthen thinking, communication, participation, collaboration and informed exploration around student age groups and the academic calendar.',
    link: '/pathways#schools',
    linkLabel: 'Explore School Partnerships',
    image: schoolsCardImg,
    imageAlt: 'School students collaborating on reasoning and capability development.',
  },
  {
    id: 'colleges',
    icon: Landmark,
    title: 'Colleges',
    summary: 'Connect aspirations with informed career direction.',
    description: 'Support colleges understand student interests and coordinate relevant guidance, specialist expertise and sustained engagement that complements existing career-support activities.',
    link: '/pathways#colleges',
    linkLabel: 'Explore College Partnerships',
    image: collegesCardImg,
    imageAlt: 'Undergraduate college students participating in career guidance and mentoring.',
  },
  {
    id: 'universities',
    icon: Building,
    title: 'Universities',
    summary: 'Coordinate student development across departments and campuses.',
    description: 'Connect central institutional priorities with department and campus requirements through designated coordinators, shared specialist resources, and consolidated progress reviews.',
    link: '/pathways#universities',
    linkLabel: 'Explore University Partnerships',
    image: universitiesCardImg,
    imageAlt: 'University department coordinators reviewing multi-campus student development.',
  },
];

const RELATIONSHIP_PILLARS = [
  {
    step: '01',
    title: 'Consultation & Discovery',
    desc: 'Understand leadership priorities, student readiness, existing initiatives, and the institutional operating context.',
  },
  {
    step: '02',
    title: 'Engagement Planning',
    desc: 'Define scopes, schedules, session formats, operational requirements, and agreed review indicators.',
  },
  {
    step: '03',
    title: 'Specialist Alignment',
    desc: 'Select suitable educators, mentors, and specialist partners whose domain experience matches the requirement.',
  },
  {
    step: '04',
    title: 'Stakeholder Communication',
    desc: 'Establish designated institutional contacts, orientation, participant schedules, and escalation channels.',
  },
  {
    step: '05',
    title: 'Progress Review',
    desc: 'Evaluate student participation, engagement feedback, and qualitative indicators with institutional leaders.',
  },
];

export default function HomePage() {
  return (
    <div>
      <SEO
        title="Civiora | Institutional Learning & Career Partnerships"
        description="Civiora partners with schools, colleges and universities to plan student development and career initiatives, coordinate expertise and review progress."
        preloadImage="/images/hero-desktop.webp"
        preloadMobileImage="/images/hero-mobile.webp"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Civiora | Institutional Learning & Career Partnerships",
          "url": "https://civiora.co.in/",
          "description": "Civiora partners with schools, colleges and universities to plan student development and career initiatives, coordinate expertise and review progress.",
          "publisher": {
            "@id": "https://civiora.co.in/#organization"
          },
          "about": {
            "@type": ["Organization", "EducationalOrganization", "LocalBusiness"],
            "@id": "https://civiora.co.in/#organization",
            "name": "Civiora",
            "legalName": "Civiora Education & Institutional Services",
            "url": "https://civiora.co.in/",
            "logo": "https://civiora.co.in/favicon.png",
            "image": "https://civiora.co.in/favicon.png",
          "description": "Civiora partners with schools, colleges and universities to plan student development and career initiatives, coordinate expertise and review progress.",
          "email": "connect@civiora.co.in",
          "telephone": "+918150003810",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "No. 134, 57, 13th Cross, Baldwins Road, Koramangala",
            "addressLocality": "Bengaluru",
            "addressRegion": "Karnataka",
            "postalCode": "560030",
            "addressCountry": "IN"
          },
          "sameAs": [
            "https://www.linkedin.com/company/civioraeducation/",
            "https://www.instagram.com/civiora_edu/",
            "https://www.facebook.com/civiora/",
            "https://www.youtube.com/@civioraedu"
          ],
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "telephone": "+918150003810",
              "contactType": "Institutional Partnerships & Support",
              "email": "connect@civiora.co.in",
              "areaServed": "IN"
            }
          ]
          }
        }}
      />

      {/* Hero Section */}
      <Hero />

      {/* Section 1: Better student outcomes begin with better direction */}
      <section id="outcomes" className="relative bg-white py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <h2 className="section-heading mt-4">
              Better student outcomes begin with better direction
            </h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-5 text-navy-700 text-base md:text-lg leading-relaxed">
              Students benefit from opportunities to develop capabilities, explore possibilities and make informed choices. Civiora supports institutions connect these needs with relevant expertise, organised implementation and continued engagement.
            </p>
          </Reveal>

          {/* Who we work with: 3 Distinct Segment Cards */}
          <div className="mt-14 md:mt-20">
            <div className="text-center mb-10">
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-navy-900">
                Who We Work With
              </h3>
              <p className="mt-2 text-navy-600 text-sm md:text-base">
                Distinct student communities require context-specific engagement approaches.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {AUDIENCES.map((item, index) => (
                <Reveal key={item.id} delay={index * 100} className="flex h-full">
                  <SpotlightCard className="flex flex-col justify-between w-full bg-mist rounded-2xl p-4 sm:p-8 border border-navy-100 hover:border-gold-400 hover:shadow-lg hover:shadow-navy-950/5 transition-all duration-300">
                    <div>
                      {item.image && (
                        <div className="overflow-hidden rounded-xl mb-6 aspect-[16/10] border border-navy-100 bg-white shadow-sm">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            loading="lazy"
                            decoding="async"
                            width="800"
                            height="500"
                            className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shadow-sm mb-6 icon-box icon-entrance">
                        <item.icon size={24} />
                      </div>
                      <h4 className="font-display text-xl sm:text-2xl text-navy-900 font-semibold leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm font-semibold text-gold-700">
                        {item.summary}
                      </p>
                      <p className="mt-4 text-navy-700 leading-relaxed text-sm text-justify-prose">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-5 border-t border-navy-100/70">
                      <Link
                        to={item.link}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors group"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight size={15} className="text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: One coordinated institutional relationship */}
      <section className="bg-navy-900 py-16 md:py-24 text-white border-y border-white/10">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="max-w-3xl mx-auto text-center">
            <h2 className="mt-4 font-display text-xl sm:text-3xl md:text-4xl text-white font-semibold leading-tight">
              One coordinated institutional relationship
            </h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-5 text-navy-200 text-base md:text-lg leading-relaxed">
              Bring consultation, engagement planning, specialist alignment, stakeholder communication and progress review into a clearly defined partnership.
            </p>
          </Reveal>

          {/* Relationship Process Strip */}
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
            {RELATIONSHIP_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.step} delay={idx * 80} className="flex h-full">
                <SpotlightCard 
                  className="w-full bg-navy-800/80 rounded-xl p-4 sm:p-6 border border-white/10 hover:border-gold-400/40 transition-colors duration-200 flex flex-col justify-between"
                  spotlightColor="rgba(0, 242, 254, 0.18)"
                >
                  <div>
                    <span className="font-display text-gold-400 font-semibold text-sm tracking-wider">
                      {pillar.step}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-white font-display">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-navy-200 leading-relaxed font-body">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-gold-300">
                    <CheckCircle2 size={12} />
                    <span>Agreed milestone</span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/about#how-we-work"
              className="btn-ghost group inline-flex items-center gap-2"
            >
              <Workflow size={16} className="text-gold-400" />
              <span>Explore How We Work</span>
              <ArrowRight size={14} className="text-gold-400 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Confidence through clarity */}
      <section className="relative bg-white py-16 md:py-24">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10">
          <Reveal className="text-center max-w-3xl mx-auto">
            <h2 className="section-heading mt-4">
              Confidence through clarity
            </h2>
            <div className="gold-rule mx-auto mt-5" />
            <p className="mt-5 text-navy-700 text-base md:text-lg leading-relaxed">
              Understand who will coordinate the engagement, how responsibilities are agreed and what your institution will review. Explore our founder’s background, delivery methodology and collaborative ecosystem.
            </p>
          </Reveal>

          {/* 3 Navigational Pathway Cards */}
          <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
            <Reveal delay={100} className="flex h-full">
              <SpotlightCard className="flex flex-col justify-between w-full bg-mist rounded-2xl p-4 sm:p-8 border border-navy-100 hover:border-gold-400 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mb-5 icon-box icon-entrance">
                    <Award size={20} />
                  </div>
                  <h4 className="font-display text-xl text-navy-900 font-semibold">
                    Founder &amp; Leadership
                  </h4>
                  <p className="mt-3 text-navy-700 text-sm leading-relaxed">
                    Led by Poovendhan Anbarasu, bringing competitive-examination insight, student mentoring, and institutional perspectives into purposeful learning design.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-navy-100/70">
                  <Link
                    to="/founder"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors group"
                  >
                    <span>View Founder Profile</span>
                    <ArrowRight size={14} className="text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={200} className="flex h-full">
              <SpotlightCard className="flex flex-col justify-between w-full bg-mist rounded-2xl p-4 sm:p-8 border border-navy-100 hover:border-gold-400 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mb-5 icon-box icon-entrance">
                    <Workflow size={20} />
                  </div>
                  <h4 className="font-display text-xl text-navy-900 font-semibold">
                    5-Stage Methodology
                  </h4>
                  <p className="mt-3 text-navy-700 text-sm leading-relaxed">
                    Discover → Design → Connect → Govern → Measure. A disciplined process providing clarity from the first discussion to the progress review.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-navy-100/70">
                  <Link
                    to="/about#how-we-work"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors group"
                  >
                    <span>View Delivery Method</span>
                    <ArrowRight size={14} className="text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={300} className="flex h-full">
              <SpotlightCard className="flex flex-col justify-between w-full bg-mist rounded-2xl p-4 sm:p-8 border border-navy-100 hover:border-gold-400 hover:shadow-lg transition-all duration-300">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mb-5 icon-box icon-entrance">
                    <Layers size={20} />
                  </div>
                  <h4 className="font-display text-xl text-navy-900 font-semibold">
                    Partnership Ecosystem
                  </h4>
                  <p className="mt-3 text-navy-700 text-sm leading-relaxed">
                    A connected framework with transparent responsibilities for institutions, Civiora, academic specialists, students, and parents.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-navy-100/70">
                  <Link
                    to="/about#partnership-ecosystem"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors group"
                  >
                    <span>Explore Ecosystem</span>
                    <ArrowRight size={14} className="text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing Invitation Section */}
      <section className="bg-navy-950 py-16 md:py-20 text-white border-t border-white/10">
        <div className="max-w-content mx-auto px-4 sm:px-6 md:px-10 text-center">
          <Reveal>
            <h2 className="mt-5 font-display text-2xl sm:text-3xl md:text-4xl text-white max-w-3xl mx-auto leading-snug font-semibold">
              What would your institution like to strengthen?
            </h2>
            <p className="mt-4 text-navy-200 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Share your priorities and explore an appropriate approach with Civiora.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="btn-primary w-full sm:w-auto text-center justify-center"
              >
                <span>Discuss an Institutional Partnership</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
