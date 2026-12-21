import { renderToString } from 'react-dom/server';
import App from './App';
import type { Lang } from './data/seo';

export function render(lang: Lang, path = lang === 'en' ? '/en/' : '/'): string {
  return renderToString(<App initialLang={lang} initialPath={path} />);
}
