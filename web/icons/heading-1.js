import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5'/><path d='M16.75 8.5 19.75 6v12.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5' fill='none' stroke-width='3'/><path d='M16.75 8.5 19.75 6v12.5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5' fill='none' stroke-width='3'/><path d='M16.75 8.5 19.75 6v12.5' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5'/><path d='M16.75 8.5 19.75 6v12.5'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5.5v13M12.75 5.5v13M4.25 12h8.5' fill='none' stroke-width='3'/><path d='M16.75 8.5 19.75 6v12.5' fill='none' stroke-width='3'/></g>"};

register('heading-1', drawings);

export default drawings;
