<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 8V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V8'/><path d='M7 17.25H5.75a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v3.25a3 3 0 0 1-3 3H17'/><rect x='7' y='13.5' width='10' height='7.5' rx='1.75'/><path d='M17 11.25h0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='13.5' width='10' height='7.5' rx='1.75' stroke-width='4.5' fill='black'/><path d='M17 11.25h0'/><path d='M7 8h10' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 8V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V8z'/><rect x='2.75' y='8' width='18.5' height='9.25' rx='3'/><rect x='7' y='13.5' width='10' height='7.5' rx='1.75'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='13.5' width='10' height='7.5' rx='1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 8V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V8z'/><rect x='2.75' y='8' width='18.5' height='9.25' rx='3'/><rect x='7' y='13.5' width='10' height='7.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 8V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V8'/><path d='M7 17.25H5.75a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v3.25a3 3 0 0 1-3 3H17'/><rect x='7' y='13.5' width='10' height='7.5' rx='1.75'/><path d='M17 11.25h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
