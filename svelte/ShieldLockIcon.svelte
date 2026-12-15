<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 3.73a3.73 3.73 0 0 1 2.61 0l4.38 1.63A2.79 2.79 0 0 1 19.45 7.97v3.45c0 4.28 -2.98 7.68 -7.45 9.08-4.47 -1.4 -7.45 -4.8 -7.45 -9.08V7.97a2.79 2.79 0 0 1 1.77 -2.61z'/><rect x='8.97' y='10.95' width='6.05' height='4.66' rx='1.4'/><path d='M10.37 10.95V9.78a1.63 1.63 0 0 1 3.26 0V10.95'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.97' y='10.95' width='6.05' height='4.66' rx='1.4' fill='black' stroke-width='1.5'/><path d='M10.37 10.95V9.78a1.63 1.63 0 0 1 3.26 0V10.95' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 3.73a3.73 3.73 0 0 1 2.61 0l4.38 1.63A2.79 2.79 0 0 1 19.45 7.97v3.45c0 4.28 -2.98 7.68 -7.45 9.08-4.47 -1.4 -7.45 -4.8 -7.45 -9.08V7.97a2.79 2.79 0 0 1 1.77 -2.61z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.7 3.73a3.73 3.73 0 0 1 2.61 0l4.38 1.63A2.79 2.79 0 0 1 19.45 7.97v3.45c0 4.28 -2.98 7.68 -7.45 9.08-4.47 -1.4 -7.45 -4.8 -7.45 -9.08V7.97a2.79 2.79 0 0 1 1.77 -2.61z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 3.73a3.73 3.73 0 0 1 2.61 0l4.38 1.63A2.79 2.79 0 0 1 19.45 7.97v3.45c0 4.28 -2.98 7.68 -7.45 9.08-4.47 -1.4 -7.45 -4.8 -7.45 -9.08V7.97a2.79 2.79 0 0 1 1.77 -2.61z'/><rect x='8.97' y='10.95' width='6.05' height='4.66' rx='1.4'/><path d='M10.37 10.95V9.78a1.63 1.63 0 0 1 3.26 0V10.95'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
