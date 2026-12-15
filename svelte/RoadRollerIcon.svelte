<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='16.5' r='4'/><rect x='11.5' y='10.5' width='9' height='5.5' rx='2'/><circle cx='17' cy='18.25' r='2.25'/><circle cx='7' cy='16.5' r='1'/><path d='M13.5 10.5V5.5a1 1 0 0 1 1-1h4.5a1 1 0 0 1 1 1v5'/><path d='M7 16.5l3-6h1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='16.5' r='1'/><path d='M12 16h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='16.5' r='4'/><rect x='11.5' y='10.5' width='9' height='5.5' rx='2'/><circle cx='17' cy='18.25' r='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 10.5V5.5a1 1 0 0 1 1-1h4.5a1 1 0 0 1 1 1v5'/><path d='M7 16.5l3-6h1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7' cy='16.5' r='4'/><rect x='11.5' y='10.5' width='9' height='5.5' rx='2'/><circle cx='17' cy='18.25' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='16.5' r='4'/><rect x='11.5' y='10.5' width='9' height='5.5' rx='2'/><circle cx='17' cy='18.25' r='2.25'/><circle cx='7' cy='16.5' r='1'/><path d='M13.5 10.5V5.5a1 1 0 0 1 1-1h4.5a1 1 0 0 1 1 1v5'/><path d='M7 16.5l3-6h1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
