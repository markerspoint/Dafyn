<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 5.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v1.25L14 10.25h-4L6.5 6.75z'/><path d='M10.5 10.25v1M13.5 10.25v1'/><path d='M9.5 6h5'/><rect x='5.25' y='11.25' width='13.5' height='10.25' rx='2.75'/><path d='M12 14.25v1.5'/><path d='M9 18.5h6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.25v1.5' stroke-width='2.2'/><path d='M9 18.5h6' stroke-width='1.6'/><path d='M6 11.25h12' stroke-width='1.5'/><path d='M9.5 6h5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 5.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v1.25L14 10.25h-4L6.5 6.75z'/><rect x='10.5' y='9.5' width='3' height='2' rx='0.5'/><rect x='5.25' y='11.25' width='13.5' height='10.25' rx='2.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 5.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v1.25L14 10.25h-4L6.5 6.75z'/><rect x='10.5' y='9.5' width='3' height='2' rx='0.5'/><rect x='5.25' y='11.25' width='13.5' height='10.25' rx='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 5.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v1.25L14 10.25h-4L6.5 6.75z'/><path d='M10.5 10.25v1M13.5 10.25v1'/><path d='M9.5 6h5'/><rect x='5.25' y='11.25' width='13.5' height='10.25' rx='2.75'/><path d='M12 14.25v1.5'/><path d='M9 18.5h6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
