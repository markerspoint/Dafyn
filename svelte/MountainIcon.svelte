<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.05l4.86 -7.77 2.19 3.16 4.13 -9.47 5.83 14.09z'/><path d='M12.49 9.91l1.21 1.12 1.46 -1.36 1.07 1.12'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 19.05l4.86 -7.77 2.19 3.16 4.13 -9.47 5.83 14.09z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 9.91l1.21 1.12 1.46 -1.36 1.07 1.12' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.05l4.86 -7.77 2.19 3.16 4.13 -9.47 5.83 14.09z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 19.05l4.86 -7.77 2.19 3.16 4.13 -9.47 5.83 14.09z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.05l4.86 -7.77 2.19 3.16 4.13 -9.47 5.83 14.09z'/><path d='M12.49 9.91l1.21 1.12 1.46 -1.36 1.07 1.12'/></g>", "color": "<g fill=\"#fde68a\" stroke=\"none\"><path d='M3.5 19.05l4.86 -7.77 2.19 3.16 4.13 -9.47 5.83 14.09z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.49 9.91l1.21 1.12 1.46 -1.36 1.07 1.12' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.05l4.86 -7.77 2.19 3.16 4.13 -9.47 5.83 14.09z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
