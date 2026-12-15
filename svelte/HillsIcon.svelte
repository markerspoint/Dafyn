<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.71c1.1 -3.86 3.58 -5.97 6.66 -5.97 0.92 0 1.75 0.18 2.53 0.55 1.1 -2.53 2.66 -4 4.36 -4 1.75 0 3.22 4.14 3.45 9.42z'/><path d='M12.69 11.29c2.02 1.1 3.49 2.94 4.14 5.42'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 16.71c1.1 -3.86 3.58 -5.97 6.66 -5.97 0.92 0 1.75 0.18 2.53 0.55 1.1 -2.53 2.66 -4 4.36 -4 1.75 0 3.22 4.14 3.45 9.42z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.69 11.29c2.02 1.1 3.49 2.94 4.14 5.42' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.71c1.1 -3.86 3.58 -5.97 6.66 -5.97 0.92 0 1.75 0.18 2.53 0.55 1.1 -2.53 2.66 -4 4.36 -4 1.75 0 3.22 4.14 3.45 9.42z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 16.71c1.1 -3.86 3.58 -5.97 6.66 -5.97 0.92 0 1.75 0.18 2.53 0.55 1.1 -2.53 2.66 -4 4.36 -4 1.75 0 3.22 4.14 3.45 9.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.71c1.1 -3.86 3.58 -5.97 6.66 -5.97 0.92 0 1.75 0.18 2.53 0.55 1.1 -2.53 2.66 -4 4.36 -4 1.75 0 3.22 4.14 3.45 9.42z'/><path d='M12.69 11.29c2.02 1.1 3.49 2.94 4.14 5.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
