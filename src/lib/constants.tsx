import { RoadmapItem, VisionItem, HowItWorksBlock, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Our Vision', href: '#vision' },
  { label: 'Roadmap', href: '#roadmap' },
];

export const ROADMAP_DATA: RoadmapItem[] = [
  {
    version: 'V0',
    title: 'Foundation: Controlled Detection',
    status: 'completed',
    items: ['Poker bot detection in a controlled environment', 'Basic bot pattern identification', 'Ground truth dataset generation', 'Risk scoring system with evidence support', 'Validator metrics framework']
  },
  {
    version: 'V1',
    title: 'Advanced Detection & API',
    status: 'in-progress',
    items: ['Sophisticated bot detection (timing, adaptation)', 'Diverse human player behavioral modeling', 'Open API for platform integration', 'Detection dashboard with player insights', 'Early detection capabilities']
  },
  {
    version: 'V2',
    title: 'Multi-Platform Expansion',
    status: 'upcoming',
    isMajor: true,
    items: ['Real-time in-game detection', 'Platform-agnostic detection framework', 'Anti-overfitting unseen bot evaluation', 'Score calibration for reliability', 'Extended game format support']
  },
  {
    version: 'V3',
    title: 'Commercial Scale',
    status: 'upcoming',
    items: ['Platform pilot programs integration', 'Comprehensive API/SDK suite', 'Risk evidence dashboard for operators', 'Automated action workflows', 'Multi-game extension']
  },
  {
    version: 'V4',
    title: 'Global Trust Infrastructure',
    status: 'upcoming',
    items: ['Cross-platform behavioral analysis', 'Social trading & marketplace integration', 'Automated dataset evolution', 'Developer marketplace for tools', 'Universal behavior validation']
  }
];

export const VISION_DATA: VisionItem[] = [
  {
    title: 'Gaming Is Where It Starts',
    content: "Starting with poker and online gaming platforms, we're validating our detection system in the most challenging environment: high-stakes games where bots actively evolve to mimic human behavior. Gaming provides the perfect laboratory — observable behavior, measurable outcomes, and undeniable value."
  },
  {
    title: 'The Universal Trust Layer',
    content: "Real-time detection and risk scoring across platforms.",
    points: [
      'Pre-game and in-game bot identification',
      'Multi-platform behavioral analysis',
      'Risk scoring with explainable evidence',
      'API/SDK for seamless integration',
      'Detection dashboard for security teams',
      'Automated action workflows'
    ]
  },
  {
    title: 'Continuous Improvement',
    content: "As the subnet scales, the Bittensor network benefits from growing demand while platforms access increasingly sophisticated detection. This creates a virtuous cycle: more platforms generate more data, improving models and attracting more network participants."
  }
];

export const HOW_IT_WORKS_DATA: HowItWorksBlock[] = [
  {
    title: "The Bot Crisis",
    content: "Online platforms face a growing threat: sophisticated bots participating alongside humans in games, trading, and competitive environments. The consequences are severe: loss of user trust, degraded experience, and revenue loss. Traditional detection methods fail against evolving bot strategies.",
    imageType: 'problem'
  },
  {
    title: "AI-Powered Detection",
    content: "AceGuard detects bots through continuous behavioral analysis, producing risk scores backed by explainable evidence. Our subnet leverages controlled ground truth datasets, pattern analysis, and evolutionary training to provide actionable intelligence with low false positive rates.",
    imageType: 'solution'
  },
  {
    title: "Built for Scale and Evolution",
    content: "AceGuard serves the entire digital trust ecosystem: Gaming platforms defending against automated players, trading platforms identifying manipulation, and competitive environments protecting integrity. Clients can build on our open API to integrate detection seamlessly.",
    imageType: 'ecosystem'
  },
  {
    title: "Powered by Decentralization",
    content: "Built on Bittensor’s decentralized AI infrastructure, AceGuard employs miners power to deliver objective, reproducible evaluation, continuous model improvement, and a transparent detection methodology, where trust emerges from open competition between independently trained models rather than centralized control.",
    imageType: 'bittensor'
  }
];

export const UNSPLASH_IMAGES = {
  problem: "https://images.squarespace-cdn.com/content/v1/5b15aa2f0dbda319c6b8f4ec/1614617630554-KCYT00OK32AFXN1EJLS9/12+Software+Bot+Limitations.jpg?auto=format&fit=crop&q=80&w=800",
  solution: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  ecosystem: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
  bittensor: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800"
};