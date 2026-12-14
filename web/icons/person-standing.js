import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.5' r='2.25'/><rect x='9.5' y='8.75' width='5' height='7' rx='2.5'/><path d='M9.75 10.25 7.5 14.75M14.25 10.25l2.25 4.5M10.75 15.75v5M13.25 15.75v5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.5' r='2.25'/><rect x='9.5' y='8.75' width='5' height='7' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 10.25 7.5 14.75M14.25 10.25l2.25 4.5M10.75 15.75v5M13.25 15.75v5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='4.5' r='2.25'/><rect x='9.5' y='8.75' width='5' height='7' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.5' r='2.25'/><rect x='9.5' y='8.75' width='5' height='7' rx='2.5'/><path d='M9.75 10.25 7.5 14.75M14.25 10.25l2.25 4.5M10.75 15.75v5M13.25 15.75v5'/></g>"};

register('person-standing', drawings);

export default drawings;
