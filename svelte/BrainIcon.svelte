<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.12A3.03 3.03 0 0 0 6.64 6.29 3.26 3.26 0 0 0 4.31 11.42 3.26 3.26 0 0 0 6.17 16.78 3.03 3.03 0 0 0 12 18.18z'/><path d='M12 5.12A3.03 3.03 0 0 1 17.36 6.29 3.26 3.26 0 0 1 19.69 11.42 3.26 3.26 0 0 1 17.83 16.78 3.03 3.03 0 0 1 12 18.18z'/><path d='M8.04 10.02a1.86 1.86 0 0 1 1.86 1.86M15.96 10.02a1.86 1.86 0 0 0 -1.86 1.86'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.59v12.12' stroke-width='1.6'/><path d='M8.04 10.02a1.86 1.86 0 0 1 1.86 1.86M15.96 10.02a1.86 1.86 0 0 0 -1.86 1.86' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.12A3.03 3.03 0 0 0 6.64 6.29 3.26 3.26 0 0 0 4.31 11.42 3.26 3.26 0 0 0 6.17 16.78 3.03 3.03 0 0 0 12 18.18z'/><path d='M12 5.12A3.03 3.03 0 0 1 17.36 6.29 3.26 3.26 0 0 1 19.69 11.42 3.26 3.26 0 0 1 17.83 16.78 3.03 3.03 0 0 1 12 18.18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 5.12A3.03 3.03 0 0 0 6.64 6.29 3.26 3.26 0 0 0 4.31 11.42 3.26 3.26 0 0 0 6.17 16.78 3.03 3.03 0 0 0 12 18.18z'/><path d='M12 5.12A3.03 3.03 0 0 1 17.36 6.29 3.26 3.26 0 0 1 19.69 11.42 3.26 3.26 0 0 1 17.83 16.78 3.03 3.03 0 0 1 12 18.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.12A3.03 3.03 0 0 0 6.64 6.29 3.26 3.26 0 0 0 4.31 11.42 3.26 3.26 0 0 0 6.17 16.78 3.03 3.03 0 0 0 12 18.18z'/><path d='M12 5.12A3.03 3.03 0 0 1 17.36 6.29 3.26 3.26 0 0 1 19.69 11.42 3.26 3.26 0 0 1 17.83 16.78 3.03 3.03 0 0 1 12 18.18z'/><path d='M8.04 10.02a1.86 1.86 0 0 1 1.86 1.86M15.96 10.02a1.86 1.86 0 0 0 -1.86 1.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
