import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13 9 10.25 14M13 9 9.75 8.25 7.75 10.75M13 9l2.25 3.25 3 .5M10.25 14l3.75 2.5-1 4.5M10.25 14l-2 3.75H4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13.88 9.48 12.12 8.52 9.37 13.52 11.13 14.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 9 10.25 14M13 9 9.75 8.25 7.75 10.75M13 9l2.25 3.25 3 .5M10.25 14l3.75 2.5-1 4.5M10.25 14l-2 3.75H4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13.88 9.48 12.12 8.52 9.37 13.52 11.13 14.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13 9 10.25 14M13 9 9.75 8.25 7.75 10.75M13 9l2.25 3.25 3 .5M10.25 14l3.75 2.5-1 4.5M10.25 14l-2 3.75H4.5'/></g>"};

register('running', drawings);

export default drawings;
