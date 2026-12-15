<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.14 3.5h3.73v3.26c0 1.63 3.03 2.33 3.03 5.36V18.17a2.33 2.33 0 0 1 -2.33 2.33h-5.12a2.33 2.33 0 0 1 -2.33 -2.33V12.12c0 -3.03 3.03 -3.73 3.03 -5.36z'/><path d='M10.14 6.76h3.73'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='9.67' y='13.05' width='4.66' height='3.96' rx='0.93'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.14 3.5h3.73v3.26c0 1.63 3.03 2.33 3.03 5.36V18.17a2.33 2.33 0 0 1 -2.33 2.33h-5.12a2.33 2.33 0 0 1 -2.33 -2.33V12.12c0 -3.03 3.03 -3.73 3.03 -5.36z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 6.76h2.79' stroke-width='1.6'/><rect x='9.67' y='13.05' width='4.66' height='3.96' rx='0.93' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.14 3.5h3.73v3.26c0 1.63 3.03 2.33 3.03 5.36V18.17a2.33 2.33 0 0 1 -2.33 2.33h-5.12a2.33 2.33 0 0 1 -2.33 -2.33V12.12c0 -3.03 3.03 -3.73 3.03 -5.36z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.14 3.5h3.73v3.26c0 1.63 3.03 2.33 3.03 5.36V18.17a2.33 2.33 0 0 1 -2.33 2.33h-5.12a2.33 2.33 0 0 1 -2.33 -2.33V12.12c0 -3.03 3.03 -3.73 3.03 -5.36z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.14 3.5h3.73v3.26c0 1.63 3.03 2.33 3.03 5.36V18.17a2.33 2.33 0 0 1 -2.33 2.33h-5.12a2.33 2.33 0 0 1 -2.33 -2.33V12.12c0 -3.03 3.03 -3.73 3.03 -5.36z'/><path d='M10.14 6.76h3.73'/><rect x='9.67' y='13.05' width='4.66' height='3.96' rx='0.93'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
