<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.6 2.4 4.5 4.6 4.5 7.5a4.5 4.5 0 0 1-9 0c0-1.5.6-2.8 1.6-3.9.4 1.1 1 1.7 1.9 1.9-.3-2 .1-3.8 1-5.5z'/><path d='M12 14a1.6 1.6 0 0 1-1.6-1.6c0-.9.6-1.6 1.6-2.6 1 1 1.6 1.7 1.6 2.6A1.6 1.6 0 0 1 12 14z'/><path d='M4.5 20.5l15-3.5M4.5 17l15 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14a1.6 1.6 0 0 1-1.6-1.6c0-.9.6-1.6 1.6-2.6 1 1 1.6 1.7 1.6 2.6A1.6 1.6 0 0 1 12 14z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.6 2.4 4.5 4.6 4.5 7.5a4.5 4.5 0 0 1-9 0c0-1.5.6-2.8 1.6-3.9.4 1.1 1 1.7 1.9 1.9-.3-2 .1-3.8 1-5.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 20.5l15-3.5M4.5 17l15 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c2.6 2.4 4.5 4.6 4.5 7.5a4.5 4.5 0 0 1-9 0c0-1.5.6-2.8 1.6-3.9.4 1.1 1 1.7 1.9 1.9-.3-2 .1-3.8 1-5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.6 2.4 4.5 4.6 4.5 7.5a4.5 4.5 0 0 1-9 0c0-1.5.6-2.8 1.6-3.9.4 1.1 1 1.7 1.9 1.9-.3-2 .1-3.8 1-5.5z'/><path d='M12 14a1.6 1.6 0 0 1-1.6-1.6c0-.9.6-1.6 1.6-2.6 1 1 1.6 1.7 1.6 2.6A1.6 1.6 0 0 1 12 14z'/><path d='M4.5 20.5l15-3.5M4.5 17l15 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
