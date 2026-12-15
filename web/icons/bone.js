import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 10.21H15.86A2.47 2.47 0 1 1 19.31 12 2.47 2.47 0 1 1 15.86 13.79H8.14A2.47 2.47 0 1 1 4.69 12 2.47 2.47 0 1 1 8.14 10.21z' transform='rotate(-45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 10.21H15.86A2.47 2.47 0 1 1 19.31 12 2.47 2.47 0 1 1 15.86 13.79H8.14A2.47 2.47 0 1 1 4.69 12 2.47 2.47 0 1 1 8.14 10.21z' transform='rotate(-45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.14 10.21H15.86A2.47 2.47 0 1 1 19.31 12 2.47 2.47 0 1 1 15.86 13.79H8.14A2.47 2.47 0 1 1 4.69 12 2.47 2.47 0 1 1 8.14 10.21z' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.14 10.21H15.86A2.47 2.47 0 1 1 19.31 12 2.47 2.47 0 1 1 15.86 13.79H8.14A2.47 2.47 0 1 1 4.69 12 2.47 2.47 0 1 1 8.14 10.21z' transform='rotate(-45 12 12)'/></g>"};

register('bone', drawings);

export default drawings;
