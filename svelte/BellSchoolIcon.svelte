<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 17.55c0.91 -0.91 1.59 -2.27 1.59 -3.85V12.56a5.21 5.21 0 0 1 10.43 0v1.13c0 1.59 0.68 2.95 1.59 3.85z'/><rect x='10.87' y='3.5' width='2.27' height='3.85' rx='1.13'/><circle cx='12' cy='19.36' r='1.13'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.2 17.55c0.91 -0.91 1.59 -2.27 1.59 -3.85V12.56a5.21 5.21 0 0 1 10.43 0v1.13c0 1.59 0.68 2.95 1.59 3.85z'/><rect x='10.87' y='3.5' width='2.27' height='3.85' rx='1.13'/><circle cx='12' cy='19.36' r='1.13'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.65 17.55h12.69' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 17.55c0.91 -0.91 1.59 -2.27 1.59 -3.85V12.56a5.21 5.21 0 0 1 10.43 0v1.13c0 1.59 0.68 2.95 1.59 3.85z'/><rect x='10.87' y='3.5' width='2.27' height='3.85' rx='1.13'/><circle cx='12' cy='19.36' r='1.13'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.2 17.55c0.91 -0.91 1.59 -2.27 1.59 -3.85V12.56a5.21 5.21 0 0 1 10.43 0v1.13c0 1.59 0.68 2.95 1.59 3.85z'/><rect x='10.87' y='3.5' width='2.27' height='3.85' rx='1.13'/><circle cx='12' cy='19.36' r='1.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 17.55c0.91 -0.91 1.59 -2.27 1.59 -3.85V12.56a5.21 5.21 0 0 1 10.43 0v1.13c0 1.59 0.68 2.95 1.59 3.85z'/><rect x='10.87' y='3.5' width='2.27' height='3.85' rx='1.13'/><circle cx='12' cy='19.36' r='1.13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
