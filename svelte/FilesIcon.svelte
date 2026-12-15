<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6V6.25a3.5 3.5 0 0 1 3.5-3.5h4.75a3.5 3.5 0 0 1 3.5 3.5v7.75a3.5 3.5 0 0 1-3.5 3.5h-.75'/><rect x='4.25' y='6' width='12.5' height='15.25' rx='3.5'/><path d='M7.75 12.5h5.5M7.75 16h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.25' width='16' height='18.75' rx='5.25' stroke-width='1.5'/><path d='M7.75 12.5h5.5M7.75 16h3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6V6.25a3.5 3.5 0 0 1 3.5-3.5h4.75a3.5 3.5 0 0 1 3.5 3.5v7.75a3.5 3.5 0 0 1-3.5 3.5h-.75V9.5a3.5 3.5 0 0 0-3.5-3.5z'/><rect x='4.25' y='6' width='12.5' height='15.25' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 6V6.25a3.5 3.5 0 0 1 3.5-3.5h4.75a3.5 3.5 0 0 1 3.5 3.5v7.75a3.5 3.5 0 0 1-3.5 3.5h-.75V9.5a3.5 3.5 0 0 0-3.5-3.5z'/><rect x='4.25' y='6' width='12.5' height='15.25' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6V6.25a3.5 3.5 0 0 1 3.5-3.5h4.75a3.5 3.5 0 0 1 3.5 3.5v7.75a3.5 3.5 0 0 1-3.5 3.5h-.75'/><rect x='4.25' y='6' width='12.5' height='15.25' rx='3.5'/><path d='M7.75 12.5h5.5M7.75 16h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
