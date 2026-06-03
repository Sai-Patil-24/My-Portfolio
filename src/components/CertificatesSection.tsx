import ScrollDeck from './ScrollDeck';
import type { DeckCard } from './ScrollDeck';

const certificates: DeckCard[] = [
  {
    title: 'Introduction to Generative AI Studio',
    subtitle: 'Hands-on knowledge of generative AI concepts & Vertex AI',
    tags: ['genai', 'vertex ai', 'simplilearn'],
    image: '/Images/GEN AI STUDIO.png',
    date: 'May 2026',
    accentColor: '#FFB74D',
  },
  {
    title: 'GenAI Powered Data Analytics',
    subtitle: 'Tata Data Analytics Job Simulation',
    tags: ['data analytics', 'forage'],
    image: '/Images/FORGED.png',
    date: 'Apr 2026',
    accentColor: '#64B5F6',
  },
  {
    title: 'AI for Beginners',
    subtitle: "Foundational understanding of AI's impact & ethics",
    tags: ['ai ethics', 'hp life'],
    image: '/Images/AI FOR BEGINNER HP.jpg',
    date: 'Mar 2026',
    accentColor: '#FF8A65',
  },
  {
    title: 'Claude 101',
    subtitle: 'Prompt Engineering & Agentic Workflows via Anthropic',
    tags: ['claude', 'prompt engineering'],
    image: '/Images/Screenshot 2026-06-02 181930.png',
    date: 'Mar 2026',
    accentColor: '#A5D6A7',
  },
  {
    title: 'Data Structures & Algorithms',
    subtitle: 'Certified in DSA with real-world problem solving',
    tags: ['dsa', 'simplilearn'],
    image: '/Images/BASICS OF DSA SIMPLELEARN.png',
    date: 'Sep 2025',
    accentColor: '#CE93D8',
  },
  {
    title: 'Programming in JAVA',
    subtitle: 'Strong command over Java and application logic',
    tags: ['java', 'vit'],
    image: '/Images/Programming in JAVA.png',
    date: 'Nov 2025',
    accentColor: '#81C784',
  },
  {
    title: 'Fundamentals Of AI And ML',
    subtitle: 'Core algorithms, models, and real-world AI applications',
    tags: ['machine learning', 'vit'],
    image: '/Images/Fundamentals Of AI And ML Certificate.png',
    date: 'Sep 2025',
    accentColor: '#FFB74D',
  },
  {
    title: 'Python Essentials',
    subtitle: 'Foundation in core Python programming via Vityarthi',
    tags: ['python', 'vit'],
    image: '/Images/PYTHON ESSENTIAL VITYARTHI.png',
    date: 'Sep 2024',
    accentColor: '#64B5F6',
  },
];

export default function CertificatesSection() {
  return (
    <ScrollDeck
      items={certificates}
      sectionTitle="Certificates"
      sectionSubtitle="a growing collection of skills and knowledge"
    />
  );
}
