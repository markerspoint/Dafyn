<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='3' y='14' width='6.5' height='6.5' rx='2.25'/><path d='M4.6 6.85l1.2 1.2 2.1-2.3M4.6 17.35l1.2 1.2 2.1-2.3'/><path d='M13 6.75h7.5M13 17.25h7.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.6 6.85l1.2 1.2 2.1-2.3M4.6 17.35l1.2 1.2 2.1-2.3' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='3' y='14' width='6.5' height='6.5' rx='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 6.75h7.5M13 17.25h7.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='3' y='14' width='6.5' height='6.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='3' y='14' width='6.5' height='6.5' rx='2.25'/><path d='M4.6 6.85l1.2 1.2 2.1-2.3M4.6 17.35l1.2 1.2 2.1-2.3'/><path d='M13 6.75h7.5M13 17.25h7.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
