<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.78c2.76 -1.38 5.74 -0.92 8.5 0.69 2.76 -1.61 5.74 -2.07 8.5 -0.69 0 3.68 -1.84 6.43 -4.36 6.43-1.84 0 -2.99 -1.15 -4.14 -2.53-1.15 1.38 -2.3 2.53 -4.14 2.53-2.53 0 -4.36 -2.76 -4.36 -6.43z'/><ellipse cx='8.09' cy='9.08' rx='1.84' ry='1.15'/><ellipse cx='15.91' cy='9.08' rx='1.84' ry='1.15'/><path d='M17.05 13.45l2.07 4.59'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.09' cy='9.08' rx='1.84' ry='1.15' fill='black'/><ellipse cx='15.91' cy='9.08' rx='1.84' ry='1.15' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.78c2.76 -1.38 5.74 -0.92 8.5 0.69 2.76 -1.61 5.74 -2.07 8.5 -0.69 0 3.68 -1.84 6.43 -4.36 6.43-1.84 0 -2.99 -1.15 -4.14 -2.53-1.15 1.38 -2.3 2.53 -4.14 2.53-2.53 0 -4.36 -2.76 -4.36 -6.43z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.05 13.45l2.07 4.59'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.78c2.76 -1.38 5.74 -0.92 8.5 0.69 2.76 -1.61 5.74 -2.07 8.5 -0.69 0 3.68 -1.84 6.43 -4.36 6.43-1.84 0 -2.99 -1.15 -4.14 -2.53-1.15 1.38 -2.3 2.53 -4.14 2.53-2.53 0 -4.36 -2.76 -4.36 -6.43z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.78c2.76 -1.38 5.74 -0.92 8.5 0.69 2.76 -1.61 5.74 -2.07 8.5 -0.69 0 3.68 -1.84 6.43 -4.36 6.43-1.84 0 -2.99 -1.15 -4.14 -2.53-1.15 1.38 -2.3 2.53 -4.14 2.53-2.53 0 -4.36 -2.76 -4.36 -6.43z'/><ellipse cx='8.09' cy='9.08' rx='1.84' ry='1.15'/><ellipse cx='15.91' cy='9.08' rx='1.84' ry='1.15'/><path d='M17.05 13.45l2.07 4.59'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
