<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 20.5 11.1 8.4a1.1 1.1 0 0 1 1.8 0l8.35 12.1z'/><path d='M12 8.25v-5h5.25l-1.5 2 1.5 2H12'/><path d='M8.75 14l1.6 1.25L12 14l1.65 1.25L15.25 14'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 14l1.6 1.25L12 14l1.65 1.25L15.25 14' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 20.5 11.1 8.4a1.1 1.1 0 0 1 1.8 0l8.35 12.1z'/><path d='M12 3.25h5.25l-1.5 2 1.5 2H12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.25v-5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 20.5 11.1 8.4a1.1 1.1 0 0 1 1.8 0l8.35 12.1z'/><path d='M12 3.25h5.25l-1.5 2 1.5 2H12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 20.5 11.1 8.4a1.1 1.1 0 0 1 1.8 0l8.35 12.1z'/><path d='M12 8.25v-5h5.25l-1.5 2 1.5 2H12'/><path d='M8.75 14l1.6 1.25L12 14l1.65 1.25L15.25 14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
