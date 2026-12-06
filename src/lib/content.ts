import { getCollection } from 'astro:content';
export const categories = { guide: 'Guide', soluzioni: 'Soluzioni', test: 'Test', recensioni: 'Recensioni' };
export async function allContent() { return (await getCollection('articoli', ({data}) => import.meta.env.DEV || !data.draft)).sort((a,b) => b.data.date.valueOf()-a.data.date.valueOf()); }
export async function articles() { return (await allContent()).filter(item => item.data.section !== 'progetto'); }
