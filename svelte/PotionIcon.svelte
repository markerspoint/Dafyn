<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 5.34h3.21v3.44a5.97 5.97 0 1 1 -3.21 0z'/><rect x='9.02' y='3.5' width='5.97' height='2.3' rx='1.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.41 14.76c1.47 -0.92 3.12 -0.92 4.59 0s3.12 0.92 4.59 0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10.39 5.34h3.21v3.44a5.97 5.97 0 1 1 -3.21 0z'/><rect x='9.02' y='3.5' width='5.97' height='2.3' rx='1.15'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 5.8h5.51' stroke-width='1.3'/><path d='M7.41 14.76c1.47 -0.92 3.12 -0.92 4.59 0s3.12 0.92 4.59 0' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 5.34h3.21v3.44a5.97 5.97 0 1 1 -3.21 0z'/><rect x='9.02' y='3.5' width='5.97' height='2.3' rx='1.15'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.39 5.34h3.21v3.44a5.97 5.97 0 1 1 -3.21 0z'/><rect x='9.02' y='3.5' width='5.97' height='2.3' rx='1.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 5.34h3.21v3.44a5.97 5.97 0 1 1 -3.21 0z'/><rect x='9.02' y='3.5' width='5.97' height='2.3' rx='1.15'/><path d='M7.41 14.76c1.47 -0.92 3.12 -0.92 4.59 0s3.12 0.92 4.59 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
