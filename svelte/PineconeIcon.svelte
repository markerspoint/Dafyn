<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-3.36 0 -5.82 -3.58 -5.82 -7.83 0 -4.25 2.46 -7.38 5.82 -7.38s5.82 3.13 5.82 7.38c0 4.25 -2.46 7.83 -5.82 7.83z'/><path d='M12 5.29V3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.97 9.99 12 12.45l4.03 -2.46M7.08 14.24 12 17.14l4.92 -2.91'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 20.5c-3.36 0 -5.82 -3.58 -5.82 -7.83 0 -4.25 2.46 -7.38 5.82 -7.38s5.82 3.13 5.82 7.38c0 4.25 -2.46 7.83 -5.82 7.83z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.97 9.99 12 12.45l4.03 -2.46M7.08 14.24 12 17.14l4.92 -2.91' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-3.36 0 -5.82 -3.58 -5.82 -7.83 0 -4.25 2.46 -7.38 5.82 -7.38s5.82 3.13 5.82 7.38c0 4.25 -2.46 7.83 -5.82 7.83z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.29V3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5c-3.36 0 -5.82 -3.58 -5.82 -7.83 0 -4.25 2.46 -7.38 5.82 -7.38s5.82 3.13 5.82 7.38c0 4.25 -2.46 7.83 -5.82 7.83z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-3.36 0 -5.82 -3.58 -5.82 -7.83 0 -4.25 2.46 -7.38 5.82 -7.38s5.82 3.13 5.82 7.38c0 4.25 -2.46 7.83 -5.82 7.83z'/><path d='M7.97 9.99 12 12.45l4.03 -2.46M7.08 14.24 12 17.14l4.92 -2.91'/><path d='M12 5.29V3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
