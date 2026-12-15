<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.1 16.18L16.18 20.1A2 2 0 0 1 14.77 20.68L9.23 20.68A2 2 0 0 1 7.82 20.1L3.9 16.18A2 2 0 0 1 3.32 14.77L3.32 9.23A2 2 0 0 1 3.9 7.82L7.82 3.9A2 2 0 0 1 9.23 3.32L14.77 3.32A2 2 0 0 1 16.18 3.9L20.1 7.82A2 2 0 0 1 20.68 9.23L20.68 14.77A2 2 0 0 1 20.1 16.18z'/><path d='M12 7.75v4.75'/><path d='M12 16.25h.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.75v4.75' stroke-width='2.2'/><path d='M12 16.25h.01' stroke-width='2.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.1 16.18L16.18 20.1A2 2 0 0 1 14.77 20.68L9.23 20.68A2 2 0 0 1 7.82 20.1L3.9 16.18A2 2 0 0 1 3.32 14.77L3.32 9.23A2 2 0 0 1 3.9 7.82L7.82 3.9A2 2 0 0 1 9.23 3.32L14.77 3.32A2 2 0 0 1 16.18 3.9L20.1 7.82A2 2 0 0 1 20.68 9.23L20.68 14.77A2 2 0 0 1 20.1 16.18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.1 16.18L16.18 20.1A2 2 0 0 1 14.77 20.68L9.23 20.68A2 2 0 0 1 7.82 20.1L3.9 16.18A2 2 0 0 1 3.32 14.77L3.32 9.23A2 2 0 0 1 3.9 7.82L7.82 3.9A2 2 0 0 1 9.23 3.32L14.77 3.32A2 2 0 0 1 16.18 3.9L20.1 7.82A2 2 0 0 1 20.68 9.23L20.68 14.77A2 2 0 0 1 20.1 16.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.1 16.18L16.18 20.1A2 2 0 0 1 14.77 20.68L9.23 20.68A2 2 0 0 1 7.82 20.1L3.9 16.18A2 2 0 0 1 3.32 14.77L3.32 9.23A2 2 0 0 1 3.9 7.82L7.82 3.9A2 2 0 0 1 9.23 3.32L14.77 3.32A2 2 0 0 1 16.18 3.9L20.1 7.82A2 2 0 0 1 20.68 9.23L20.68 14.77A2 2 0 0 1 20.1 16.18z'/><path d='M12 7.75v4.75'/><path d='M12 16.25h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
