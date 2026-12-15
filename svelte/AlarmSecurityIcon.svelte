<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 17.25V13a5.75 5.75 0 0 1 11.5 0v4.25'/><rect x='3.75' y='17.25' width='16.5' height='3.75' rx='1.88'/><path d='M12 2.75v1.75M4.5 6l1.25 1.25M19.5 6l-1.25 1.25'/><path d='M9.75 13a2.25 2.25 0 0 1 2.25-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 17.25h14' stroke-width='1.5'/><path d='M9.75 13a2.25 2.25 0 0 1 2.25-2.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 17.25V13a5.75 5.75 0 0 1 11.5 0v4.25z'/><rect x='3.75' y='17.25' width='16.5' height='3.75' rx='1.88'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75v1.75M4.5 6l1.25 1.25M19.5 6l-1.25 1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 17.25V13a5.75 5.75 0 0 1 11.5 0v4.25z'/><rect x='3.75' y='17.25' width='16.5' height='3.75' rx='1.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 17.25V13a5.75 5.75 0 0 1 11.5 0v4.25'/><rect x='3.75' y='17.25' width='16.5' height='3.75' rx='1.88'/><path d='M12 2.75v1.75M4.5 6l1.25 1.25M19.5 6l-1.25 1.25'/><path d='M9.75 13a2.25 2.25 0 0 1 2.25-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
