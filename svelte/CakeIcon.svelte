<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='10.92' width='16.28' height='9.58' rx='2.87'/><path d='M12 3.5c0.86 0.96 1.44 1.68 1.44 2.39a1.44 1.44 0 0 1 -2.87 0c0 -0.72 0.57 -1.44 1.44 -2.39z'/><path d='M12 8.77v2.15'/><path d='M3.86 14.99c1.34 1.2 2.73 1.2 4.07 0s2.73 -1.2 4.07 0 2.73 1.2 4.07 0 2.73 -1.2 4.07 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.86 14.99c1.34 1.2 2.73 1.2 4.07 0s2.73 -1.2 4.07 0 2.73 1.2 4.07 0 2.73 -1.2 4.07 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='10.92' width='16.28' height='9.58' rx='2.87'/><path d='M12 3.5c0.86 0.96 1.44 1.68 1.44 2.39a1.44 1.44 0 0 1 -2.87 0c0 -0.72 0.57 -1.44 1.44 -2.39z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.77v2.15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.86' y='10.92' width='16.28' height='9.58' rx='2.87'/><path d='M12 3.5c0.86 0.96 1.44 1.68 1.44 2.39a1.44 1.44 0 0 1 -2.87 0c0 -0.72 0.57 -1.44 1.44 -2.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='10.92' width='16.28' height='9.58' rx='2.87'/><path d='M12 3.5c0.86 0.96 1.44 1.68 1.44 2.39a1.44 1.44 0 0 1 -2.87 0c0 -0.72 0.57 -1.44 1.44 -2.39z'/><path d='M12 8.77v2.15'/><path d='M3.86 14.99c1.34 1.2 2.73 1.2 4.07 0s2.73 -1.2 4.07 0 2.73 1.2 4.07 0 2.73 -1.2 4.07 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
