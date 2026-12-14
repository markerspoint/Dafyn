import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='7.5' r='2.5'/><path d='M6.75 8.25v7.5M17.25 10v.75a4.25 4.25 0 0 1-4.25 4.25H6.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='7.5' r='2.5'/><path d='M6.75 8.25v7.5M17.25 10v.75a4.25 4.25 0 0 1-4.25 4.25H6.75' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='7.5' r='2.5'/><path d='M6.75 8.25v7.5M17.25 10v.75a4.25 4.25 0 0 1-4.25 4.25H6.75' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='5.75' r='2.5'/><circle cx='6.75' cy='18.25' r='2.5'/><circle cx='17.25' cy='7.5' r='2.5'/><path d='M6.75 8.25v7.5M17.25 10v.75a4.25 4.25 0 0 1-4.25 4.25H6.75'/></g>"};

register('git-branch', drawings);

export default drawings;
