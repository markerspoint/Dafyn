<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.57 3.5c1.48 0 2.71 0.74 4.43 0.74s2.96 -0.74 4.43 -0.74c2.46 0 3.94 1.97 3.94 4.68 0 2.46 -0.99 3.94 -1.72 5.67-0.74 1.72 -0.99 6.65 -3.2 6.65-1.72 0 -1.48 -4.43 -3.45 -4.43s-1.72 4.43 -3.45 4.43c-2.22 0 -2.46 -4.93 -3.2 -6.65C4.61 12.13 3.62 10.65 3.62 8.18c0 -2.71 1.48 -4.68 3.94 -4.68z'/><path d='M7.07 8.43a2.22 2.22 0 0 1 1.97 -1.97'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.07 8.43a2.22 2.22 0 0 1 1.97 -1.97' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.57 3.5c1.48 0 2.71 0.74 4.43 0.74s2.96 -0.74 4.43 -0.74c2.46 0 3.94 1.97 3.94 4.68 0 2.46 -0.99 3.94 -1.72 5.67-0.74 1.72 -0.99 6.65 -3.2 6.65-1.72 0 -1.48 -4.43 -3.45 -4.43s-1.72 4.43 -3.45 4.43c-2.22 0 -2.46 -4.93 -3.2 -6.65C4.61 12.13 3.62 10.65 3.62 8.18c0 -2.71 1.48 -4.68 3.94 -4.68z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.57 3.5c1.48 0 2.71 0.74 4.43 0.74s2.96 -0.74 4.43 -0.74c2.46 0 3.94 1.97 3.94 4.68 0 2.46 -0.99 3.94 -1.72 5.67-0.74 1.72 -0.99 6.65 -3.2 6.65-1.72 0 -1.48 -4.43 -3.45 -4.43s-1.72 4.43 -3.45 4.43c-2.22 0 -2.46 -4.93 -3.2 -6.65C4.61 12.13 3.62 10.65 3.62 8.18c0 -2.71 1.48 -4.68 3.94 -4.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.57 3.5c1.48 0 2.71 0.74 4.43 0.74s2.96 -0.74 4.43 -0.74c2.46 0 3.94 1.97 3.94 4.68 0 2.46 -0.99 3.94 -1.72 5.67-0.74 1.72 -0.99 6.65 -3.2 6.65-1.72 0 -1.48 -4.43 -3.45 -4.43s-1.72 4.43 -3.45 4.43c-2.22 0 -2.46 -4.93 -3.2 -6.65C4.61 12.13 3.62 10.65 3.62 8.18c0 -2.71 1.48 -4.68 3.94 -4.68z'/><path d='M7.07 8.43a2.22 2.22 0 0 1 1.97 -1.97'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
