import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5h3.75M12.75 7.5h7.75M3.5 16.5h10M19 16.5h1.5'/><circle cx='10' cy='7.5' r='2.75'/><circle cx='16.25' cy='16.5' r='2.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='7.5' r='2.75'/><circle cx='16.25' cy='16.5' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5h3.75M12.75 7.5h7.75M3.5 16.5h10M19 16.5h1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10' cy='7.5' r='2.75'/><circle cx='16.25' cy='16.5' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5h3.75M12.75 7.5h7.75M3.5 16.5h10M19 16.5h1.5'/><circle cx='10' cy='7.5' r='2.75'/><circle cx='16.25' cy='16.5' r='2.75'/></g>"};

register('sliders', drawings);

export default drawings;
