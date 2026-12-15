import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.55 3.95c.95-.4 1.9.55 1.5 1.5l-6.15 14.5c-.4.95-1.75.9-2.05-.1l-1.75-5.75a1.5 1.5 0 0 0-1-1l-5.75-1.75c-1-.3-1.05-1.65-.1-2.05z'/></g>"};

register('navigation-arrow', drawings);

export default drawings;
