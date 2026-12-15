<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 3.5h5.5a1 1 0 0 1 .8 1.6l-.8 1.15v4l2.6 2.25a1.5 1.5 0 0 1-1 2.6h-8.7a1.5 1.5 0 0 1-1-2.6l2.6-2.25v-4l-.8-1.15a1 1 0 0 1 .8-1.6z'/><path d='M12 15.1v5.4'/><path d='M3.5 3.5l17 17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.25 3.5h5.5a1 1 0 0 1 .8 1.6l-.8 1.15v4l2.6 2.25a1.5 1.5 0 0 1-1 2.6h-8.7a1.5 1.5 0 0 1-1-2.6l2.6-2.25v-4l-.8-1.15a1 1 0 0 1 .8-1.6z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5l17 17' stroke-width='5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 3.5h5.5a1 1 0 0 1 .8 1.6l-.8 1.15v4l2.6 2.25a1.5 1.5 0 0 1-1 2.6h-8.7a1.5 1.5 0 0 1-1-2.6l2.6-2.25v-4l-.8-1.15a1 1 0 0 1 .8-1.6z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.1v5.4'/><path d='M3.5 3.5l17 17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.25 3.5h5.5a1 1 0 0 1 .8 1.6l-.8 1.15v4l2.6 2.25a1.5 1.5 0 0 1-1 2.6h-8.7a1.5 1.5 0 0 1-1-2.6l2.6-2.25v-4l-.8-1.15a1 1 0 0 1 .8-1.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 3.5h5.5a1 1 0 0 1 .8 1.6l-.8 1.15v4l2.6 2.25a1.5 1.5 0 0 1-1 2.6h-8.7a1.5 1.5 0 0 1-1-2.6l2.6-2.25v-4l-.8-1.15a1 1 0 0 1 .8-1.6z'/><path d='M12 15.1v5.4'/><path d='M3.5 3.5l17 17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
