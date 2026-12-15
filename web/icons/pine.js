import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 6.75 9H9.5l-4.5 5.5h3L4.5 19h15L16 14.5h3L14.5 9h2.75z'/><path d='M12 19v2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 6.75 9H9.5l-4.5 5.5h3L4.5 19h15L16 14.5h3L14.5 9h2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19v2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75 6.75 9H9.5l-4.5 5.5h3L4.5 19h15L16 14.5h3L14.5 9h2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 6.75 9H9.5l-4.5 5.5h3L4.5 19h15L16 14.5h3L14.5 9h2.75z'/><path d='M12 19v2.5'/></g>"};

register('pine', drawings);

export default drawings;
