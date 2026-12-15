import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/><path d='M9 9.5L19.5 9.5L19.5 20.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 9.5L19.5 9.5L19.5 20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/><path d='M9 9.5L19.5 9.5L19.5 20.5'/></g>"};

register('corner-up-left', drawings);

export default drawings;
