<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.95 12c0.98 -0.98 1.47 -1.22 1.96 -2.2C6.38 6.87 9.07 5.4 12 5.4s5.62 1.47 7.09 4.4c0.49 0.98 0.98 1.22 1.96 2.2-0.98 0.98 -1.47 1.22 -1.96 2.2-1.47 2.93 -4.16 4.4 -7.09 4.4s-5.62 -1.47 -7.09 -4.4c-0.49 -0.98 -0.98 -1.22 -1.96 -2.2z' transform='rotate(-20 12 12)'/><path d='M8.09 10.04a4.4 4.4 0 0 1 2.93 -1.71' transform='rotate(-20 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.09 10.04a4.4 4.4 0 0 1 2.93 -1.71' stroke-width='1.6' transform='rotate(-20 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.95 12c0.98 -0.98 1.47 -1.22 1.96 -2.2C6.38 6.87 9.07 5.4 12 5.4s5.62 1.47 7.09 4.4c0.49 0.98 0.98 1.22 1.96 2.2-0.98 0.98 -1.47 1.22 -1.96 2.2-1.47 2.93 -4.16 4.4 -7.09 4.4s-5.62 -1.47 -7.09 -4.4c-0.49 -0.98 -0.98 -1.22 -1.96 -2.2z' transform='rotate(-20 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.95 12c0.98 -0.98 1.47 -1.22 1.96 -2.2C6.38 6.87 9.07 5.4 12 5.4s5.62 1.47 7.09 4.4c0.49 0.98 0.98 1.22 1.96 2.2-0.98 0.98 -1.47 1.22 -1.96 2.2-1.47 2.93 -4.16 4.4 -7.09 4.4s-5.62 -1.47 -7.09 -4.4c-0.49 -0.98 -0.98 -1.22 -1.96 -2.2z' transform='rotate(-20 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.95 12c0.98 -0.98 1.47 -1.22 1.96 -2.2C6.38 6.87 9.07 5.4 12 5.4s5.62 1.47 7.09 4.4c0.49 0.98 0.98 1.22 1.96 2.2-0.98 0.98 -1.47 1.22 -1.96 2.2-1.47 2.93 -4.16 4.4 -7.09 4.4s-5.62 -1.47 -7.09 -4.4c-0.49 -0.98 -0.98 -1.22 -1.96 -2.2z' transform='rotate(-20 12 12)'/><path d='M8.09 10.04a4.4 4.4 0 0 1 2.93 -1.71' transform='rotate(-20 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
