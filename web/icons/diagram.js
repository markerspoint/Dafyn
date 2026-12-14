import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.25' r='3'/><rect x='3.5' y='14.5' width='6' height='6' rx='2'/><path d='M17.5 13.5l3.25 3.5-3.25 3.5-3.25-3.5z'/><path d='M10.25 8.75l-3 4.5M13.75 8.75l2.75 3.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.25' r='3'/><rect x='3.5' y='14.5' width='6' height='6' rx='2'/><path d='M17.5 13.5l3.25 3.5-3.25 3.5-3.25-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 8.75l-3 4.5M13.75 8.75l2.75 3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='6.25' r='3'/><rect x='3.5' y='14.5' width='6' height='6' rx='2'/><path d='M17.5 13.5l3.25 3.5-3.25 3.5-3.25-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.25' r='3'/><rect x='3.5' y='14.5' width='6' height='6' rx='2'/><path d='M17.5 13.5l3.25 3.5-3.25 3.5-3.25-3.5z'/><path d='M10.25 8.75l-3 4.5M13.75 8.75l2.75 3.75'/></g>"};

register('diagram', drawings);

export default drawings;
