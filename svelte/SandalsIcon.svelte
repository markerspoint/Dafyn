<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 0 4.82 2.3 4.82 5.74 0 2.76 -1.15 3.91 -1.15 6.43 0 2.76 -1.38 4.82 -3.68 4.82s-3.68 -2.07 -3.68 -4.82c0 -2.53 -1.15 -3.68 -1.15 -6.43C7.18 5.8 9.24 3.5 12 3.5z'/><path d='M7.64 10.39 12 6.72l4.36 3.68'/><path d='M12 6.72V5.34'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.64 10.39 12 6.72l4.36 3.68' stroke-width='1.5'/><path d='M12 6.72V5.34' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 0 4.82 2.3 4.82 5.74 0 2.76 -1.15 3.91 -1.15 6.43 0 2.76 -1.38 4.82 -3.68 4.82s-3.68 -2.07 -3.68 -4.82c0 -2.53 -1.15 -3.68 -1.15 -6.43C7.18 5.8 9.24 3.5 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c2.76 0 4.82 2.3 4.82 5.74 0 2.76 -1.15 3.91 -1.15 6.43 0 2.76 -1.38 4.82 -3.68 4.82s-3.68 -2.07 -3.68 -4.82c0 -2.53 -1.15 -3.68 -1.15 -6.43C7.18 5.8 9.24 3.5 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.76 0 4.82 2.3 4.82 5.74 0 2.76 -1.15 3.91 -1.15 6.43 0 2.76 -1.38 4.82 -3.68 4.82s-3.68 -2.07 -3.68 -4.82c0 -2.53 -1.15 -3.68 -1.15 -6.43C7.18 5.8 9.24 3.5 12 3.5z'/><path d='M7.64 10.39 12 6.72l4.36 3.68'/><path d='M12 6.72V5.34'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
