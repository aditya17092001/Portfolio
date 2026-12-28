import portfolio from './portfolio.json';
import { skillIcons, socialIcons } from './icons';

// Every image in src/img is bundled automatically; reference it in JSON by file name.
const images = import.meta.glob('../img/*.{png,jpg,jpeg,svg,webp,gif}', { eager: true, import: 'default' });
const imageByName = Object.fromEntries(
    Object.entries(images).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
);

// Accepts a file name from src/img, a full URL, or a path under /public. Returns undefined when empty.
export const resolveImage = (value) => {
    if (!value) return undefined;
    if (/^(https?:)?\/\//.test(value) || value.startsWith('/') || value.startsWith('data:')) return value;
    const found = imageByName[value.toLowerCase()];
    if (!found) console.warn(`[portfolio] image "${value}" not found in src/img`);
    return found;
};

const isUrl = (v) => typeof v === 'string' && (/^(https?:)?\/\//.test(v) || v.startsWith('/'));

const initials = (name = '') => (
    <div className='h-full w-full flex items-center justify-center rounded-full bg-gray-600 text-white font-bold text-lg'>
        {name.slice(0, 2).toUpperCase()}
    </div>
);

// Icon lookup: built-in key -> URL/file image -> initials fallback.
const iconFor = (map, icon, name) => {
    const key = (icon || name || '').toLowerCase();
    if (map[key]) return map[key];
    const src = isUrl(icon) ? icon : resolveImage(icon);
    if (src) return <img src={src} alt={name} className='h-full w-full object-contain' />;
    return initials(name);
};

export const skillIcon = (skill) => iconFor(skillIcons, skill.icon, skill.name);
export const socialIcon = (social) => iconFor(socialIcons, social.icon, social.name);

const list = (v) => (Array.isArray(v) ? v : []);

export const profile = portfolio.profile || {};
export const socials = list(portfolio.socials).filter((s) => s && s.url);
export const skills = list(portfolio.skills).filter((s) => s && s.name);
export const experience = list(portfolio.experience).filter((e) => e && e.company);
export const projects = list(portfolio.projects).filter((p) => p && p.title);
export const education = list(portfolio.education).filter((e) => e && e.institution);

export default portfolio;
