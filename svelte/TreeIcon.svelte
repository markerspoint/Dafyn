<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a5.25 5.25 0 0 1 5.15 4.3A4.4 4.4 0 0 1 16 15.75H8a4.4 4.4 0 0 1-1.15-8.45A5.25 5.25 0 0 1 12 3z'/><path d='M12 21v-9.25M12 14l2.25-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.75v-4M12 14l2.25-2.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a5.25 5.25 0 0 1 5.15 4.3A4.4 4.4 0 0 1 16 15.75H8a4.4 4.4 0 0 1-1.15-8.45A5.25 5.25 0 0 1 12 3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21v-5.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3a5.25 5.25 0 0 1 5.15 4.3A4.4 4.4 0 0 1 16 15.75H8a4.4 4.4 0 0 1-1.15-8.45A5.25 5.25 0 0 1 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a5.25 5.25 0 0 1 5.15 4.3A4.4 4.4 0 0 1 16 15.75H8a4.4 4.4 0 0 1-1.15-8.45A5.25 5.25 0 0 1 12 3z'/><path d='M12 21v-9.25M12 14l2.25-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
