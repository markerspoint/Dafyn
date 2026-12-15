<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 18V8.25a1.5 1.5 0 0 1 3 0V6.5a1.5 1.5 0 0 1 3 0v.75a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0V14a4 4 0 0 1-4 4H6L2.8 14.5a1.5 1.5 0 0 1 2.3-1.9L7.5 15.5z'/><rect x='6.5' y='18' width='11' height='3' rx='1.25'/><path d='M10.5 8.25v3.5M13.5 7.25v4.5M16.5 8.75v3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 8.25v3.5M13.5 7.25v4.5M16.5 8.75v3' stroke-width='1.5'/><path d='M7 18h10' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 18V8.25a1.5 1.5 0 0 1 3 0V6.5a1.5 1.5 0 0 1 3 0v.75a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0V14a4 4 0 0 1-4 4H6L2.8 14.5a1.5 1.5 0 0 1 2.3-1.9L7.5 15.5z'/><rect x='6.5' y='18' width='11' height='3' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 18V8.25a1.5 1.5 0 0 1 3 0V6.5a1.5 1.5 0 0 1 3 0v.75a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0V14a4 4 0 0 1-4 4H6L2.8 14.5a1.5 1.5 0 0 1 2.3-1.9L7.5 15.5z'/><rect x='6.5' y='18' width='11' height='3' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 18V8.25a1.5 1.5 0 0 1 3 0V6.5a1.5 1.5 0 0 1 3 0v.75a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1 3 0V14a4 4 0 0 1-4 4H6L2.8 14.5a1.5 1.5 0 0 1 2.3-1.9L7.5 15.5z'/><rect x='6.5' y='18' width='11' height='3' rx='1.25'/><path d='M10.5 8.25v3.5M13.5 7.25v4.5M16.5 8.75v3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
