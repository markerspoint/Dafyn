<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/><path d='M3.5 9.75h17'/><path d='M8 3v3.5M16 3v3.5'/><path d='M12 18.5s-3.5-2-3.5-4.25a1.75 1.75 0 0 1 3.5-.6 1.75 1.75 0 0 1 3.5.6c0 2.25-3.5 4.25-3.5 4.25z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.75h17' stroke-width='1.5'/><path d='M8 3v3.5M16 3v3.5' stroke-width='3.75'/><path d='M12 18.5s-3.5-2-3.5-4.25a1.75 1.75 0 0 1 3.5-.6 1.75 1.75 0 0 1 3.5.6c0 2.25-3.5 4.25-3.5 4.25z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 3v3.5M16 3v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/><path d='M3.5 9.75h17'/><path d='M8 3v3.5M16 3v3.5'/><path d='M12 18.5s-3.5-2-3.5-4.25a1.75 1.75 0 0 1 3.5-.6 1.75 1.75 0 0 1 3.5.6c0 2.25-3.5 4.25-3.5 4.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
