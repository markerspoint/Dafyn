import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.25' r='2'/><circle cx='18' cy='5.25' r='2'/><path d='M6 7.25v1.5a4 4 0 0 0 1.5 3.1L12 15.5M18 7.25v1.5a4 4 0 0 1-1.5 3.1L12 15.5v2.5'/><path d='M9 17.5l3 3 3-3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.25' r='2'/><circle cx='18' cy='5.25' r='2'/><path d='M9 17.5h6l-3 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7.25v1.5a4 4 0 0 0 1.5 3.1L12 15.5M18 7.25v1.5a4 4 0 0 1-1.5 3.1L12 15.5v2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='6' cy='5.25' r='2'/><circle cx='18' cy='5.25' r='2'/><path d='M9 17.5h6l-3 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.25' r='2'/><circle cx='18' cy='5.25' r='2'/><path d='M6 7.25v1.5a4 4 0 0 0 1.5 3.1L12 15.5M18 7.25v1.5a4 4 0 0 1-1.5 3.1L12 15.5v2.5'/><path d='M9 17.5l3 3 3-3'/></g>"};

register('merge', drawings);

export default drawings;
