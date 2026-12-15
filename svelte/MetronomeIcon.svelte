<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 3.5h3.5a1.5 1.5 0 0 1 1.45 1.1l4.1 14a1.5 1.5 0 0 1-1.45 1.9H6.15a1.5 1.5 0 0 1-1.45-1.9l4.1-14a1.5 1.5 0 0 1 1.45-1.1z'/><path d='M12 16.25 17.25 5.5'/><path d='M6 16.25h12'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.25 3.5h3.5a1.5 1.5 0 0 1 1.45 1.1l4.1 14a1.5 1.5 0 0 1-1.45 1.9H6.15a1.5 1.5 0 0 1-1.45-1.9l4.1-14a1.5 1.5 0 0 1 1.45-1.1z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.25 17.25 5.5' stroke-width='5'/><path d='M6 16.25h12' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 3.5h3.5a1.5 1.5 0 0 1 1.45 1.1l4.1 14a1.5 1.5 0 0 1-1.45 1.9H6.15a1.5 1.5 0 0 1-1.45-1.9l4.1-14a1.5 1.5 0 0 1 1.45-1.1z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.25 17.25 5.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.25 3.5h3.5a1.5 1.5 0 0 1 1.45 1.1l4.1 14a1.5 1.5 0 0 1-1.45 1.9H6.15a1.5 1.5 0 0 1-1.45-1.9l4.1-14a1.5 1.5 0 0 1 1.45-1.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 3.5h3.5a1.5 1.5 0 0 1 1.45 1.1l4.1 14a1.5 1.5 0 0 1-1.45 1.9H6.15a1.5 1.5 0 0 1-1.45-1.9l4.1-14a1.5 1.5 0 0 1 1.45-1.1z'/><path d='M12 16.25 17.25 5.5'/><path d='M6 16.25h12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
