import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.75' r='3.75'/><rect x='8.75' y='12.75' width='6.5' height='6' rx='2.5'/><path d='M9 14 6.25 16.25M15 14l2.75 2.25M10.75 18.75v2M13.25 18.75v2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.75' r='3.75'/><rect x='8.75' y='12.75' width='6.5' height='6' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 14 6.25 16.25M15 14l2.75 2.25M10.75 18.75v2M13.25 18.75v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='6.75' r='3.75'/><rect x='8.75' y='12.75' width='6.5' height='6' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.75' r='3.75'/><rect x='8.75' y='12.75' width='6.5' height='6' rx='2.5'/><path d='M9 14 6.25 16.25M15 14l2.75 2.25M10.75 18.75v2M13.25 18.75v2'/></g>"};

register('child', drawings);

export default drawings;
