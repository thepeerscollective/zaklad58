export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
export const img = (n: string) => `${BASE}/img/${n}.webp`;
export const href = (p: string) => `${BASE}${p}`;
export const ADDRESS = 'ul. Fabryczna 58, 31-553 Kraków Grzegórzki';
export const PHONE = '+48 12 333 33 33';
export const WA = '+48 600 058 058';
export const MAIL = 'hello@zaklad58.pl';

/** Inline in <head>: hides the page for a moment on EN visits so Polish never flashes. */
export const LANG_BOOT = `try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||(q!=='pl'&&localStorage.getItem('lang')==='en')){document.documentElement.classList.add('tr');document.documentElement.lang='en';setTimeout(function(){document.documentElement.classList.remove('tr')},1500)}}catch(e){}`;
