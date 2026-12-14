export interface ChatConfig {
  siteKey: string;
  apiPath?: string;
  name: string;
  subtitle: string;
  avatar?: string;
  greeting: string;
  teaser?: string;
  placeholder?: string;
  disclaimer?: string;
  suggestions?: string[];
  actions?: { label: string; href: string }[];
  /** CSS custom properties (see chatbot.css) that colour the widget. */
  theme?: Record<string, string>;
}

/** Everything site-specific about the chat widget. The knowledge the AI answers from lives in api/_chatKnowledge.ts. */
export const chatConfig: ChatConfig = {
  siteKey: 'fairclaim',
  apiPath: '/api/chat',
  name: 'Fairclaim Assistant',
  subtitle: 'Online · Ask about the foundation',
  avatar: '/brand/fairclaim-emblem-sm.png',
  greeting:
    'Hello, I’m the **Fairclaim Foundation** assistant.\n\nAsk me about the foundation’s purpose, its proposed focus areas, or how to get in touch.',
  teaser: 'Questions about Fairclaim Foundation? I can help.',
  placeholder: 'Ask about the foundation…',
  disclaimer: 'AI assistant · answers may be imperfect. This chat is not legal advice.',
  suggestions: [
    'What does the foundation do?',
    'How can I contact you?',
    'What are the focus areas?',
    'How do I get in touch?',
  ],
  actions: [
    { label: '✉ Contact page', href: '/contact' },
  ],
  theme: {
    '--cbx-accent': '#075da8',
    '--cbx-accent-2': '#0a73c7',
    '--cbx-on-accent': '#ffffff',
    '--cbx-head-bg': 'linear-gradient(135deg, #071f46, #0d2c5e)',
    '--cbx-head-text': '#f6f3ea',
    '--cbx-chip': '#075da8',
    '--cbx-link': '#075da8',
    '--cbx-bg': '#ffffff',
    '--cbx-surface': '#f3f1ea',
    '--cbx-text': '#17283e',
    '--cbx-muted': '#526175',
    '--cbx-border': 'rgba(7, 31, 70, 0.13)',
    '--cbx-user-bg': '#075da8',
    '--cbx-font': '"Plus Jakarta Sans Variable", system-ui, -apple-system, "Segoe UI", sans-serif',
    '--cbx-right': '1rem',
    '--cbx-bottom': '1.5rem',
  },
};
