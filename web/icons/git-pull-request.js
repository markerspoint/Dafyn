import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='5.75' r='2.5'/><circle cx='6.5' cy='18.25' r='2.5'/><circle cx='17.5' cy='18.25' r='2.5'/><path d='M6.5 8.25v7.5M17.5 15.75V9.5a3 3 0 0 0-3-3H11.25M13.75 4l-2.5 2.5 2.5 2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='5.75' r='2.5'/><circle cx='6.5' cy='18.25' r='2.5'/><circle cx='17.5' cy='18.25' r='2.5'/><path d='M6.5 8.25v7.5M17.5 15.75V9.5a3 3 0 0 0-3-3H11.25M13.75 4l-2.5 2.5 2.5 2.5' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='6.5' cy='5.75' r='2.5'/><circle cx='6.5' cy='18.25' r='2.5'/><circle cx='17.5' cy='18.25' r='2.5'/><path d='M6.5 8.25v7.5M17.5 15.75V9.5a3 3 0 0 0-3-3H11.25M13.75 4l-2.5 2.5 2.5 2.5' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='5.75' r='2.5'/><circle cx='6.5' cy='18.25' r='2.5'/><circle cx='17.5' cy='18.25' r='2.5'/><path d='M6.5 8.25v7.5M17.5 15.75V9.5a3 3 0 0 0-3-3H11.25M13.75 4l-2.5 2.5 2.5 2.5'/></g>"};

register('git-pull-request', drawings);

export default drawings;
