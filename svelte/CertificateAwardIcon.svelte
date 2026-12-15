<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.65 17.07H6.33a2.83 2.83 0 0 1 -2.83 -2.83v-7.56a2.83 2.83 0 0 1 2.83 -2.83h11.33a2.83 2.83 0 0 1 2.83 2.83v7.56a2.83 2.83 0 0 1 -2.83 2.83'/><path d='M14.12 16.13v4.01l1.65 -1.18 1.65 1.18V16.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='15.78' cy='12.59' r='2.36'/><path d='M7.04 8.1h7.08M7.04 11.41h3.78'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='3.85' width='17' height='13.22' rx='2.83'/><path d='M14.12 16.13v4.01l1.65 -1.18 1.65 1.18V16.13z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.78' cy='12.59' r='2.36' stroke-width='1.6'/><path d='M7.04 8.1h7.08M7.04 11.41h3.78'/><path d='M14.12 17.07h3.31' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.85' width='17' height='13.22' rx='2.83'/><path d='M14.12 16.13v4.01l1.65 -1.18 1.65 1.18V16.13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.85' width='17' height='13.22' rx='2.83'/><path d='M14.12 16.13v4.01l1.65 -1.18 1.65 1.18V16.13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.65 17.07H6.33a2.83 2.83 0 0 1 -2.83 -2.83v-7.56a2.83 2.83 0 0 1 2.83 -2.83h11.33a2.83 2.83 0 0 1 2.83 2.83v7.56a2.83 2.83 0 0 1 -2.83 2.83'/><path d='M14.12 16.13v4.01l1.65 -1.18 1.65 1.18V16.13'/><circle cx='15.78' cy='12.59' r='2.36'/><path d='M7.04 8.1h7.08M7.04 11.41h3.78'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
