import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='6.5' r='2.75'/><circle cx='17.75' cy='8.75' r='2.75'/><circle cx='9.5' cy='17.75' r='2.75'/><path d='M9 7.05l6 1.15M16.1 11.05l-4.95 4.4M7.05 9.15l1.65 5.95'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='6.5' r='2.75'/><circle cx='17.75' cy='8.75' r='2.75'/><circle cx='9.5' cy='17.75' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 7.05l6 1.15M16.1 11.05l-4.95 4.4M7.05 9.15l1.65 5.95'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='6.25' cy='6.5' r='2.75'/><circle cx='17.75' cy='8.75' r='2.75'/><circle cx='9.5' cy='17.75' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='6.5' r='2.75'/><circle cx='17.75' cy='8.75' r='2.75'/><circle cx='9.5' cy='17.75' r='2.75'/><path d='M9 7.05l6 1.15M16.1 11.05l-4.95 4.4M7.05 9.15l1.65 5.95'/></g>"};

register('graph', drawings);

export default drawings;
