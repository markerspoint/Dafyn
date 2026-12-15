<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 3.75L18.6 8.1a1 1 0 0 1 0 1.9L6 14.25z'/><path d='M5 3v18'/><circle cx='10' cy='9' r='1' fill='currentColor' stroke='none'/><circle cx='14.5' cy='17' r='1' fill='currentColor' stroke='none'/><circle cx='19' cy='14.5' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='9' r='1.3' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 3.75L18.6 8.1a1 1 0 0 1 0 1.9L6 14.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3v18'/><circle cx='14.5' cy='17' r='1' fill='currentColor' stroke='none'/><circle cx='19' cy='14.5' r='1' fill='currentColor' stroke='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 3.75L18.6 8.1a1 1 0 0 1 0 1.9L6 14.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 3.75L18.6 8.1a1 1 0 0 1 0 1.9L6 14.25z'/><path d='M5 3v18'/><circle cx='10' cy='9' r='1' fill='currentColor' stroke='none'/><circle cx='14.5' cy='17' r='1' fill='currentColor' stroke='none'/><circle cx='19' cy='14.5' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
