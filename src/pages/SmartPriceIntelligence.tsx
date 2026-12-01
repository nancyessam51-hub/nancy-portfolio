
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  CheckCircle2,
  Database,
  Eye,
  FileText,
  Heart,
  Image as ImageIcon,
  Layers,
  LineChart,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';

import '../styles/SmartPriceIntelligence.css';

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const b2cFeatures: Feature[] = [
  {
    icon: Search,
    title: 'Smart Product Search',
    description:
      'Search for products using text or a hybrid image search that combines an uploaded image with additional product details.',
  },
  {
    icon: Layers,
    title: 'Intelligent Product Matching',
    description:
      'Identify exact products and distinguish between different models, storage capacities, colors, sizes, and variants.',
  },
  {
    icon: BarChart3,
    title: 'Price Comparison',
    description:
      'Compare offers from different retailers, review price differences, and find the most competitive offer for the same product.',
  },
  {
    icon: LineChart,
    title: 'Price History & Trends',
    description:
      'Explore historical price movements, identify price trends, and understand how a product’s price has changed over time.',
  },
  {
    icon: Heart,
    title: 'Wishlist & Saved Products',
    description:
      'Save products in a personal wishlist and keep track of products that matter most.',
  },
  {
    icon: Bell,
    title: 'Smart Price Alerts',
    description:
      'Set a target price and receive an alert when a product reaches that price or becomes cheaper.',
  },
];

const b2bFeatures: Feature[] = [
  {
    icon: Eye,
    title: 'Competitor Monitoring',
    description:
      'Monitor selected competitors, track their product prices, and discover relevant competitors through AI-assisted suggestions.',
  },
  {
    icon: BarChart3,
    title: 'Market Analytics',
    description:
      'Explore market trends, compare pricing patterns, and understand how products perform across the market.',
  },
  {
    icon: Target,
    title: 'Price Positioning',
    description:
      'Evaluate a business’s pricing position against competitors and identify potential pricing opportunities.',
  },
  {
    icon: Sparkles,
    title: 'AI Pricing Insights',
    description:
      'Receive AI-assisted insights and pricing recommendations while keeping final pricing decisions under business control.',
  },
  {
    icon: FileText,
    title: 'Business Reports',
    description:
      'Review historical pricing data and generate exportable reports to support business analysis and decision-making.',
  },
];

const intelligenceFeatures: Feature[] = [
  {
    icon: Database,
    title: 'Multi-Source Data Collection',
    description:
      'Collect product and pricing information through retailer APIs, affiliate product feeds, and permitted web scraping.',
  },
  {
    icon: Layers,
    title: 'Data Cleaning & Standardization',
    description:
      'Organize and standardize collected information to create consistent product records across different sources.',
  },
  {
    icon: Search,
    title: 'Product Matching Engine',
    description:
      'Match product listings using brand, model, model number, specifications, and variant attributes.',
  },
  {
    icon: TrendingUp,
    title: 'Price Database & History',
    description:
      'Maintain structured pricing records over time to support price comparisons, historical analysis, and market insights.',
  },
];

const matchingLevels = [
  {
    level: 'Exact Match',
    description:
      'The same product with matching model and variant specifications.',
  },
  {
    level: 'Close Match',
    description:
      'A closely related listing with minor differences that are clearly identified.',
  },
  {
    level: 'Similar Product',
    description:
      'A comparable alternative that is not presented as an exact match.',
  },
];

const trustPoints = [
  'Display the original retailer and product source.',
  'Provide a direct link to the original product listing.',
  'Show when the price was last updated.',
  'Clearly distinguish exact matches from similar products.',
  'Highlight differences between product variants.',
  'Avoid presenting uncertain or unverified data as confirmed information.',
  'Make the basis of AI-assisted recommendations transparent.',
];

const technologies = [
  'React',
  'TypeScript',
  'Vite',
  'React Router',
  'Axios',
  'Lucide React',
  'Motion',
  'Recharts',
];

