import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='14.75' r='3.25'/><circle cx='16.75' cy='14.75' r='3.25'/><path d='M4 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15M13.5 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='14.75' r='3.25'/><circle cx='16.75' cy='14.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15M13.5 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='7.25' cy='14.75' r='3.25'/><circle cx='16.75' cy='14.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='14.75' r='3.25'/><circle cx='16.75' cy='14.75' r='3.25'/><path d='M4 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15M13.5 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15'/></g>"};

register('quote', drawings);

export default drawings;
