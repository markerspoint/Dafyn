import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='5.5' r='2.5'/><path d='M15.25 8v6.5a5.25 5.25 0 0 1-10.5 0V12l2.75 2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='5.5' r='2.5'/><path d='M15.25 8v6.5a5.25 5.25 0 0 1-10.5 0V12l2.75 2.5' fill='none' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='15.25' cy='5.5' r='2.5'/><path d='M15.25 8v6.5a5.25 5.25 0 0 1-10.5 0V12l2.75 2.5' fill='none' stroke-width='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='5.5' r='2.5'/><path d='M15.25 8v6.5a5.25 5.25 0 0 1-10.5 0V12l2.75 2.5'/></g>"};

register('webhook', drawings);

export default drawings;
