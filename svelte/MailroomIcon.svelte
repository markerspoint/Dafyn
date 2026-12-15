<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.88' width='15.5' height='14.24' rx='2.93'/><path d='M4.25 12h15.5M9.49 4.88v14.24M14.51 4.88v14.24'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.95 9.07h2.09'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.88' width='15.5' height='14.24' rx='2.93'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.34' y='6.97' width='2.3' height='3.77' rx='0.63' fill='black' stroke-width='1.5'/><rect x='15.35' y='6.97' width='2.3' height='3.77' rx='0.63' fill='black' stroke-width='1.5'/><rect x='6.34' y='13.68' width='2.3' height='3.35' rx='0.63' fill='black' stroke-width='1.5'/><rect x='10.95' y='13.68' width='2.09' height='3.35' rx='0.63' fill='black' stroke-width='1.5'/><rect x='15.35' y='13.68' width='2.3' height='3.35' rx='0.63' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.88' width='15.5' height='14.24' rx='2.93'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.88' width='15.5' height='14.24' rx='2.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.88' width='15.5' height='14.24' rx='2.93'/><path d='M4.25 12h15.5M9.49 4.88v14.24M14.51 4.88v14.24'/><path d='M10.95 9.07h2.09'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
