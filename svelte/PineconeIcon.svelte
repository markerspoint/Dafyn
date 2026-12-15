<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21.5c-3.75 0-6.5-4-6.5-8.75 0-4.75 2.75-8.25 6.5-8.25s6.5 3.5 6.5 8.25c0 4.75-2.75 8.75-6.5 8.75z'/><path d='M7.5 9.75 12 12.5l4.5-2.75M6.5 14.5 12 17.75l5.5-3.25'/><path d='M12 4.5V2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 9.75 12 12.5l4.5-2.75M6.5 14.5 12 17.75l5.5-3.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21.5c-3.75 0-6.5-4-6.5-8.75 0-4.75 2.75-8.25 6.5-8.25s6.5 3.5 6.5 8.25c0 4.75-2.75 8.75-6.5 8.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5V2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 21.5c-3.75 0-6.5-4-6.5-8.75 0-4.75 2.75-8.25 6.5-8.25s6.5 3.5 6.5 8.25c0 4.75-2.75 8.75-6.5 8.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21.5c-3.75 0-6.5-4-6.5-8.75 0-4.75 2.75-8.25 6.5-8.25s6.5 3.5 6.5 8.25c0 4.75-2.75 8.75-6.5 8.75z'/><path d='M7.5 9.75 12 12.5l4.5-2.75M6.5 14.5 12 17.75l5.5-3.25'/><path d='M12 4.5V2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
