<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 9.47h13.77v6.89a2.3 2.3 0 0 1 -2.3 2.3H7.41A2.3 2.3 0 0 1 5.11 16.36z'/><path d='M5.11 9.47 3.6 6.44a0.73 0.73 0 0 1 0.64 -1.1H9.7l2.3 4.13M18.89 9.47l1.52 -3.03a0.73 0.73 0 0 0 -0.64 -1.1H14.3L12 9.47'/><path d='M9.7 13.6h4.59'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 9.47h12.85' stroke-width='1.5'/><path d='M9.7 13.6h4.59'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 9.47h13.77v6.89a2.3 2.3 0 0 1 -2.3 2.3H7.41A2.3 2.3 0 0 1 5.11 16.36z'/><path d='M5.11 9.47 3.6 6.44a0.73 0.73 0 0 1 0.64 -1.1H9.7l2.3 4.13z'/><path d='M18.89 9.47l1.52 -3.03a0.73 0.73 0 0 0 -0.64 -1.1H14.3L12 9.47z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.11 9.47h13.77v6.89a2.3 2.3 0 0 1 -2.3 2.3H7.41A2.3 2.3 0 0 1 5.11 16.36z'/><path d='M5.11 9.47 3.6 6.44a0.73 0.73 0 0 1 0.64 -1.1H9.7l2.3 4.13z'/><path d='M18.89 9.47l1.52 -3.03a0.73 0.73 0 0 0 -0.64 -1.1H14.3L12 9.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 9.47h13.77v6.89a2.3 2.3 0 0 1 -2.3 2.3H7.41A2.3 2.3 0 0 1 5.11 16.36z'/><path d='M5.11 9.47 3.6 6.44a0.73 0.73 0 0 1 0.64 -1.1H9.7l2.3 4.13M18.89 9.47l1.52 -3.03a0.73 0.73 0 0 0 -0.64 -1.1H14.3L12 9.47'/><path d='M9.7 13.6h4.59'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
