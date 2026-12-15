<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.6' y='5.48' width='14.9' height='8.38' rx='2.1'/><circle cx='9.79' cy='16.19' r='2.33'/><circle cx='16.31' cy='16.19' r='2.33'/><path d='M9.79 8.27v2.79M13.05 8.27v2.79M16.31 8.27v2.79'/><path d='M5.6 11.76H3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.79 8.27v2.79M13.05 8.27v2.79M16.31 8.27v2.79'/><path d='M5.6 13.86h14.9' stroke-width='1.4'/><circle cx='9.79' cy='16.19' r='0.84' fill='black' stroke='none'/><circle cx='16.31' cy='16.19' r='0.84' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.6' y='5.48' width='14.9' height='8.38' rx='2.1'/><circle cx='9.79' cy='16.19' r='2.33'/><circle cx='16.31' cy='16.19' r='2.33'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.6 11.76H3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.6' y='5.48' width='14.9' height='8.38' rx='2.1'/><circle cx='9.79' cy='16.19' r='2.33'/><circle cx='16.31' cy='16.19' r='2.33'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.6' y='5.48' width='14.9' height='8.38' rx='2.1'/><circle cx='9.79' cy='16.19' r='2.33'/><circle cx='16.31' cy='16.19' r='2.33'/><path d='M9.79 8.27v2.79M13.05 8.27v2.79M16.31 8.27v2.79'/><path d='M5.6 11.76H3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
