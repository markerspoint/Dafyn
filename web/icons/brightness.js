import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.75'/><path d='M18.6 12L20.6 12M16.67 16.67L18.08 18.08M12 18.6L12 20.6M7.33 16.67L5.92 18.08M5.4 12L3.4 12M7.33 7.33L5.92 5.92M12 5.4L12 3.4M16.67 7.33L18.08 5.92'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.6 12L20.6 12M16.67 16.67L18.08 18.08M12 18.6L12 20.6M7.33 16.67L5.92 18.08M5.4 12L3.4 12M7.33 7.33L5.92 5.92M12 5.4L12 3.4M16.67 7.33L18.08 5.92'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='12' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.75'/><path d='M18.6 12L20.6 12M16.67 16.67L18.08 18.08M12 18.6L12 20.6M7.33 16.67L5.92 18.08M5.4 12L3.4 12M7.33 7.33L5.92 5.92M12 5.4L12 3.4M16.67 7.33L18.08 5.92'/></g>"};

register('brightness', drawings);

export default drawings;
