<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.04 13.28h7.92v4.19a3.03 3.03 0 0 1 -3.03 3.03h-1.86a3.03 3.03 0 0 1 -3.03 -3.03z'/><rect x='8.97' y='3.5' width='6.05' height='3.73' rx='1.86'/><path d='M12 7.22v6.05'/><path d='M12 15.61v2.33'/><path d='M11.07 5.36h1.86'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.61v2.33' stroke-width='1.6'/><path d='M11.07 5.36h1.86' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.04 13.28h7.92v4.19a3.03 3.03 0 0 1 -3.03 3.03h-1.86a3.03 3.03 0 0 1 -3.03 -3.03z'/><rect x='8.97' y='3.5' width='6.05' height='3.73' rx='1.86'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.22v6.05'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.04 13.28h7.92v4.19a3.03 3.03 0 0 1 -3.03 3.03h-1.86a3.03 3.03 0 0 1 -3.03 -3.03z'/><rect x='8.97' y='3.5' width='6.05' height='3.73' rx='1.86'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.04 13.28h7.92v4.19a3.03 3.03 0 0 1 -3.03 3.03h-1.86a3.03 3.03 0 0 1 -3.03 -3.03z'/><rect x='8.97' y='3.5' width='6.05' height='3.73' rx='1.86'/><path d='M12 7.22v6.05'/><path d='M12 15.61v2.33'/><path d='M11.07 5.36h1.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
