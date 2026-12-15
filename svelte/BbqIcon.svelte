<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 9.47h16.08a8.04 6.66 0 0 1 -16.08 0z'/><path d='M8.09 14.99 6.49 20.5M15.91 14.99l1.61 5.51M12 16.14V20.5'/><path d='M9.24 3.5c-0.69 0.69 -0.69 1.15 0 1.84s0.69 1.15 0 1.84M14.76 3.5c-0.69 0.69 -0.69 1.15 0 1.84s0.69 1.15 0 1.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.86 12.23h8.27'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.96 9.47h16.08a8.04 6.66 0 0 1 -16.08 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 12.23h8.27' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 9.47h16.08a8.04 6.66 0 0 1 -16.08 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.09 14.99 6.49 20.5M15.91 14.99l1.61 5.51M12 16.14V20.5'/><path d='M9.24 3.5c-0.69 0.69 -0.69 1.15 0 1.84s0.69 1.15 0 1.84M14.76 3.5c-0.69 0.69 -0.69 1.15 0 1.84s0.69 1.15 0 1.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.96 9.47h16.08a8.04 6.66 0 0 1 -16.08 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 9.47h16.08a8.04 6.66 0 0 1 -16.08 0z'/><path d='M8.09 14.99 6.49 20.5M15.91 14.99l1.61 5.51M12 16.14V20.5'/><path d='M9.24 3.5c-0.69 0.69 -0.69 1.15 0 1.84s0.69 1.15 0 1.84M14.76 3.5c-0.69 0.69 -0.69 1.15 0 1.84s0.69 1.15 0 1.84'/><path d='M7.86 12.23h8.27'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
