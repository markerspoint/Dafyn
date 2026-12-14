import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9.6c0 .8-.95 1.25-1.6.75l-4.4-2.95-4.4 2.95c-.65.5-1.6.05-1.6-.75z'/><path d='M8.5 3.5h7.75a3.5 3.5 0 0 1 3.5 3.5v10.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9.6c0 .8-.95 1.25-1.6.75l-4.4-2.95-4.4 2.95c-.65.5-1.6.05-1.6-.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5h7.75a3.5 3.5 0 0 1 3.5 3.5v10.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M4.25 10a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9.6c0 .8-.95 1.25-1.6.75l-4.4-2.95-4.4 2.95c-.65.5-1.6.05-1.6-.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9.6c0 .8-.95 1.25-1.6.75l-4.4-2.95-4.4 2.95c-.65.5-1.6.05-1.6-.75z'/><path d='M8.5 3.5h7.75a3.5 3.5 0 0 1 3.5 3.5v10.5'/></g>"};

register('bookmarks', drawings);

export default drawings;
