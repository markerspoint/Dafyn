<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='9' width='18' height='11.5' rx='3.25'/><path d='M11.5 9V5.25a2 2 0 0 1 2-2h3.5a2 2 0 0 1 2 2V9'/><rect x='5.75' y='11.75' width='3.25' height='6' rx='1.625'/><path d='M12.5 13h5M12.5 16.5h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='11.75' width='3.25' height='6' rx='1.625' stroke-width='1.6'/><path d='M12.5 13h5M12.5 16.5h5'/><path d='M11.5 9h7.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='9' width='18' height='11.5' rx='3.25'/><path d='M11.5 9V5.25a2 2 0 0 1 2-2h3.5a2 2 0 0 1 2 2V9z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='9' width='18' height='11.5' rx='3.25'/><path d='M11.5 9V5.25a2 2 0 0 1 2-2h3.5a2 2 0 0 1 2 2V9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='9' width='18' height='11.5' rx='3.25'/><path d='M11.5 9V5.25a2 2 0 0 1 2-2h3.5a2 2 0 0 1 2 2V9'/><rect x='5.75' y='11.75' width='3.25' height='6' rx='1.625'/><path d='M12.5 13h5M12.5 16.5h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
