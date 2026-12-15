<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a6.75 6.75 0 0 0 -3.75 12.35V17.25h7.5v-1.4A6.75 6.75 0 0 0 12 3.5z'/><path d='M9.25 20.5h5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.75 13.25c0 -2.6 1.6 -4.1 4.5 -4.1 0 2.6 -1.6 4.1 -4.5 4.1z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5a6.75 6.75 0 0 0 -3.75 12.35V17.25h7.5v-1.4A6.75 6.75 0 0 0 12 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 13.25c0 -2.6 1.6 -4.1 4.5 -4.1 0 2.6 -1.6 4.1 -4.5 4.1z' fill='black' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a6.75 6.75 0 0 0 -3.75 12.35V17.25h7.5v-1.4A6.75 6.75 0 0 0 12 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 20.5h5.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5a6.75 6.75 0 0 0 -3.75 12.35V17.25h7.5v-1.4A6.75 6.75 0 0 0 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a6.75 6.75 0 0 0 -3.75 12.35V17.25h7.5v-1.4A6.75 6.75 0 0 0 12 3.5z'/><path d='M9.25 20.5h5.5'/><path d='M9.75 13.25c0 -2.6 1.6 -4.1 4.5 -4.1 0 2.6 -1.6 4.1 -4.5 4.1z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
