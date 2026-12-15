<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.71 11.06V9.87a3.83 3.83 0 0 0 -3.83 -3.83H8.08a3.83 3.83 0 0 0 -3.83 3.83V15.61a3.83 3.83 0 0 0 3.83 3.83h2.25'/><path d='M4.25 10.3h14.45'/><path d='M8.08 4.56v2.98M14.88 4.56v2.98'/><path d='M12.76 19.44v-2.04l4.59 -4.59a1.45 1.45 0 0 1 2.04 2.04l-4.59 4.59z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.3h14.45' stroke-width='1.5'/><path d='M8.08 4.56v2.98M14.88 4.56v2.98' stroke-width='3.75'/><path d='M12.76 19.44v-2.04l4.59 -4.59a1.45 1.45 0 0 1 2.04 2.04l-4.59 4.59z' stroke-width='5.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='6.05' width='14.45' height='13.39' rx='3.83'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.76 19.44v-2.04l4.59 -4.59a1.45 1.45 0 0 1 2.04 2.04l-4.59 4.59z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.08 4.56v2.98M14.88 4.56v2.98'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='6.05' width='14.45' height='13.39' rx='3.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.71 11.06V9.87a3.83 3.83 0 0 0 -3.83 -3.83H8.08a3.83 3.83 0 0 0 -3.83 3.83V15.61a3.83 3.83 0 0 0 3.83 3.83h2.25'/><path d='M4.25 10.3h14.45'/><path d='M8.08 4.56v2.98M14.88 4.56v2.98'/><path d='M12.76 19.44v-2.04l4.59 -4.59a1.45 1.45 0 0 1 2.04 2.04l-4.59 4.59z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
