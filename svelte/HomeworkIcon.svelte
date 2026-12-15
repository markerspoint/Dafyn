<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 20.75H7.25a3.75 3.75 0 0 1-3.75-3.75V6.75A3.75 3.75 0 0 1 7.25 3h7.5a3.75 3.75 0 0 1 3.75 3.75V8.5'/><path d='M19 10.25l2 2-6.75 6.75-2.75.75.75-2.75z'/><path d='M7.5 8h7M7.5 11.75h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8h7M7.5 11.75h4'/><path d='M19 10.25l2 2-6.75 6.75-2.75.75.75-2.75z' stroke-width='4.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='15' height='17.75' rx='3.75'/><path d='M19 10.25l2 2-6.75 6.75-2.75.75.75-2.75z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19 10.25l2 2-6.75 6.75-2.75.75.75-2.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3' width='15' height='17.75' rx='3.75'/><path d='M19 10.25l2 2-6.75 6.75-2.75.75.75-2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 20.75H7.25a3.75 3.75 0 0 1-3.75-3.75V6.75A3.75 3.75 0 0 1 7.25 3h7.5a3.75 3.75 0 0 1 3.75 3.75V8.5'/><path d='M19 10.25l2 2-6.75 6.75-2.75.75.75-2.75z'/><path d='M7.5 8h7M7.5 11.75h4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
