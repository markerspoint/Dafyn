<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 4.5h7.5A2.5 2.5 0 0 1 16 7v1.5a2.5 2.5 0 0 1-2.5 2.5h-2.25v6.5h-4.5V11H6A2.5 2.5 0 0 1 3.5 8.5V7A2.5 2.5 0 0 1 6 4.5z'/><rect x='4.5' y='17.5' width='9' height='3' rx='1.25'/><rect x='16' y='6' width='2.5' height='3.5' rx='0.75'/><path d='M18.5 7.75H21'/><path d='M6.75 7.75h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 17.5h8' stroke-width='1.5'/><path d='M6.75 7.75h4' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 4.5h7.5A2.5 2.5 0 0 1 16 7v1.5a2.5 2.5 0 0 1-2.5 2.5h-2.25v6.5h-4.5V11H6A2.5 2.5 0 0 1 3.5 8.5V7A2.5 2.5 0 0 1 6 4.5z'/><rect x='4.5' y='17.5' width='9' height='3' rx='1.25'/><rect x='16' y='6' width='2.5' height='3.5' rx='0.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 7.75H21'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 4.5h7.5A2.5 2.5 0 0 1 16 7v1.5a2.5 2.5 0 0 1-2.5 2.5h-2.25v6.5h-4.5V11H6A2.5 2.5 0 0 1 3.5 8.5V7A2.5 2.5 0 0 1 6 4.5z'/><rect x='4.5' y='17.5' width='9' height='3' rx='1.25'/><rect x='16' y='6' width='2.5' height='3.5' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 4.5h7.5A2.5 2.5 0 0 1 16 7v1.5a2.5 2.5 0 0 1-2.5 2.5h-2.25v6.5h-4.5V11H6A2.5 2.5 0 0 1 3.5 8.5V7A2.5 2.5 0 0 1 6 4.5z'/><rect x='4.5' y='17.5' width='9' height='3' rx='1.25'/><rect x='16' y='6' width='2.5' height='3.5' rx='0.75'/><path d='M18.5 7.75H21'/><path d='M6.75 7.75h4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
