<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='8.5' width='7' height='7' rx='1.75'/><path d='M4.03 9.86A8.25 8.25 0 0 1 19.97 9.86M19.97 14.14A8.25 8.25 0 0 1 4.03 14.14'/><path d='M20.91 7.28L19.97 9.86L17.86 8.1M3.09 16.72L4.03 14.14L6.14 15.9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9v2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='8.5' width='7' height='7' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.03 9.86A8.25 8.25 0 0 1 19.97 9.86M19.97 14.14A8.25 8.25 0 0 1 4.03 14.14'/><path d='M20.91 7.28L19.97 9.86L17.86 8.1M3.09 16.72L4.03 14.14L6.14 15.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.5' y='8.5' width='7' height='7' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='8.5' width='7' height='7' rx='1.75'/><path d='M4.03 9.86A8.25 8.25 0 0 1 19.97 9.86M19.97 14.14A8.25 8.25 0 0 1 4.03 14.14'/><path d='M20.91 7.28L19.97 9.86L17.86 8.1M3.09 16.72L4.03 14.14L6.14 15.9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
