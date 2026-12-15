<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.06 13.05h14.91a1.92 1.92 0 0 1 1.92 1.92v0.24a1.44 1.44 0 0 1 -1.44 1.44H2.06a1.8 1.8 0 0 1 0 -3.61z' transform='rotate(-35 10 10.89)'/><path d='M11.68 11.85V8.73a1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0V11.85z' transform='rotate(-35 10 10.89)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.09 8.97v2.89M16.49 8.97v2.89' transform='rotate(-35 10 10.89)' stroke-width='1.4'/><path d='M10.96 12.43h8.66' transform='rotate(-35 10 10.89)' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.06 13.05h14.91a1.92 1.92 0 0 1 1.92 1.92v0.24a1.44 1.44 0 0 1 -1.44 1.44H2.06a1.8 1.8 0 0 1 0 -3.61z' transform='rotate(-35 10 10.89)'/><path d='M11.68 11.85V8.73a1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0V11.85z' transform='rotate(-35 10 10.89)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.06 13.05h14.91a1.92 1.92 0 0 1 1.92 1.92v0.24a1.44 1.44 0 0 1 -1.44 1.44H2.06a1.8 1.8 0 0 1 0 -3.61z' transform='rotate(-35 10 10.89)'/><path d='M11.68 11.85V8.73a1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0V11.85z' transform='rotate(-35 10 10.89)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.06 13.05h14.91a1.92 1.92 0 0 1 1.92 1.92v0.24a1.44 1.44 0 0 1 -1.44 1.44H2.06a1.8 1.8 0 0 1 0 -3.61z' transform='rotate(-35 10 10.89)'/><path d='M11.68 11.85V8.73a1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0 1.2 1.2 0 0 1 2.41 0V11.85z' transform='rotate(-35 10 10.89)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
