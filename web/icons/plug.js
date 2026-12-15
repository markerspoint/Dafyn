import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 9.25A1.25 1.25 0 0 1 7.75 8h8.5a1.25 1.25 0 0 1 1.25 1.25V12a5.5 5.5 0 0 1-11 0z'/><path d='M9.5 3.5V8M14.5 3.5V8M12 17.5V21'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 9.25A1.25 1.25 0 0 1 7.75 8h8.5a1.25 1.25 0 0 1 1.25 1.25V12a5.5 5.5 0 0 1-11 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 3.5V8M14.5 3.5V8M12 17.5V21'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 9.25A1.25 1.25 0 0 1 7.75 8h8.5a1.25 1.25 0 0 1 1.25 1.25V12a5.5 5.5 0 0 1-11 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 9.25A1.25 1.25 0 0 1 7.75 8h8.5a1.25 1.25 0 0 1 1.25 1.25V12a5.5 5.5 0 0 1-11 0z'/><path d='M9.5 3.5V8M14.5 3.5V8M12 17.5V21'/></g>"};

register('plug', drawings);

export default drawings;
