<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 3.5h1.46c0.29 1.94 1.55 3.4 3.4 3.4s3.11 -1.46 3.4 -3.4H16.86v5.83c0 1.17 0.58 2.23 1.46 2.91v6.8c-2.53 0 -4.47 0.49 -5.34 1.46h-1.94c-0.87 -0.97 -2.82 -1.46 -5.34 -1.46v-6.8c0.87 -0.68 1.46 -1.75 1.46 -2.91z'/><path d='M5.69 13.22c4.13 0.97 8.5 0.97 12.63 0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.14 3.5h1.46c0.29 1.94 1.55 3.4 3.4 3.4s3.11 -1.46 3.4 -3.4H16.86v5.83c0 1.17 0.58 2.23 1.46 2.91v6.8c-2.53 0 -4.47 0.49 -5.34 1.46h-1.94c-0.87 -0.97 -2.82 -1.46 -5.34 -1.46v-6.8c0.87 -0.68 1.46 -1.75 1.46 -2.91z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 13.22c4.13 0.97 8.5 0.97 12.63 0' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 3.5h1.46c0.29 1.94 1.55 3.4 3.4 3.4s3.11 -1.46 3.4 -3.4H16.86v5.83c0 1.17 0.58 2.23 1.46 2.91v6.8c-2.53 0 -4.47 0.49 -5.34 1.46h-1.94c-0.87 -0.97 -2.82 -1.46 -5.34 -1.46v-6.8c0.87 -0.68 1.46 -1.75 1.46 -2.91z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.14 3.5h1.46c0.29 1.94 1.55 3.4 3.4 3.4s3.11 -1.46 3.4 -3.4H16.86v5.83c0 1.17 0.58 2.23 1.46 2.91v6.8c-2.53 0 -4.47 0.49 -5.34 1.46h-1.94c-0.87 -0.97 -2.82 -1.46 -5.34 -1.46v-6.8c0.87 -0.68 1.46 -1.75 1.46 -2.91z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.14 3.5h1.46c0.29 1.94 1.55 3.4 3.4 3.4s3.11 -1.46 3.4 -3.4H16.86v5.83c0 1.17 0.58 2.23 1.46 2.91v6.8c-2.53 0 -4.47 0.49 -5.34 1.46h-1.94c-0.87 -0.97 -2.82 -1.46 -5.34 -1.46v-6.8c0.87 -0.68 1.46 -1.75 1.46 -2.91z'/><path d='M5.69 13.22c4.13 0.97 8.5 0.97 12.63 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
