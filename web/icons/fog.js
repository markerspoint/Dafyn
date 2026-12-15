import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/><path d='M4.61 17.5h14.76M7.84 20.5h8.3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.61 17.5h14.76M7.84 20.5h8.3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.15 14.05H16.37A3.46 3.46 0 1 0 15.63 7.21A4.38 4.38 0 0 0 6.93 8.06A3 3 0 0 0 7.15 14.05z'/><path d='M4.61 17.5h14.76M7.84 20.5h8.3'/></g>"};

register('fog', drawings);

export default drawings;
