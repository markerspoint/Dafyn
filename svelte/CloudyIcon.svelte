<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.98 13.34H18.04A2.46 2.46 0 0 0 18.93 8.59A3.36 3.36 0 1 0 12.29 9.38'/><path d='M6.39 18.72H13.78A3.14 3.14 0 0 0 14 12.46A4.03 4.03 0 1 0 5.95 12.93A2.91 2.91 0 0 0 6.39 18.72z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.39 18.72H13.78A3.14 3.14 0 0 0 14 12.46A4.03 4.03 0 1 0 5.95 12.93A2.91 2.91 0 0 0 6.39 18.72z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.44 13.34H18.04A2.46 2.46 0 0 0 18.93 8.59A3.36 3.36 0 1 0 12.22 8.87A2.24 2.24 0 0 0 12.44 13.34z'/><path d='M6.39 18.72H13.78A3.14 3.14 0 0 0 14 12.46A4.03 4.03 0 1 0 5.95 12.93A2.91 2.91 0 0 0 6.39 18.72z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.39 18.72H13.78A3.14 3.14 0 0 0 14 12.46A4.03 4.03 0 1 0 5.95 12.93A2.91 2.91 0 0 0 6.39 18.72z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.44 13.34H18.04A2.46 2.46 0 0 0 18.93 8.59A3.36 3.36 0 1 0 12.22 8.87A2.24 2.24 0 0 0 12.44 13.34z'/><path d='M6.39 18.72H13.78A3.14 3.14 0 0 0 14 12.46A4.03 4.03 0 1 0 5.95 12.93A2.91 2.91 0 0 0 6.39 18.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.98 13.34H18.04A2.46 2.46 0 0 0 18.93 8.59A3.36 3.36 0 1 0 12.29 9.38'/><path d='M6.39 18.72H13.78A3.14 3.14 0 0 0 14 12.46A4.03 4.03 0 1 0 5.95 12.93A2.91 2.91 0 0 0 6.39 18.72z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
