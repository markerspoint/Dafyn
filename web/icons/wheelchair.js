import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.5' cy='4.75' r='2'/><path d='M9.5 9v5h5.5l2.5 5.5h2'/><path d='M6.75 11.5a5.5 5.5 0 1 0 7.75 7'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.5' cy='4.75' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9v5h5.5l2.5 5.5h2'/><path d='M6.75 11.5a5.5 5.5 0 1 0 7.75 7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='9.5' cy='4.75' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.5' cy='4.75' r='2'/><path d='M9.5 9v5h5.5l2.5 5.5h2'/><path d='M6.75 11.5a5.5 5.5 0 1 0 7.75 7'/></g>"};

register('wheelchair', drawings);

export default drawings;
