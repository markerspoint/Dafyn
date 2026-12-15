import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.25' cy='6' r='3'/><circle cx='6.75' cy='12' r='3'/><circle cx='17.25' cy='18' r='3'/><path d='M9.35 10.5l5.3-3M9.35 13.5l5.3 3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.25' cy='6' r='3'/><circle cx='6.75' cy='12' r='3'/><circle cx='17.25' cy='18' r='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.35 10.5l5.3-3M9.35 13.5l5.3 3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='17.25' cy='6' r='3'/><circle cx='6.75' cy='12' r='3'/><circle cx='17.25' cy='18' r='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.25' cy='6' r='3'/><circle cx='6.75' cy='12' r='3'/><circle cx='17.25' cy='18' r='3'/><path d='M9.35 10.5l5.3-3M9.35 13.5l5.3 3'/></g>"};

register('share', drawings);

export default drawings;
