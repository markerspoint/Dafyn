<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 7h10.75A2.5 2.5 0 0 1 18.5 9.5v3a3.5 3.5 0 0 1-3.5 3.5h-1.5l-1.25-1.5h-1.25l-1.25 1.5H6.25A3.5 3.5 0 0 1 2.75 12.5v-3A2.5 2.5 0 0 1 5.25 7z'/><rect x='5.25' y='9.5' width='4' height='3.25' rx='1.25'/><rect x='12' y='9.5' width='4' height='3.25' rx='1.25'/><path d='M21.25 3.25v12a4.5 4.5 0 0 1-4.5 4.5H13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.25' y='9.5' width='4' height='3.25' rx='1.25' fill='black'/><rect x='12' y='9.5' width='4' height='3.25' rx='1.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 7h10.75A2.5 2.5 0 0 1 18.5 9.5v3a3.5 3.5 0 0 1-3.5 3.5h-1.5l-1.25-1.5h-1.25l-1.25 1.5H6.25A3.5 3.5 0 0 1 2.75 12.5v-3A2.5 2.5 0 0 1 5.25 7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21.25 3.25v12a4.5 4.5 0 0 1-4.5 4.5H13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.25 7h10.75A2.5 2.5 0 0 1 18.5 9.5v3a3.5 3.5 0 0 1-3.5 3.5h-1.5l-1.25-1.5h-1.25l-1.25 1.5H6.25A3.5 3.5 0 0 1 2.75 12.5v-3A2.5 2.5 0 0 1 5.25 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 7h10.75A2.5 2.5 0 0 1 18.5 9.5v3a3.5 3.5 0 0 1-3.5 3.5h-1.5l-1.25-1.5h-1.25l-1.25 1.5H6.25A3.5 3.5 0 0 1 2.75 12.5v-3A2.5 2.5 0 0 1 5.25 7z'/><rect x='5.25' y='9.5' width='4' height='3.25' rx='1.25'/><rect x='12' y='9.5' width='4' height='3.25' rx='1.25'/><path d='M21.25 3.25v12a4.5 4.5 0 0 1-4.5 4.5H13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
