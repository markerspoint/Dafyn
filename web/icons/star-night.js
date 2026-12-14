import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 4.77A8.25 8.25 0 1 0 18.69 14.02A6.5 6.5 0 0 1 9.93 4.77z'/><path d='M18 2.5c0.6 2.25 0.75 2.4 3 3c-2.25 0.6 -2.4 0.75 -3 3c-0.6 -2.25 -0.75 -2.4 -3 -3c2.25 -0.6 2.4 -0.75 3 -3z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 4.77A8.25 8.25 0 1 0 18.69 14.02A6.5 6.5 0 0 1 9.93 4.77z'/><path d='M18 2.5c0.6 2.25 0.75 2.4 3 3c-2.25 0.6 -2.4 0.75 -3 3c-0.6 -2.25 -0.75 -2.4 -3 -3c2.25 -0.6 2.4 -0.75 3 -3z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M9.93 4.77A8.25 8.25 0 1 0 18.69 14.02A6.5 6.5 0 0 1 9.93 4.77z'/><path d='M18 2.5c0.6 2.25 0.75 2.4 3 3c-2.25 0.6 -2.4 0.75 -3 3c-0.6 -2.25 -0.75 -2.4 -3 -3c2.25 -0.6 2.4 -0.75 3 -3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 4.77A8.25 8.25 0 1 0 18.69 14.02A6.5 6.5 0 0 1 9.93 4.77z'/><path d='M18 2.5c0.6 2.25 0.75 2.4 3 3c-2.25 0.6 -2.4 0.75 -3 3c-0.6 -2.25 -0.75 -2.4 -3 -3c2.25 -0.6 2.4 -0.75 3 -3z'/></g>"};

register('star-night', drawings);

export default drawings;