const galleryImages = [
  {
    src: '/images/smart-price-intelligence/Dashboard.png',
    title: 'Main Dashboard',
    description:
      'An overview of the platform and its main shopping intelligence features.',
  },
  {
    src: '/images/smart-price-intelligence/show%20products.png',
    title: 'Product Discovery',
    description:
      'Explore available products and discover relevant shopping options.',
  },
  {
    src: '/images/smart-price-intelligence/All%20search%20result.png',
    title: 'All Search Results',
    description:
      'Browse product search results across different match categories.',
  },
  {
    src: '/images/smart-price-intelligence/Exact%20search%20result.png',
    title: 'Exact Match Results',
    description:
      'View products identified as exact matches.',
  },
  {
    src: '/images/smart-price-intelligence/simillar%20search%20result.png',
    title: 'Similar Product Matches',
    description:
      'Explore similar product alternatives separately from exact matches.',
  },
  {
    src: '/images/smart-price-intelligence/compare%20page.png',
    title: 'Product Comparison',
    description:
      'Compare product offers and review differences between available options.',
  },
  {
    src: '/images/smart-price-intelligence/changeprice%20analysis.png',
    title: 'Price Change Analysis',
    description:
      'Review product price changes and historical pricing information.',
  },
  {
    src: '/images/smart-price-intelligence/login.png',
    title: 'User Authentication',
    description:
      'The sign-in interface for platform users.',
  },
  {
    src: '/images/smart-price-intelligence/profile-settings.png',
    title: 'Profile & Settings',
    description:
      'Manage user profile information and account preferences.',
  },
];

function FeatureGrid({
  features,
  className = '',
}: {
  features: Feature[];
  className?: string;
}) {
  return (
    <div className={`spi-feature-grid ${className}`}>
      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <article className="spi-feature-card" key={feature.title}>
            <div className="spi-feature-icon">
              <Icon size={21} strokeWidth={1.7} />
            </div>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        );
      })}
    </div>
  );
}

