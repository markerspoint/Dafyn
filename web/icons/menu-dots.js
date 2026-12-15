import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='4.7' cy='12' r='1.82'/><circle cx='12' cy='12' r='1.82'/><circle cx='19.3' cy='12' r='1.82'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.2' cy='12' r='1.94'/><circle cx='12' cy='12' r='1.94'/><circle cx='18.8' cy='12' r='1.94'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='4.7' cy='12' r='2.08'/><circle cx='12' cy='12' r='2.08'/><circle cx='19.3' cy='12' r='2.08'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='4.7' cy='12' r='1.82'/><circle cx='12' cy='12' r='1.82'/><circle cx='19.3' cy='12' r='1.82'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.2' cy='12' r='1.94'/><circle cx='12' cy='12' r='1.94'/><circle cx='18.8' cy='12' r='1.94'/></g>"};

register('menu-dots', drawings);

export default drawings;
