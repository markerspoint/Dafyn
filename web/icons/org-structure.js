import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.25' r='2.5'/><circle cx='5.75' cy='18.25' r='2.5'/><circle cx='18.25' cy='18.25' r='2.5'/><path d='M12 8.25v3.25M5.75 15.25v-1.75a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.25' r='2.5'/><circle cx='5.75' cy='18.25' r='2.5'/><circle cx='18.25' cy='18.25' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25v3.25M5.75 15.25v-1.75a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='5.25' r='2.5'/><circle cx='5.75' cy='18.25' r='2.5'/><circle cx='18.25' cy='18.25' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.25' r='2.5'/><circle cx='5.75' cy='18.25' r='2.5'/><circle cx='18.25' cy='18.25' r='2.5'/><path d='M12 8.25v3.25M5.75 15.25v-1.75a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v1.75'/></g>"};

register('org-structure', drawings);

export default drawings;
