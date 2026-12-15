<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='18.5' rx='4'/><path d='M8.5 6.25h7'/><path d='M12 9a3 3 0 0 0-1.75 5.45V15.5h3.5v-1.05A3 3 0 0 0 12 9z'/><path d='M10.75 17.75h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 6.25h7'/><path d='M12 9a3 3 0 0 0-1.75 5.45V15.5h3.5v-1.05A3 3 0 0 0 12 9z' fill='black' stroke-width='1.5'/><path d='M10.75 17.75h2.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='18.5' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='2.75' width='16' height='18.5' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='18.5' rx='4'/><path d='M8.5 6.25h7'/><path d='M12 9a3 3 0 0 0-1.75 5.45V15.5h3.5v-1.05A3 3 0 0 0 12 9z'/><path d='M10.75 17.75h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
