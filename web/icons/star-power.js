import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 3L16.04 8.09L21.6 8.7L17.46 12.46L18.6 17.92L13.75 15.15L8.9 17.92L10.04 12.46L5.9 8.7L11.46 8.09z'/><path d='M2.75 15h2M3.75 19h3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 3L16.04 8.09L21.6 8.7L17.46 12.46L18.6 17.92L13.75 15.15L8.9 17.92L10.04 12.46L5.9 8.7L11.46 8.09z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 15h2M3.75 19h3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.75 3L16.04 8.09L21.6 8.7L17.46 12.46L18.6 17.92L13.75 15.15L8.9 17.92L10.04 12.46L5.9 8.7L11.46 8.09z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 3L16.04 8.09L21.6 8.7L17.46 12.46L18.6 17.92L13.75 15.15L8.9 17.92L10.04 12.46L5.9 8.7L11.46 8.09z'/><path d='M2.75 15h2M3.75 19h3'/></g>"};

register('star-power', drawings);

export default drawings;
