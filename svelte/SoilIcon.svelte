<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.56 20.5c0.46 -4.34 3.88 -7.3 8.44 -7.3s7.99 2.97 8.44 7.3z'/><rect x='16.11' y='3.84' width='4.11' height='2.51' rx='1.26' transform='rotate(25 18.16 5.07)'/><path d='M7.89 17.76h1.37M11.32 16.16h1.37M14.74 18.22h1.37'/><path d='M14.05 13.88 17.71 6.35'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.89 17.76h1.37M11.32 16.16h1.37M14.74 18.22h1.37' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.56 20.5c0.46 -4.34 3.88 -7.3 8.44 -7.3s7.99 2.97 8.44 7.3z'/><rect x='16.11' y='3.84' width='4.11' height='2.51' rx='1.26' transform='rotate(25 18.16 5.07)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.05 13.88 17.71 6.35'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.56 20.5c0.46 -4.34 3.88 -7.3 8.44 -7.3s7.99 2.97 8.44 7.3z'/><rect x='16.11' y='3.84' width='4.11' height='2.51' rx='1.26' transform='rotate(25 18.16 5.07)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.56 20.5c0.46 -4.34 3.88 -7.3 8.44 -7.3s7.99 2.97 8.44 7.3z'/><rect x='16.11' y='3.84' width='4.11' height='2.51' rx='1.26' transform='rotate(25 18.16 5.07)'/><path d='M7.89 17.76h1.37M11.32 16.16h1.37M14.74 18.22h1.37'/><path d='M14.05 13.88 17.71 6.35'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
