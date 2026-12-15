<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.97' cy='6.3' r='2.01'/><circle cx='16.03' cy='6.3' r='2.01'/><path d='M4.62 13.68a3.36 3.36 0 0 1 6.71 0M12.67 13.68a3.36 3.36 0 0 1 6.71 0'/><rect x='3.5' y='13.68' width='17' height='2.68' rx='1.34'/><path d='M6.63 16.36v3.36M17.37 16.36v3.36'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 13.68h15.21' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.97' cy='6.3' r='2.01'/><circle cx='16.03' cy='6.3' r='2.01'/><path d='M4.62 13.68a3.36 3.36 0 0 1 6.71 0z'/><path d='M12.67 13.68a3.36 3.36 0 0 1 6.71 0z'/><rect x='3.5' y='13.68' width='17' height='2.68' rx='1.34'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 16.36v3.36M17.37 16.36v3.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.97' cy='6.3' r='2.01'/><circle cx='16.03' cy='6.3' r='2.01'/><path d='M4.62 13.68a3.36 3.36 0 0 1 6.71 0z'/><path d='M12.67 13.68a3.36 3.36 0 0 1 6.71 0z'/><rect x='3.5' y='13.68' width='17' height='2.68' rx='1.34'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.97' cy='6.3' r='2.01'/><circle cx='16.03' cy='6.3' r='2.01'/><path d='M4.62 13.68a3.36 3.36 0 0 1 6.71 0M12.67 13.68a3.36 3.36 0 0 1 6.71 0'/><rect x='3.5' y='13.68' width='17' height='2.68' rx='1.34'/><path d='M6.63 16.36v3.36M17.37 16.36v3.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
