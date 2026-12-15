<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.93 14.01C4.75 9.16 7.66 3.59 13.23 3.59c4.12 0 7.27 3.15 7.27 7.03-1.45 -2.18 -3.88 -3.63 -6.78 -3.63-4.12 0 -6.78 3.15 -6.78 7.03z'/><rect x='4.75' y='13.53' width='2.91' height='7.27' rx='1.45' transform='rotate(35 6.2 17.16)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.93 14.01C4.75 9.16 7.66 3.59 13.23 3.59c4.12 0 7.27 3.15 7.27 7.03-1.45 -2.18 -3.88 -3.63 -6.78 -3.63-4.12 0 -6.78 3.15 -6.78 7.03z'/><rect x='4.75' y='13.53' width='2.91' height='7.27' rx='1.45' transform='rotate(35 6.2 17.16)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.23 14.98h3.39' transform='rotate(35 6.2 17.16)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.93 14.01C4.75 9.16 7.66 3.59 13.23 3.59c4.12 0 7.27 3.15 7.27 7.03-1.45 -2.18 -3.88 -3.63 -6.78 -3.63-4.12 0 -6.78 3.15 -6.78 7.03z'/><rect x='4.75' y='13.53' width='2.91' height='7.27' rx='1.45' transform='rotate(35 6.2 17.16)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.93 14.01C4.75 9.16 7.66 3.59 13.23 3.59c4.12 0 7.27 3.15 7.27 7.03-1.45 -2.18 -3.88 -3.63 -6.78 -3.63-4.12 0 -6.78 3.15 -6.78 7.03z'/><rect x='4.75' y='13.53' width='2.91' height='7.27' rx='1.45' transform='rotate(35 6.2 17.16)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.93 14.01C4.75 9.16 7.66 3.59 13.23 3.59c4.12 0 7.27 3.15 7.27 7.03-1.45 -2.18 -3.88 -3.63 -6.78 -3.63-4.12 0 -6.78 3.15 -6.78 7.03z'/><rect x='4.75' y='13.53' width='2.91' height='7.27' rx='1.45' transform='rotate(35 6.2 17.16)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
