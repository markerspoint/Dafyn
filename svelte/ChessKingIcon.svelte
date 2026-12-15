<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.51 9.09h6.99a1.4 1.4 0 0 1 1.34 1.77l-1.34 4.75-0.47 1.4H8.97l-0.47 -1.4-1.34 -4.75a1.4 1.4 0 0 1 1.34 -1.77z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/><path d='M12 3.5v5.59M9.9 5.37h4.19'/><path d='M8.97 13.05h6.05'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.81 17.01h8.38' stroke-width='1.5'/><path d='M8.97 13.05h6.05' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.51 9.09h6.99a1.4 1.4 0 0 1 1.34 1.77l-1.34 4.75-0.47 1.4H8.97l-0.47 -1.4-1.34 -4.75a1.4 1.4 0 0 1 1.34 -1.77z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v5.59M9.9 5.37h4.19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.51 9.09h6.99a1.4 1.4 0 0 1 1.34 1.77l-1.34 4.75-0.47 1.4H8.97l-0.47 -1.4-1.34 -4.75a1.4 1.4 0 0 1 1.34 -1.77z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.51 9.09h6.99a1.4 1.4 0 0 1 1.34 1.77l-1.34 4.75-0.47 1.4H8.97l-0.47 -1.4-1.34 -4.75a1.4 1.4 0 0 1 1.34 -1.77z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/><path d='M12 3.5v5.59M9.9 5.37h4.19'/><path d='M8.97 13.05h6.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
