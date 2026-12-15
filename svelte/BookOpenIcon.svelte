<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.6C10.1 5.15 7.6 4.6 4.6 4.75a1 1 0 0 0-.95 1V17.6a1 1 0 0 0 1.05 1c2.8-.1 5.1.4 7.3 1.75 2.2-1.35 4.5-1.85 7.3-1.75a1 1 0 0 0 1.05-1V5.75a1 1 0 0 0-.95-1c-3-.15-5.5.4-7.4 1.85z'/><path d='M12 6.6v13.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.6v13.5' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.6C10.1 5.15 7.6 4.6 4.6 4.75a1 1 0 0 0-.95 1V17.6a1 1 0 0 0 1.05 1c2.8-.1 5.1.4 7.3 1.75 2.2-1.35 4.5-1.85 7.3-1.75a1 1 0 0 0 1.05-1V5.75a1 1 0 0 0-.95-1c-3-.15-5.5.4-7.4 1.85z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.6C10.1 5.15 7.6 4.6 4.6 4.75a1 1 0 0 0-.95 1V17.6a1 1 0 0 0 1.05 1c2.8-.1 5.1.4 7.3 1.75 2.2-1.35 4.5-1.85 7.3-1.75a1 1 0 0 0 1.05-1V5.75a1 1 0 0 0-.95-1c-3-.15-5.5.4-7.4 1.85z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.6C10.1 5.15 7.6 4.6 4.6 4.75a1 1 0 0 0-.95 1V17.6a1 1 0 0 0 1.05 1c2.8-.1 5.1.4 7.3 1.75 2.2-1.35 4.5-1.85 7.3-1.75a1 1 0 0 0 1.05-1V5.75a1 1 0 0 0-.95-1c-3-.15-5.5.4-7.4 1.85z'/><path d='M12 6.6v13.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
