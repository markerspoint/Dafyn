import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.88' width='17' height='8' rx='3'/><circle cx='6.75' cy='17.38' r='2.75'/><path d='M12.25 15.63h7.25M12.25 19.13h4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.88' width='17' height='8' rx='3'/><circle cx='6.75' cy='17.38' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 15.63h7.25M12.25 19.13h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.88' width='17' height='8' rx='3'/><circle cx='6.75' cy='17.38' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.88' width='17' height='8' rx='3'/><circle cx='6.75' cy='17.38' r='2.75'/><path d='M12.25 15.63h7.25M12.25 19.13h4.5'/></g>"};

register('skeleton', drawings);

export default drawings;
