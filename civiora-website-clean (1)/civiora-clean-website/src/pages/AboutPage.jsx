import PageHeader from '../components/PageHeader';
import About from '../components/About';
import SEO from '../components/SEO';

const aboutHeaderDesktop = '/images/about-desktop.webp';
const aboutHeaderMobile = '/images/about-mobile.webp';

export default function AboutPage() {
  return (
    <div>
      <SEO
        title="About Civiora | Institutional Learning Partner"
        description="Learn about Civiora, who we work with across schools, colleges and universities, our five-stage delivery process, six collaboration pillars and partnership ecosystem."
        canonicalUrl="/about"
        preloadImage={aboutHeaderDesktop}
        preloadMobileImage={aboutHeaderMobile}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Civiora | Institutional Learning Partner',
          url: 'https://civiora.co.in/about',
          description:
            'Learn about Civiora, who we work with across schools, colleges and universities, our five-stage delivery process, six collaboration pillars and partnership ecosystem.',
          mainEntity: {
            '@id': 'https://civiora.co.in/#organization',
          },
        }}
      />
      <PageHeader
        h1="About Civiora"
        openingHeadline="Connecting institutional priorities with relevant expertise and coordinated execution."
        breadcrumbText="About"
        image={aboutHeaderDesktop}
        mobileImage={aboutHeaderMobile}
        imageAlt="Academic advisor and institutional representatives reviewing priorities and an activity calendar."
      />
      <About />
    </div>
  );
}
