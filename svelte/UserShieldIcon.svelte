<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.68a2.86 2.86 0 0 1 2.03 0l4.89 1.84a2.31 2.31 0 0 1 1.48 2.17V11.94c0 4.06 -2.86 7.29 -6.6 8.44a2.68 2.68 0 0 1 -1.57 0C7.48 19.23 4.62 16 4.62 11.94V7.7a2.31 2.31 0 0 1 1.48 -2.17z'/><circle cx='12' cy='9.86' r='2.08'/><path d='M8.54 16.09a3.46 3.46 0 0 1 6.92 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.86' r='2.08' fill='black'/><path d='M8.54 16.09a3.46 3.46 0 0 1 6.92 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.68a2.86 2.86 0 0 1 2.03 0l4.89 1.84a2.31 2.31 0 0 1 1.48 2.17V11.94c0 4.06 -2.86 7.29 -6.6 8.44a2.68 2.68 0 0 1 -1.57 0C7.48 19.23 4.62 16 4.62 11.94V7.7a2.31 2.31 0 0 1 1.48 -2.17z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.99 3.68a2.86 2.86 0 0 1 2.03 0l4.89 1.84a2.31 2.31 0 0 1 1.48 2.17V11.94c0 4.06 -2.86 7.29 -6.6 8.44a2.68 2.68 0 0 1 -1.57 0C7.48 19.23 4.62 16 4.62 11.94V7.7a2.31 2.31 0 0 1 1.48 -2.17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.68a2.86 2.86 0 0 1 2.03 0l4.89 1.84a2.31 2.31 0 0 1 1.48 2.17V11.94c0 4.06 -2.86 7.29 -6.6 8.44a2.68 2.68 0 0 1 -1.57 0C7.48 19.23 4.62 16 4.62 11.94V7.7a2.31 2.31 0 0 1 1.48 -2.17z'/><circle cx='12' cy='9.86' r='2.08'/><path d='M8.54 16.09a3.46 3.46 0 0 1 6.92 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
