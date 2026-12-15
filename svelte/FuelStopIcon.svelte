<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-1.1 0 -6.89 -5.15 -6.89 -10.11a6.89 6.89 0 0 1 13.78 0c0 4.96 -5.79 10.11 -6.89 10.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 7.18c1.29 1.47 2.3 2.66 2.3 3.86a2.3 2.3 0 0 1 -4.59 0c0 -1.19 1.01 -2.39 2.3 -3.86z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 20.5c-1.1 0 -6.89 -5.15 -6.89 -10.11a6.89 6.89 0 0 1 13.78 0c0 4.96 -5.79 10.11 -6.89 10.11z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.18c1.29 1.47 2.3 2.66 2.3 3.86a2.3 2.3 0 0 1 -4.59 0c0 -1.19 1.01 -2.39 2.3 -3.86z' fill='black' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-1.1 0 -6.89 -5.15 -6.89 -10.11a6.89 6.89 0 0 1 13.78 0c0 4.96 -5.79 10.11 -6.89 10.11z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5c-1.1 0 -6.89 -5.15 -6.89 -10.11a6.89 6.89 0 0 1 13.78 0c0 4.96 -5.79 10.11 -6.89 10.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-1.1 0 -6.89 -5.15 -6.89 -10.11a6.89 6.89 0 0 1 13.78 0c0 4.96 -5.79 10.11 -6.89 10.11z'/><path d='M12 7.18c1.29 1.47 2.3 2.66 2.3 3.86a2.3 2.3 0 0 1 -4.59 0c0 -1.19 1.01 -2.39 2.3 -3.86z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
