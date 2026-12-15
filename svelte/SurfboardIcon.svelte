<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 1.69c2.93 2.54 4.29 6.24 4.29 10v6.1a3.17 3.17 0 0 1 -3.17 3.17h-2.24a3.17 3.17 0 0 1 -3.17 -3.17V11.69c0 -3.76 1.37 -7.46 4.29 -10z' transform='rotate(35 12.75 11.69)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12.75 6.32v11.22' transform='rotate(35 12.75 11.69)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12.75 1.69c2.93 2.54 4.29 6.24 4.29 10v6.1a3.17 3.17 0 0 1 -3.17 3.17h-2.24a3.17 3.17 0 0 1 -3.17 -3.17V11.69c0 -3.76 1.37 -7.46 4.29 -10z' transform='rotate(35 12.75 11.69)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 6.32v11.22' stroke-width='1.6' transform='rotate(35 12.75 11.69)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 1.69c2.93 2.54 4.29 6.24 4.29 10v6.1a3.17 3.17 0 0 1 -3.17 3.17h-2.24a3.17 3.17 0 0 1 -3.17 -3.17V11.69c0 -3.76 1.37 -7.46 4.29 -10z' transform='rotate(35 12.75 11.69)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.75 1.69c2.93 2.54 4.29 6.24 4.29 10v6.1a3.17 3.17 0 0 1 -3.17 3.17h-2.24a3.17 3.17 0 0 1 -3.17 -3.17V11.69c0 -3.76 1.37 -7.46 4.29 -10z' transform='rotate(35 12.75 11.69)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 1.69c2.93 2.54 4.29 6.24 4.29 10v6.1a3.17 3.17 0 0 1 -3.17 3.17h-2.24a3.17 3.17 0 0 1 -3.17 -3.17V11.69c0 -3.76 1.37 -7.46 4.29 -10z' transform='rotate(35 12.75 11.69)'/><path d='M12.75 6.32v11.22' transform='rotate(35 12.75 11.69)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
