import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 3.14v7.25a5.37 5.37 0 0 0 10.73 0V3.14'/><path d='M4.49 20.86h15.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.75v6.75a5 5 0 0 0 10 0V3.75' fill='none' stroke-width='3'/><path d='M5 20.25h14' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.63 3.14v7.25a5.37 5.37 0 0 0 10.73 0V3.14' fill='none' stroke-width='3'/><path d='M4.49 20.86h15.03' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 3.14v7.25a5.37 5.37 0 0 0 10.73 0V3.14'/><path d='M4.49 20.86h15.03'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.75v6.75a5 5 0 0 0 10 0V3.75' fill='none' stroke-width='3'/><path d='M5 20.25h14' fill='none' stroke-width='3'/></g>"};

register('underline', drawings);

export default drawings;