export default function SmartPriceIntelligence() {
  return (
    <main className="spi-case-study">
      <div className="spi-container">
        <Link to="/#projects" className="spi-back-link">
          <ArrowLeft size={17} />
          <span>Back to Projects</span>
        </Link>

        {/* HERO */}

        <section className="spi-hero">
          <div className="spi-hero-content">
            <span className="spi-eyebrow">
              FULL-STACK PROJECT / CASE STUDY
            </span>

            <h1>
              SMART PRICE
              <span> INTELLIGENCE</span>
            </h1>

            <p className="spi-hero-subtitle">
              Price Comparison & Market Intelligence Platform
            </p>

            <p className="spi-hero-description">
              A smart platform designed to help consumers make informed
              purchasing decisions and empower businesses with market insights,
              competitor monitoring, and AI-assisted pricing intelligence.
            </p>

            <div className="spi-hero-tags">
              <span>B2C</span>
              <span>B2B</span>
              <span>AI-Assisted Insights</span>
              <span>Price Intelligence</span>
            </div>
          </div>

          <div className="spi-hero-visual">
            <div className="spi-visual-top">
              <span>PRICE INTELLIGENCE</span>
              <span className="spi-visual-dot" />
            </div>

            <div className="spi-visual-search">
              <Search size={18} />
              <span>Search products across retailers...</span>
            </div>

            <div className="spi-visual-metrics">
              <div>
                <span>Market Analysis</span>
                <strong>Compare</strong>
              </div>

              <div>
                <span>Price Tracking</span>
                <strong>Monitor</strong>
              </div>
            </div>

            <div className="spi-visual-chart">
              <div className="spi-chart-heading">
                <span>Price Trends</span>
                <TrendingUp size={18} />
              </div>

              <div className="spi-chart-bars" aria-hidden="true">
                {[38, 55, 44, 70, 58, 82, 67, 94, 76, 88, 63, 100].map(
                  (height, index) => (
                    <span
                      key={index}
                      style={{ height: `${height}%` }}
                    />
                  ),
                )}
              </div>

              <div className="spi-chart-caption">
                <span>Historical Data</span>
                <span>Market Insights</span>
              </div>
            </div>

            <div className="spi-visual-footer">
              <ShieldCheck size={16} />
              <span>Transparent product & pricing information</span>
            </div>
          </div>
        </section>

        {/* 01 - OVERVIEW */}

        <section className="spi-section spi-overview">
          <div className="spi-section-heading">
            <span className="spi-section-number">01 / OVERVIEW</span>
            <h2>One Platform. Two Perspectives.</h2>
            <p>
              Smart Price Intelligence connects consumer price comparison with
              business market intelligence in one platform.
            </p>
          </div>

          <div className="spi-overview-grid">
            <article className="spi-overview-card">
              <div className="spi-overview-icon">
                <ShoppingBag size={23} />
              </div>

              <span className="spi-card-label">FOR CONSUMERS</span>
              <h3>Smarter Shopping Decisions</h3>

              <p>
                Help consumers discover products, compare accurate offers,
                follow price changes, and identify better purchasing
                opportunities.
              </p>
            </article>

            <article className="spi-overview-card">
              <div className="spi-overview-icon">
                <Users size={23} />
              </div>

              <span className="spi-card-label">FOR BUSINESSES</span>
              <h3>Data-Driven Market Decisions</h3>

              <p>
                Give businesses the tools to monitor competitors, analyze
                market behavior, evaluate price positioning, and make informed
                pricing decisions.
              </p>
            </article>
          </div>

          <p className="spi-note">
            The platform is designed to serve the Egyptian market first, with
            an architecture that can support expansion into other markets.
          </p>
        </section>

        {/* 02 - B2C */}

        <section className="spi-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">02 / B2C SOLUTIONS</span>
            <h2>A Better Way to Shop</h2>
            <p>
              Give consumers the information they need to compare products
              confidently instead of searching across multiple stores
              manually.
            </p>
          </div>

          <FeatureGrid features={b2cFeatures} />
        </section>

        {/* 03 - B2B */}

        <section className="spi-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">03 / B2B SOLUTIONS</span>
            <h2>Market Intelligence for Businesses</h2>
            <p>
              Turn market and competitor data into meaningful insights that
              help businesses understand their position and evaluate
              opportunities.
            </p>
          </div>

          <FeatureGrid features={b2bFeatures} />
        </section>

        {/* 04 - PRODUCT MATCHING */}

        <section className="spi-section spi-matching-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">
              04 / PRODUCT MATCHING INTELLIGENCE
            </span>

            <h2>Compare the Right Products</h2>

            <p>
              Accurate comparison starts with identifying whether two listings
              actually represent the same product and variant.
            </p>
          </div>

          <div className="spi-matching-intro">
            <div className="spi-matching-icon">
              <ImageIcon size={25} />
            </div>

            <div>
              <h3>Hybrid Product Search</h3>

              <p>
                Users can search using product text or combine an uploaded
                image with additional details to improve product identification
                and matching accuracy.
              </p>
            </div>
          </div>

          <div className="spi-matching-levels">
            {matchingLevels.map((item, index) => (
              <article className="spi-matching-card" key={item.level}>
                <span>0{index + 1}</span>
                <h3>{item.level}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="spi-variant-note">
            <CheckCircle2 size={19} />

            <p>
              <strong>Variant-aware comparison:</strong> Product matching
              considers brand, model, storage, color, size, and specifications.
              For example, a 256GB phone should not be treated as an exact match
              for its 512GB version.
            </p>
          </div>
        </section>

        {/* 05 - DATA ENGINE */}

        <section className="spi-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">
              05 / DATA & INTELLIGENCE ENGINE
            </span>

            <h2>Turning Data into Intelligence</h2>

            <p>
              The platform is designed around a structured data pipeline that
              collects, standardizes, matches, and tracks product and pricing
              information.
            </p>
          </div>

          <FeatureGrid
            features={intelligenceFeatures}
            className="spi-engine-grid"
          />

          <div className="spi-data-flow">
            <div>
              <span>01</span>
              <strong>Data Sources</strong>
              <small>APIs · Product Feeds · Permitted Scraping</small>
            </div>

            <ArrowUpRight size={19} />

            <div>
              <span>02</span>
              <strong>Data Processing</strong>
              <small>Cleaning · Standardization · Matching</small>
            </div>

            <ArrowUpRight size={19} />

            <div>
              <span>03</span>
              <strong>Market Intelligence</strong>
              <small>Comparison · History · Insights</small>
            </div>
          </div>
        </section>

        {/* 06 - TRUST */}

        <section className="spi-section spi-trust-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">
              06 / TRUST & TRANSPARENCY
            </span>

            <h2>Intelligence You Can Trust</h2>

            <p>
              Price comparison is only useful when users can understand where
              the information comes from and how reliable the comparison is.
            </p>
          </div>

          <div className="spi-trust-layout">
            <div className="spi-trust-intro">
              <ShieldCheck size={34} />

              <h3>Transparency at Every Step</h3>

              <p>
                Clear sources, visible update times, and honest product
                matching help users make decisions based on understandable
                information.
              </p>
            </div>

            <ul className="spi-trust-list">
              {trustPoints.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="spi-business-boundary">
            <strong>Important platform boundary</strong>

            <p>
              Smart Price Intelligence is an independent comparison and
              intelligence platform, not a marketplace. Purchases are completed
              through the original retailers. The platform does not own
              retailer inventory or handle payment, shipping, or returns.
            </p>
          </div>
        </section>

        {/* 07 - TECHNOLOGIES */}

        <section className="spi-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">07 / TECHNOLOGIES</span>

            <h2>Frontend Technologies</h2>

            <p>
              The completed frontend is built with a modern React and
              TypeScript stack, with dedicated tools for navigation, data
              visualization, and user interactions.
            </p>
          </div>

          <div className="spi-tech-grid">
            {technologies.map((technology) => (
              <div className="spi-tech-item" key={technology}>
                <CheckCircle2 size={16} />
                <span>{technology}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 08 - PROJECT GALLERY */}

        <section className="spi-section spi-gallery-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">08 / PROJECT GALLERY</span>

            <h2>Inside the Platform</h2>

            <p>
              A closer look at the completed frontend screens, from product
              discovery and search results to comparison, price analysis, and
              user account pages.
            </p>
          </div>

          <div className="spi-gallery-grid">
            {galleryImages.map((image, index) => (
              <article className="spi-gallery-item" key={image.src}>
                <div className="spi-gallery-image">
                  <img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                  />

                  <span className="spi-gallery-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="spi-gallery-caption">
                  <h3>{image.title}</h3>
                  <p>{image.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 09 - DEVELOPMENT STATUS */}

        <section className="spi-section spi-status-section">
          <div className="spi-section-heading">
            <span className="spi-section-number">
              09 / DEVELOPMENT STATUS
            </span>

            <h2>Where the Project Stands</h2>

            <p>
              The project is being developed in stages, with the user-facing
              experience completed before backend implementation begins.
            </p>
          </div>

          <div className="spi-status-grid">
            <article className="spi-status-card">
              <div className="spi-status-top">
                <span className="spi-status-indicator completed" />
                <span>PHASE 01</span>
              </div>

              <h3>Frontend Development</h3>

              <p>
                User interface, page structure, and frontend interactions have
                been completed.
              </p>

              <strong className="spi-status-label">Completed</strong>
            </article>

            <article className="spi-status-card">
              <div className="spi-status-top">
                <span className="spi-status-indicator upcoming" />
                <span>PHASE 02</span>
              </div>

              <h3>Backend Development</h3>

              <p>
                Backend architecture, database integration, data collection,
                and platform services are planned for the next phase.
              </p>

              <strong className="spi-status-label upcoming-label">
                Upcoming
              </strong>
            </article>
          </div>
        </section>

        {/* CLOSING */}

        <section className="spi-closing">
          <span className="spi-eyebrow">
            SMARTER DECISIONS START WITH DATA
          </span>

          <h2>
            Making Market Information
            <span> More Meaningful.</span>
          </h2>

          <p>
            A platform concept built to make product pricing more transparent
            for consumers and market intelligence more accessible for
            businesses.
          </p>

          <Link to="/#projects" className="spi-closing-link">
            Explore More Projects
            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}
