import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 17A8.25 8.25 0 0 1 18.03 13.13M6 17A4.75 4.75 0 0 1 13.67 13.26'/><path d='M14.25 21h5a2.25 2.25 0 0 0 .4-4.46 3.5 3.5 0 0 0-6.45-.9 2.7 2.7 0 0 0 1.05 5.36z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 21h5a2.25 2.25 0 0 0 .4-4.46 3.5 3.5 0 0 0-6.45-.9 2.7 2.7 0 0 0 1.05 5.36z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 17A8.25 8.25 0 0 1 18.03 13.13M6 17A4.75 4.75 0 0 1 13.67 13.26'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M14.25 21h5a2.25 2.25 0 0 0 .4-4.46 3.5 3.5 0 0 0-6.45-.9 2.7 2.7 0 0 0 1.05 5.36z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 17A8.25 8.25 0 0 1 18.03 13.13M6 17A4.75 4.75 0 0 1 13.67 13.26'/><path d='M14.25 21h5a2.25 2.25 0 0 0 .4-4.46 3.5 3.5 0 0 0-6.45-.9 2.7 2.7 0 0 0 1.05 5.36z'/></g>"};

register('rainbow-cloud', drawings);

export default drawings;
