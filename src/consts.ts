// Site-wide constants. Edit these to make the blog your own.
export const SITE_TITLE = 'Emmanuel Okedele';
export const SITE_DESCRIPTION =
  'Full-stack software engineer working on AI/ML research and applications.';
export const AUTHOR = 'Emmanuel Okedele';

// Optional social links shown in the footer. Leave empty to hide.
export const SOCIAL_LINKS = [
  { href: 'https://github.com/Ok3ks', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/emmanuel-okedele-7654a01b0', label: 'LinkedIn' },
  { href: 'mailto:okedeleayodeji60@outlook.com', label: 'Email' },
];

export const TALKS: {
  title: string;
  video: string;
  start?: string | number;
  event?: string;
  date?: string;
}[] = [
  {
    title: 'From Open Weights to Trusted Models',
    video: 'https://www.youtube.com/watch?v=cqbJuak0NWI',
    event: 'Swiss Python Summit',
    date: '2026-10-23',
  },
  {
    title: 'LNNs, TFMs, and Building Beyond GenAI',
    video: 'https://www.youtube.com/watch?v=rzrULkgziAQ',
    start: '1:37:00',
    event: 'AI Signals #33',
    date: '2026-07-24',
  },
];

export const EXTERNAL_FEEDS: { source: string; url: string }[] = [
  { source: 'Medium', url: 'https://medium.com/feed/@emmanuelokedele' },
  { source: 'Substack', url: 'https://emmanuel-okedele.substack.com/feed' }
];
