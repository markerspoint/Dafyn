<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.13 3.5v3.35L7.93 9.25a1.92 1.92 0 0 0 0.48 2.15L4.82 19.06a0.96 0.96 0 0 0 0.86 1.44h12.64a0.96 0.96 0 0 0 0.86 -1.44L15.59 11.4a1.92 1.92 0 0 0 0.48 -2.15L14.87 6.85v-3.35c-0.72 1.44 -1.68 2.15 -2.87 2.15S9.85 4.94 9.13 3.5z'/><path d='M8.65 11.4h6.7'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.13 3.5v3.35L7.93 9.25a1.92 1.92 0 0 0 0.48 2.15L4.82 19.06a0.96 0.96 0 0 0 0.86 1.44h12.64a0.96 0.96 0 0 0 0.86 -1.44L15.59 11.4a1.92 1.92 0 0 0 0.48 -2.15L14.87 6.85v-3.35c-0.72 1.44 -1.68 2.15 -2.87 2.15S9.85 4.94 9.13 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.17 11.4h7.66' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.13 3.5v3.35L7.93 9.25a1.92 1.92 0 0 0 0.48 2.15L4.82 19.06a0.96 0.96 0 0 0 0.86 1.44h12.64a0.96 0.96 0 0 0 0.86 -1.44L15.59 11.4a1.92 1.92 0 0 0 0.48 -2.15L14.87 6.85v-3.35c-0.72 1.44 -1.68 2.15 -2.87 2.15S9.85 4.94 9.13 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.13 3.5v3.35L7.93 9.25a1.92 1.92 0 0 0 0.48 2.15L4.82 19.06a0.96 0.96 0 0 0 0.86 1.44h12.64a0.96 0.96 0 0 0 0.86 -1.44L15.59 11.4a1.92 1.92 0 0 0 0.48 -2.15L14.87 6.85v-3.35c-0.72 1.44 -1.68 2.15 -2.87 2.15S9.85 4.94 9.13 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.13 3.5v3.35L7.93 9.25a1.92 1.92 0 0 0 0.48 2.15L4.82 19.06a0.96 0.96 0 0 0 0.86 1.44h12.64a0.96 0.96 0 0 0 0.86 -1.44L15.59 11.4a1.92 1.92 0 0 0 0.48 -2.15L14.87 6.85v-3.35c-0.72 1.44 -1.68 2.15 -2.87 2.15S9.85 4.94 9.13 3.5z'/><path d='M8.65 11.4h6.7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
