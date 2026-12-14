import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='11.75' r='2.25'/><path d='M3 15h18M5 15v5.5M19 15v5.5M8.25 9.5C9.5 5.5 15.25 4 18.25 8l1.75 1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='11.75' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15h18M5 15v5.5M19 15v5.5M8.25 9.5C9.5 5.5 15.25 4 18.25 8l1.75 1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='6.25' cy='11.75' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.25' cy='11.75' r='2.25'/><path d='M3 15h18M5 15v5.5M19 15v5.5M8.25 9.5C9.5 5.5 15.25 4 18.25 8l1.75 1.25'/></g>"};

register('high-jump', drawings);

export default drawings;
