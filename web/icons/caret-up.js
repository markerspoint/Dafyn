import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.34Q12 17.57 10.97 16.34L5.28 9.55Q4.25 8.32 5.85 8.32L18.15 8.32Q19.75 8.32 18.72 9.55Z' transform='rotate(180 12 12.32)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.34Q12 17.57 10.97 16.34L5.28 9.55Q4.25 8.32 5.85 8.32L18.15 8.32Q19.75 8.32 18.72 9.55Z' transform='rotate(180 12 12.32)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.03 16.34Q12 17.57 10.97 16.34L5.28 9.55Q4.25 8.32 5.85 8.32L18.15 8.32Q19.75 8.32 18.72 9.55Z' transform='rotate(180 12 12.32)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 16.34Q12 17.57 10.97 16.34L5.28 9.55Q4.25 8.32 5.85 8.32L18.15 8.32Q19.75 8.32 18.72 9.55Z' transform='rotate(180 12 12.32)'/></g>"};

register('caret-up', drawings);

export default drawings;
