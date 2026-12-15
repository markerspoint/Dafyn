import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.02Q12 17.25 10.97 16.02L5.28 9.23Q4.25 8 5.85 8L18.15 8Q19.75 8 18.72 9.23Z' transform='rotate(270 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.02Q12 17.25 10.97 16.02L5.28 9.23Q4.25 8 5.85 8L18.15 8Q19.75 8 18.72 9.23Z' transform='rotate(270 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.03 16.02Q12 17.25 10.97 16.02L5.28 9.23Q4.25 8 5.85 8L18.15 8Q19.75 8 18.72 9.23Z' transform='rotate(270 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.02Q12 17.25 10.97 16.02L5.28 9.23Q4.25 8 5.85 8L18.15 8Q19.75 8 18.72 9.23Z' transform='rotate(270 12 12)'/></g>"};

register('caret-right', drawings);

export default drawings;
