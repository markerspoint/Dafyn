<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 15.15V4.95A1.46 1.46 0 0 1 6.66 3.5h4.86A1.46 1.46 0 0 1 12.97 4.95V9.33l4.13 1.46A3.4 3.4 0 0 1 19.29 13.99V15.15z'/><path d='M3.74 20.5h13.6a2.91 2.91 0 0 0 2.91 -2.91M7.63 15.15v5.34M15.89 15.15v5.34'/><path d='M9.57 7.14h3.4M9.57 10.54h3.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.2 15.15V4.95A1.46 1.46 0 0 1 6.66 3.5h4.86A1.46 1.46 0 0 1 12.97 4.95V9.33l4.13 1.46A3.4 3.4 0 0 1 19.29 13.99V15.15z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 7.14h3.4M9.57 10.54h3.4' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 15.15V4.95A1.46 1.46 0 0 1 6.66 3.5h4.86A1.46 1.46 0 0 1 12.97 4.95V9.33l4.13 1.46A3.4 3.4 0 0 1 19.29 13.99V15.15z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 20.5h13.6a2.91 2.91 0 0 0 2.91 -2.91M7.63 15.15v5.34M15.89 15.15v5.34'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.2 15.15V4.95A1.46 1.46 0 0 1 6.66 3.5h4.86A1.46 1.46 0 0 1 12.97 4.95V9.33l4.13 1.46A3.4 3.4 0 0 1 19.29 13.99V15.15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 15.15V4.95A1.46 1.46 0 0 1 6.66 3.5h4.86A1.46 1.46 0 0 1 12.97 4.95V9.33l4.13 1.46A3.4 3.4 0 0 1 19.29 13.99V15.15z'/><path d='M3.74 20.5h13.6a2.91 2.91 0 0 0 2.91 -2.91M7.63 15.15v5.34M15.89 15.15v5.34'/><path d='M9.57 7.14h3.4M9.57 10.54h3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
