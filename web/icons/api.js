import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='6.5' width='6' height='11' rx='2.75'/><rect x='15.25' y='6.5' width='6' height='11' rx='2.75'/><circle cx='12' cy='12' r='2.25'/><path d='M8.75 12h1M14.25 12h1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='6.5' width='6' height='11' rx='2.75'/><rect x='15.25' y='6.5' width='6' height='11' rx='2.75'/><circle cx='12' cy='12' r='2.25'/><path d='M8.75 12h1M14.25 12h1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='2.75' y='6.5' width='6' height='11' rx='2.75'/><rect x='15.25' y='6.5' width='6' height='11' rx='2.75'/><circle cx='12' cy='12' r='2.25'/><path d='M8.75 12h1M14.25 12h1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='6.5' width='6' height='11' rx='2.75'/><rect x='15.25' y='6.5' width='6' height='11' rx='2.75'/><circle cx='12' cy='12' r='2.25'/><path d='M8.75 12h1M14.25 12h1'/></g>"};

register('api', drawings);

export default drawings;
