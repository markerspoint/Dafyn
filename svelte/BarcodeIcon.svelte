<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.02 6.9v10.2M8.78 6.9v10.2M18.98 6.9v10.2'/><rect x='12.54' y='6.9' width='2.15' height='10.2' rx='0.27' fill='currentColor'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='2.5' y='4' width='19' height='16' rx='4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.25v9.5M9 7.25v9.5M18.5 7.25v9.5' stroke-width='1'/><rect x='12.5' y='7.25' width='2' height='9.5' rx='.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4' width='19' height='16' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='1.8' y='3.41' width='20.4' height='17.18' rx='4.29'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.02 6.9v10.2M8.78 6.9v10.2M18.98 6.9v10.2'/><rect x='12.54' y='6.9' width='2.15' height='10.2' rx='0.27' fill='currentColor'/></g>", "color": "<g fill=\"#ffffff\" stroke=\"none\"><rect x='2.5' y='4' width='19' height='16' rx='4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.25v9.5M9 7.25v9.5M18.5 7.25v9.5' stroke-width='1'/><rect x='12.5' y='7.25' width='2' height='9.5' rx='.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4' width='19' height='16' rx='4'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
