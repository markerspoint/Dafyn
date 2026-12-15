<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='3.5' width='16' height='17' rx='3.5'/><path d='M4 8.5h16'/><rect x='7.5' y='11.5' width='9' height='5.5' rx='1.5'/><circle cx='8.25' cy='6' r='0.9' fill='currentColor' stroke='none'/><circle cx='12' cy='6' r='0.9' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 8.5h16'/><rect x='7.5' y='11.5' width='9' height='5.5' rx='1.5' fill='black'/><circle cx='8.25' cy='6' r='1.1' fill='black' stroke='none'/><circle cx='12' cy='6' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='3.5' width='16' height='17' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='3.5' width='16' height='17' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='3.5' width='16' height='17' rx='3.5'/><path d='M4 8.5h16'/><rect x='7.5' y='11.5' width='9' height='5.5' rx='1.5'/><circle cx='8.25' cy='6' r='0.9' fill='currentColor' stroke='none'/><circle cx='12' cy='6' r='0.9' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
