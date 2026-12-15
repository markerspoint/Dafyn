<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.56' r='6.05'/><path d='M8.74 15.15 7.81 20.5l4.19 -1.86 4.19 1.86-0.93 -5.36'/><path d='M12 12.59c-1.77 -1.16 -2.65 -2.14 -2.65 -3.21 0 -0.84 0.65 -1.44 1.4 -1.44 0.56 0 0.98 0.28 1.26 0.75 0.28 -0.47 0.7 -0.75 1.26 -0.75 0.75 0 1.4 0.61 1.4 1.44 0 1.07 -0.88 2.05 -2.65 3.21z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.59c-1.77 -1.16 -2.65 -2.14 -2.65 -3.21 0 -0.84 0.65 -1.44 1.4 -1.44 0.56 0 0.98 0.28 1.26 0.75 0.28 -0.47 0.7 -0.75 1.26 -0.75 0.75 0 1.4 0.61 1.4 1.44 0 1.07 -0.88 2.05 -2.65 3.21z' fill='black' stroke-width='1.2'/><circle cx='12' cy='9.56' r='7.22' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.56' r='6.05'/><path d='M8.74 15.15 7.81 20.5l4.19 -1.86 4.19 1.86-0.93 -5.36z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.56' r='6.05'/><path d='M8.74 15.15 7.81 20.5l4.19 -1.86 4.19 1.86-0.93 -5.36z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.56' r='6.05'/><path d='M8.74 15.15 7.81 20.5l4.19 -1.86 4.19 1.86-0.93 -5.36'/><path d='M12 12.59c-1.77 -1.16 -2.65 -2.14 -2.65 -3.21 0 -0.84 0.65 -1.44 1.4 -1.44 0.56 0 0.98 0.28 1.26 0.75 0.28 -0.47 0.7 -0.75 1.26 -0.75 0.75 0 1.4 0.61 1.4 1.44 0 1.07 -0.88 2.05 -2.65 3.21z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
