<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.95' y='3.5' width='12.11' height='14.9' rx='4.19'/><path d='M5.95 7.46h12.11'/><path d='M8.74 18.41V20.5M15.26 18.41V20.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 10.49c1.02 1.12 1.77 2.05 1.77 3.03a1.77 1.77 0 0 1 -3.54 0c0 -0.98 0.75 -1.91 1.77 -3.03z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.95' y='3.5' width='12.11' height='14.9' rx='4.19'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 7.46h12.11' stroke-width='1.5'/><path d='M12 10.49c1.02 1.12 1.77 2.05 1.77 3.03a1.77 1.77 0 0 1 -3.54 0c0 -0.98 0.75 -1.91 1.77 -3.03z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.95' y='3.5' width='12.11' height='14.9' rx='4.19'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.74 18.41V20.5M15.26 18.41V20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.95' y='3.5' width='12.11' height='14.9' rx='4.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.95' y='3.5' width='12.11' height='14.9' rx='4.19'/><path d='M5.95 7.46h12.11'/><path d='M12 10.49c1.02 1.12 1.77 2.05 1.77 3.03a1.77 1.77 0 0 1 -3.54 0c0 -0.98 0.75 -1.91 1.77 -3.03z'/><path d='M8.74 18.41V20.5M15.26 18.41V20.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
