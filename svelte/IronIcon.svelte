<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.31c0.49 -4.86 3.64 -8.01 8.01 -8.01h7.04a1.94 1.94 0 0 1 1.94 1.94v4.13a1.94 1.94 0 0 1 -1.94 1.94z'/><path d='M10.05 10.3V8.11a2.43 2.43 0 0 1 2.43 -2.43h4.86a2.43 2.43 0 0 1 2.43 2.43v3.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M5.93 15.16h14.57'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 18.31c0.49 -4.86 3.64 -8.01 8.01 -8.01h7.04a1.94 1.94 0 0 1 1.94 1.94v4.13a1.94 1.94 0 0 1 -1.94 1.94z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.44 15.16h15.54' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.31c0.49 -4.86 3.64 -8.01 8.01 -8.01h7.04a1.94 1.94 0 0 1 1.94 1.94v4.13a1.94 1.94 0 0 1 -1.94 1.94z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.05 10.3V8.11a2.43 2.43 0 0 1 2.43 -2.43h4.86a2.43 2.43 0 0 1 2.43 2.43v3.89'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18.31c0.49 -4.86 3.64 -8.01 8.01 -8.01h7.04a1.94 1.94 0 0 1 1.94 1.94v4.13a1.94 1.94 0 0 1 -1.94 1.94z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.31c0.49 -4.86 3.64 -8.01 8.01 -8.01h7.04a1.94 1.94 0 0 1 1.94 1.94v4.13a1.94 1.94 0 0 1 -1.94 1.94z'/><path d='M10.05 10.3V8.11a2.43 2.43 0 0 1 2.43 -2.43h4.86a2.43 2.43 0 0 1 2.43 2.43v3.89'/><path d='M5.93 15.16h14.57'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
