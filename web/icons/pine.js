import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 7.24 9.17H9.73l-4.08 4.99h2.72L5.2 18.24h13.6L15.63 14.16h2.72L14.27 9.17h2.49z'/><path d='M12 18.24v2.27'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 7.24 9.17H9.73l-4.08 4.99h2.72L5.2 18.24h13.6L15.63 14.16h2.72L14.27 9.17h2.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.24v2.27'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5 7.24 9.17H9.73l-4.08 4.99h2.72L5.2 18.24h13.6L15.63 14.16h2.72L14.27 9.17h2.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 7.24 9.17H9.73l-4.08 4.99h2.72L5.2 18.24h13.6L15.63 14.16h2.72L14.27 9.17h2.49z'/><path d='M12 18.24v2.27'/></g>"};

register('pine', drawings);

export default drawings;
