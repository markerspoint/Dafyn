<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.45 3.83 6.23 7.18 6.23 10.77a6.23 6.23 0 0 1 -12.45 0c0 -3.59 2.78 -6.94 6.23 -10.77z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12.81 10.86 9.56 15.33 12 15.33 11.19 18.17 14.44 13.7 12 13.7z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5c3.45 3.83 6.23 7.18 6.23 10.77a6.23 6.23 0 0 1 -12.45 0c0 -3.59 2.78 -6.94 6.23 -10.77z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.81 10.86 9.56 15.33 12 15.33 11.19 18.17 14.44 13.7 12 13.7z' fill='black' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.45 3.83 6.23 7.18 6.23 10.77a6.23 6.23 0 0 1 -12.45 0c0 -3.59 2.78 -6.94 6.23 -10.77z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c3.45 3.83 6.23 7.18 6.23 10.77a6.23 6.23 0 0 1 -12.45 0c0 -3.59 2.78 -6.94 6.23 -10.77z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.45 3.83 6.23 7.18 6.23 10.77a6.23 6.23 0 0 1 -12.45 0c0 -3.59 2.78 -6.94 6.23 -10.77z'/><path d='M12.81 10.86 9.56 15.33 12 15.33 11.19 18.17 14.44 13.7 12 13.7z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
