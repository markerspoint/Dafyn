import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 7.69 8.94H9.73L5.88 13.7H8.37L4.75 18.24H19.25L15.63 13.7H18.12L14.27 8.94H16.31Z'/><path d='M12 18.24v2.27'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 7.69 8.94H9.73L5.88 13.7H8.37L4.75 18.24H19.25L15.63 13.7H18.12L14.27 8.94H16.31Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.24v2.27'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5 7.69 8.94H9.73L5.88 13.7H8.37L4.75 18.24H19.25L15.63 13.7H18.12L14.27 8.94H16.31Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 7.69 8.94H9.73L5.88 13.7H8.37L4.75 18.24H19.25L15.63 13.7H18.12L14.27 8.94H16.31Z'/><path d='M12 18.24v2.27'/></g>"};

register('tree-pine', drawings);

export default drawings;
