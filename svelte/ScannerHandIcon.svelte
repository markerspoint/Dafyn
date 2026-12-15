<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.75h8a2.75 2.75 0 0 1 2.75 2.75v.75A2.75 2.75 0 0 1 13.5 10h-1.75l-1.65 9.05A1.75 1.75 0 0 1 8.38 20.5H7.6a1.25 1.25 0 0 1-1.23-1.47L8 10H5.5a2.75 2.75 0 0 1-2.75-2.75V6.5A2.75 2.75 0 0 1 5.5 3.75z'/><path d='M19.25 6.9h2M19 3.75l1.75-.75M19 10l1.75.75'/><path d='M6.25 6.9h5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 6.9h5.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.75h8a2.75 2.75 0 0 1 2.75 2.75v.75A2.75 2.75 0 0 1 13.5 10h-1.75l-1.65 9.05A1.75 1.75 0 0 1 8.38 20.5H7.6a1.25 1.25 0 0 1-1.23-1.47L8 10H5.5a2.75 2.75 0 0 1-2.75-2.75V6.5A2.75 2.75 0 0 1 5.5 3.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.25 6.9h2M19 3.75l1.75-.75M19 10l1.75.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 3.75h8a2.75 2.75 0 0 1 2.75 2.75v.75A2.75 2.75 0 0 1 13.5 10h-1.75l-1.65 9.05A1.75 1.75 0 0 1 8.38 20.5H7.6a1.25 1.25 0 0 1-1.23-1.47L8 10H5.5a2.75 2.75 0 0 1-2.75-2.75V6.5A2.75 2.75 0 0 1 5.5 3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.75h8a2.75 2.75 0 0 1 2.75 2.75v.75A2.75 2.75 0 0 1 13.5 10h-1.75l-1.65 9.05A1.75 1.75 0 0 1 8.38 20.5H7.6a1.25 1.25 0 0 1-1.23-1.47L8 10H5.5a2.75 2.75 0 0 1-2.75-2.75V6.5A2.75 2.75 0 0 1 5.5 3.75z'/><path d='M19.25 6.9h2M19 3.75l1.75-.75M19 10l1.75.75'/><path d='M6.25 6.9h5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
