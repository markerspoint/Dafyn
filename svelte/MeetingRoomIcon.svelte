<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='5.75' r='2.25'/><circle cx='16.5' cy='5.75' r='2.25'/><path d='M3.75 14a3.75 3.75 0 0 1 7.5 0M12.75 14a3.75 3.75 0 0 1 7.5 0'/><rect x='2.5' y='14' width='19' height='3' rx='1.5'/><path d='M6 17v3.75M18 17v3.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14h17' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='5.75' r='2.25'/><circle cx='16.5' cy='5.75' r='2.25'/><path d='M3.75 14a3.75 3.75 0 0 1 7.5 0z'/><path d='M12.75 14a3.75 3.75 0 0 1 7.5 0z'/><rect x='2.5' y='14' width='19' height='3' rx='1.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 17v3.75M18 17v3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.5' cy='5.75' r='2.25'/><circle cx='16.5' cy='5.75' r='2.25'/><path d='M3.75 14a3.75 3.75 0 0 1 7.5 0z'/><path d='M12.75 14a3.75 3.75 0 0 1 7.5 0z'/><rect x='2.5' y='14' width='19' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='5.75' r='2.25'/><circle cx='16.5' cy='5.75' r='2.25'/><path d='M3.75 14a3.75 3.75 0 0 1 7.5 0M12.75 14a3.75 3.75 0 0 1 7.5 0'/><rect x='2.5' y='14' width='19' height='3' rx='1.5'/><path d='M6 17v3.75M18 17v3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
