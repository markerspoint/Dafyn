<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='4' height='4.5' rx='1.5'/><rect x='15' y='3.5' width='4' height='4.5' rx='1.5'/><rect x='3' y='8' width='8' height='12.5' rx='4'/><rect x='13' y='8' width='8' height='12.5' rx='4'/><path d='M11 10.5h2M11 13.5h2'/><circle cx='7' cy='16' r='2'/><circle cx='17' cy='16' r='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='16' r='2' fill='black' stroke-width='1.5'/><circle cx='17' cy='16' r='2' fill='black' stroke-width='1.5'/><path d='M4 8h6M14 8h6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='4' height='5.5' rx='1.5'/><rect x='15' y='3.5' width='4' height='5.5' rx='1.5'/><rect x='3' y='8' width='8' height='12.5' rx='4'/><rect x='13' y='8' width='8' height='12.5' rx='4'/><rect x='10' y='10' width='4' height='4' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='3.5' width='4' height='5.5' rx='1.5'/><rect x='15' y='3.5' width='4' height='5.5' rx='1.5'/><rect x='3' y='8' width='8' height='12.5' rx='4'/><rect x='13' y='8' width='8' height='12.5' rx='4'/><rect x='10' y='10' width='4' height='4' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.5' width='4' height='4.5' rx='1.5'/><rect x='15' y='3.5' width='4' height='4.5' rx='1.5'/><rect x='3' y='8' width='8' height='12.5' rx='4'/><rect x='13' y='8' width='8' height='12.5' rx='4'/><path d='M11 10.5h2M11 13.5h2'/><circle cx='7' cy='16' r='2'/><circle cx='17' cy='16' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
