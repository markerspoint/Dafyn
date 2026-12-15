<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.69c0 5.19 3.78 9.21 8.5 9.21s8.5 -4.01 8.5 -9.21'/><ellipse cx='12' cy='8.69' rx='8.5' ry='2.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.28 12.71l2.36 2.36M11.06 12.47l2.83 2.83M15.31 12.47l1.65 1.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 8.69c0 5.19 3.78 9.21 8.5 9.21s8.5 -4.01 8.5 -9.21z'/><ellipse cx='12' cy='8.69' rx='8.5' ry='2.6'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='8.69' rx='6.14' ry='0.94' fill='black'/><path d='M7.28 12.71l2.36 2.36M11.06 12.47l2.83 2.83M15.31 12.47l1.65 1.65' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.69c0 5.19 3.78 9.21 8.5 9.21s8.5 -4.01 8.5 -9.21z'/><ellipse cx='12' cy='8.69' rx='8.5' ry='2.6'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8.69c0 5.19 3.78 9.21 8.5 9.21s8.5 -4.01 8.5 -9.21z'/><ellipse cx='12' cy='8.69' rx='8.5' ry='2.6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.69c0 5.19 3.78 9.21 8.5 9.21s8.5 -4.01 8.5 -9.21'/><ellipse cx='12' cy='8.69' rx='8.5' ry='2.6'/><path d='M7.28 12.71l2.36 2.36M11.06 12.47l2.83 2.83M15.31 12.47l1.65 1.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
