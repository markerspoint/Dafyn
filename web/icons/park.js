import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.05' cy='8.41' r='4.55'/><path d='M8.05 12.96v7.18'/><path d='M12.84 12.24h7.66M12.84 15.59h7.66M13.8 15.59v4.31M19.54 15.59v4.31'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.05' cy='8.41' r='4.55'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.05 12.96v7.18'/><path d='M12.84 12.24h7.66M12.84 15.59h7.66M13.8 15.59v4.31M19.54 15.59v4.31'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.05' cy='8.41' r='4.55'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.05' cy='8.41' r='4.55'/><path d='M8.05 12.96v7.18'/><path d='M12.84 12.24h7.66M12.84 15.59h7.66M13.8 15.59v4.31M19.54 15.59v4.31'/></g>"};

register('park', drawings);

export default drawings;
