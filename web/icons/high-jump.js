import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='12' r='2.5'/><path d='M8.75 9.5C10.5 5.25 16 4.25 19.5 8.5l.5 3.5'/><path d='M2.75 14.5h18.5M5 14.5v6M19 14.5v6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='12' r='2.5'/><path d='M7.2 8.9C9.3 3.6 16.6 2.3 20.85 7.45L18.9 9.8C15.9 6.2 11.6 7 10.3 10.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14.5h18.5M5 14.5v6M19 14.5v6'/><path d='M19.5 8.5l.5 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6' cy='12' r='2.5'/><path d='M7.2 8.9C9.3 3.6 16.6 2.3 20.85 7.45L18.9 9.8C15.9 6.2 11.6 7 10.3 10.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='12' r='2.5'/><path d='M8.75 9.5C10.5 5.25 16 4.25 19.5 8.5l.5 3.5'/><path d='M2.75 14.5h18.5M5 14.5v6M19 14.5v6'/></g>"};

register('high-jump', drawings);

export default drawings;
