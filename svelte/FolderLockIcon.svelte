<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8a3.5 3.5 0 0 1 3.5-3.5h2.6a2 2 0 0 1 1.5.68l1.35 1.57H17.5A3.5 3.5 0 0 1 21 10.25V16a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 16z'/><rect x='8.5' y='13' width='7' height='4.25' rx='1.5'/><path d='M9.75 13v-1.25a2.25 2.25 0 0 1 4.5 0V13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='13' width='7' height='4.25' rx='1.5' fill='black' stroke-width='4.5'/><path d='M9.75 13v-1.25a2.25 2.25 0 0 1 4.5 0V13' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8a3.5 3.5 0 0 1 3.5-3.5h2.6a2 2 0 0 1 1.5.68l1.35 1.57H17.5A3.5 3.5 0 0 1 21 10.25V16a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 16z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='13' width='7' height='4.25' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 13v-1.25a2.25 2.25 0 0 1 4.5 0V13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3 8a3.5 3.5 0 0 1 3.5-3.5h2.6a2 2 0 0 1 1.5.68l1.35 1.57H17.5A3.5 3.5 0 0 1 21 10.25V16a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 16z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 8a3.5 3.5 0 0 1 3.5-3.5h2.6a2 2 0 0 1 1.5.68l1.35 1.57H17.5A3.5 3.5 0 0 1 21 10.25V16a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 16z'/><rect x='8.5' y='13' width='7' height='4.25' rx='1.5'/><path d='M9.75 13v-1.25a2.25 2.25 0 0 1 4.5 0V13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
