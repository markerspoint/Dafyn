<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.1 12.57s-3.4 -3.08 -3.4 -5.67a3.4 3.4 0 0 1 6.8 0c0 2.58 -3.4 5.67 -3.4 5.67z'/><circle cx='5.32' cy='18.69' r='1.81'/><path d='M7.36 18.69h5.67a2.72 2.72 0 0 0 0 -5.44H8.72a2.72 2.72 0 0 1 0 -5.44H10.98'/><circle cx='17.1' cy='6.9' r='1.13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.1' cy='6.9' r='1.27' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.1 12.57s-3.4 -3.08 -3.4 -5.67a3.4 3.4 0 0 1 6.8 0c0 2.58 -3.4 5.67 -3.4 5.67z'/><circle cx='5.32' cy='18.69' r='1.81'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.36 18.69h5.67a2.72 2.72 0 0 0 0 -5.44H8.72a2.72 2.72 0 0 1 0 -5.44H10.98'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M17.1 12.57s-3.4 -3.08 -3.4 -5.67a3.4 3.4 0 0 1 6.8 0c0 2.58 -3.4 5.67 -3.4 5.67z'/><circle cx='5.32' cy='18.69' r='1.81'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.1 12.57s-3.4 -3.08 -3.4 -5.67a3.4 3.4 0 0 1 6.8 0c0 2.58 -3.4 5.67 -3.4 5.67z'/><circle cx='5.32' cy='18.69' r='1.81'/><path d='M7.36 18.69h5.67a2.72 2.72 0 0 0 0 -5.44H8.72a2.72 2.72 0 0 1 0 -5.44H10.98'/><circle cx='17.1' cy='6.9' r='1.13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
