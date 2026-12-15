<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 5.11 6.95 12 10.39l6.89 -3.44z'/><path d='M3.73 12.69c2.99 -0.69 5.97 -0.23 8.27 1.61 2.3 -1.84 5.28 -2.3 8.27 -1.61v6.2c-2.99 -0.69 -5.97 -0.23 -8.27 1.61-2.3 -1.84 -5.28 -2.3 -8.27 -1.61z'/><path d='M12 14.3v5.74'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5 5.11 6.95 12 10.39l6.89 -3.44z'/><path d='M3.73 12.69c2.99 -0.69 5.97 -0.23 8.27 1.61 2.3 -1.84 5.28 -2.3 8.27 -1.61v6.2c-2.99 -0.69 -5.97 -0.23 -8.27 1.61-2.3 -1.84 -5.28 -2.3 -8.27 -1.61z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.53v5.28' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 5.11 6.95 12 10.39l6.89 -3.44z'/><path d='M3.73 12.69c2.99 -0.69 5.97 -0.23 8.27 1.61 2.3 -1.84 5.28 -2.3 8.27 -1.61v6.2c-2.99 -0.69 -5.97 -0.23 -8.27 1.61-2.3 -1.84 -5.28 -2.3 -8.27 -1.61z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5 5.11 6.95 12 10.39l6.89 -3.44z'/><path d='M3.73 12.69c2.99 -0.69 5.97 -0.23 8.27 1.61 2.3 -1.84 5.28 -2.3 8.27 -1.61v6.2c-2.99 -0.69 -5.97 -0.23 -8.27 1.61-2.3 -1.84 -5.28 -2.3 -8.27 -1.61z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5 5.11 6.95 12 10.39l6.89 -3.44z'/><path d='M3.73 12.69c2.99 -0.69 5.97 -0.23 8.27 1.61 2.3 -1.84 5.28 -2.3 8.27 -1.61v6.2c-2.99 -0.69 -5.97 -0.23 -8.27 1.61-2.3 -1.84 -5.28 -2.3 -8.27 -1.61z'/><path d='M12 14.3v5.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
