import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.58' cy='10.7' r='7.08'/><circle cx='10.58' cy='10.7' r='2.6'/><path d='M17.67 10.7v9.68h2.83v-6.85'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.58' cy='10.7' r='2.6' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.58' cy='10.7' r='7.08'/><path d='M17.67 10.7v9.68h2.83v-6.85z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.58' cy='10.7' r='7.08'/><path d='M17.67 10.7v9.68h2.83v-6.85z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.58' cy='10.7' r='7.08'/><circle cx='10.58' cy='10.7' r='2.6'/><path d='M17.67 10.7v9.68h2.83v-6.85'/></g>"};

register('tape', drawings);

export default drawings;
