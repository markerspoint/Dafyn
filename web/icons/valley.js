import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.5V14.75L7.25 6.25 12 13.25 16.75 6.25 21.5 14.75V20.5z'/><path d='M12 13.75c-1.5 2 1.5 4.25-.25 6.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.75c-1.5 2 1.5 4.25-.25 6.75' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.5V14.75L7.25 6.25 12 13.25 16.75 6.25 21.5 14.75V20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M2.5 20.5V14.75L7.25 6.25 12 13.25 16.75 6.25 21.5 14.75V20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.5V14.75L7.25 6.25 12 13.25 16.75 6.25 21.5 14.75V20.5z'/><path d='M12 13.75c-1.5 2 1.5 4.25-.25 6.75'/></g>"};

register('valley', drawings);

export default drawings;
