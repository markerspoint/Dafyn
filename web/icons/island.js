import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.25h17c-1.3-2.75-4.6-4.5-8.5-4.5s-7.2 1.75-8.5 4.5z'/><path d='M12 15.75c0-3.4-.65-6.3-2.1-8.75M9.9 7c-1.85-1.6-4.4-1.6-6 .1M9.9 7c.35-2 2.45-3.25 4.6-2.75M9.9 7c2.25-.5 4.45.65 5.35 2.85'/></g>"};

register('island', drawings);

export default drawings;
