import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7h3.25a2.5 2.5 0 1 1 4 0H15a2.5 2.5 0 0 1 2.5 2.5v1.75a2.5 2.5 0 1 1 0 4V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V9.5A2.5 2.5 0 0 1 6 7z' transform='translate(-.5 .25)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7h3.25a2.5 2.5 0 1 1 4 0H15a2.5 2.5 0 0 1 2.5 2.5v1.75a2.5 2.5 0 1 1 0 4V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V9.5A2.5 2.5 0 0 1 6 7z' transform='translate(-.5 .25)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M6 7h3.25a2.5 2.5 0 1 1 4 0H15a2.5 2.5 0 0 1 2.5 2.5v1.75a2.5 2.5 0 1 1 0 4V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V9.5A2.5 2.5 0 0 1 6 7z' transform='translate(-.5 .25)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7h3.25a2.5 2.5 0 1 1 4 0H15a2.5 2.5 0 0 1 2.5 2.5v1.75a2.5 2.5 0 1 1 0 4V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V9.5A2.5 2.5 0 0 1 6 7z' transform='translate(-.5 .25)'/></g>"};

register('puzzle-piece', drawings);

export default drawings;
