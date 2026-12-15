import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h13M3.5 10.5h13M3.5 15.5h6.5'/><circle cx='15.5' cy='18' r='2.5'/><path d='M18 18V11.5l2.5-1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.5' cy='18' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h13M3.5 10.5h13M3.5 15.5h6.5'/><path d='M18 18V11.5l2.5-1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15.5' cy='18' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h13M3.5 10.5h13M3.5 15.5h6.5'/><circle cx='15.5' cy='18' r='2.5'/><path d='M18 18V11.5l2.5-1'/></g>"};

register('playlist', drawings);

export default drawings;
