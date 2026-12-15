<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 13.21V5.93a2.43 2.43 0 0 0 -4.86 0v9.47A2.19 2.19 0 0 0 7.63 17.58h8.74a2.19 2.19 0 0 0 0 -4.37z'/><path d='M10.3 13.21v4.37'/><path d='M10.3 10.05h4.86'/><path d='M12 17.58v2.91M8.36 20.5h7.29'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.3 13.21V5.93a2.43 2.43 0 0 0 -4.86 0v9.47A2.19 2.19 0 0 0 7.63 17.58h8.74a2.19 2.19 0 0 0 0 -4.37z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 13.21v3.89' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 13.21V5.93a2.43 2.43 0 0 0 -4.86 0v9.47A2.19 2.19 0 0 0 7.63 17.58h8.74a2.19 2.19 0 0 0 0 -4.37z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 10.05h4.86'/><path d='M12 17.58v2.91M8.36 20.5h7.29'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.3 13.21V5.93a2.43 2.43 0 0 0 -4.86 0v9.47A2.19 2.19 0 0 0 7.63 17.58h8.74a2.19 2.19 0 0 0 0 -4.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 13.21V5.93a2.43 2.43 0 0 0 -4.86 0v9.47A2.19 2.19 0 0 0 7.63 17.58h8.74a2.19 2.19 0 0 0 0 -4.37z'/><path d='M10.3 13.21v4.37'/><path d='M10.3 10.05h4.86'/><path d='M12 17.58v2.91M8.36 20.5h7.29'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
