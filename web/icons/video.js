import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5.75' width='12.5' height='12.5' rx='3.75'/><path d='M16.29 9.66L19.96 7.59Q21 7 21 8.2L21 15.8Q21 17 19.96 16.41L16.29 14.34Q15.25 13.75 15.25 12.55L15.25 11.45Q15.25 10.25 16.29 9.66z'/></g>"};

register('video', drawings);

export default drawings;
