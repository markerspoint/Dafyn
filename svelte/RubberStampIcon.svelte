<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8.5a4.5 4.5 0 0 1 9 0z'/><path d='M10.25 8.5V12M13.75 8.5V12'/><rect x='3.5' y='12' width='17' height='4.75' rx='2.375'/><path d='M5.5 16.75v2.75h13v-2.75'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.5 8.5a4.5 4.5 0 0 1 9 0z'/><rect x='10.25' y='8' width='3.5' height='4.5' rx='0.75'/><rect x='3.5' y='12' width='17' height='4.75' rx='2.375'/><path d='M5.5 16.75h13v2.75h-13z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 16.75h11' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8.5a4.5 4.5 0 0 1 9 0z'/><rect x='10.25' y='8' width='3.5' height='4.5' rx='0.75'/><rect x='3.5' y='12' width='17' height='4.75' rx='2.375'/><path d='M5.5 16.75h13v2.75h-13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 8.5a4.5 4.5 0 0 1 9 0z'/><rect x='10.25' y='8' width='3.5' height='4.5' rx='0.75'/><rect x='3.5' y='12' width='17' height='4.75' rx='2.375'/><path d='M5.5 16.75h13v2.75h-13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8.5a4.5 4.5 0 0 1 9 0z'/><path d='M10.25 8.5V12M13.75 8.5V12'/><rect x='3.5' y='12' width='17' height='4.75' rx='2.375'/><path d='M5.5 16.75v2.75h13v-2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
