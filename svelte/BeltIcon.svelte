<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='6.75' width='8' height='10.5' rx='2.25'/><path d='M5.5 9.25h-.25a2.75 2.75 0 0 0 0 5.5h.25'/><path d='M13.5 9.25h5.25a2.75 2.75 0 0 1 0 5.5H13.5'/><path d='M9.5 12h4'/><circle cx='17.75' cy='12' r='0.85' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='9' width='3.5' height='6' rx='1.25' stroke-width='1.5'/><circle cx='17.75' cy='12' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='9.25' width='19' height='5.5' rx='2.75'/><rect x='5.5' y='6.75' width='8' height='10.5' rx='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 12h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='9.25' width='19' height='5.5' rx='2.75'/><rect x='5.5' y='6.75' width='8' height='10.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='6.75' width='8' height='10.5' rx='2.25'/><path d='M5.5 9.25h-.25a2.75 2.75 0 0 0 0 5.5h.25'/><path d='M13.5 9.25h5.25a2.75 2.75 0 0 1 0 5.5H13.5'/><path d='M9.5 12h4'/><circle cx='17.75' cy='12' r='0.85' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
