import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='7.5' r='4'/><path d='M17.1 4.66L19.9 10.09Q20.5 11.25 19.2 11.25L13.8 11.25Q12.5 11.25 13.1 10.09L15.9 4.66Q16.5 3.5 17.1 4.66z'/><rect x='3.5' y='14' width='17' height='6.5' rx='2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='7.5' r='4'/><path d='M17.1 4.66L19.9 10.09Q20.5 11.25 19.2 11.25L13.8 11.25Q12.5 11.25 13.1 10.09L15.9 4.66Q16.5 3.5 17.1 4.66z'/><rect x='3.5' y='14' width='17' height='6.5' rx='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='7.5' cy='7.5' r='4'/><path d='M17.1 4.66L19.9 10.09Q20.5 11.25 19.2 11.25L13.8 11.25Q12.5 11.25 13.1 10.09L15.9 4.66Q16.5 3.5 17.1 4.66z'/><rect x='3.5' y='14' width='17' height='6.5' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='7.5' r='4'/><path d='M17.1 4.66L19.9 10.09Q20.5 11.25 19.2 11.25L13.8 11.25Q12.5 11.25 13.1 10.09L15.9 4.66Q16.5 3.5 17.1 4.66z'/><rect x='3.5' y='14' width='17' height='6.5' rx='2.5'/></g>"};

register('shapes', drawings);

export default drawings;
