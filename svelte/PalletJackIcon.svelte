<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.88' y='11.55' width='4.05' height='4.95' rx='1.35'/><path d='M10.93 14.7h8.33a1.24 1.24 0 0 1 0 2.48H10.93'/><path d='M8.23 11.55 5.08 4.79M3.5 5.47l3.15 -1.35'/><circle cx='8.9' cy='18.75' r='1.13'/><circle cx='18.36' cy='18.75' r='1.13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.93 14.7v2.25' stroke-width='1.5'/><circle cx='8.9' cy='18.75' r='1.13' stroke-width='4' fill='black'/><circle cx='18.36' cy='18.75' r='1.13' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.88' y='11.55' width='4.05' height='4.95' rx='1.35'/><rect x='6.88' y='14.7' width='13.51' height='2.48' rx='1.24'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.9' cy='18.75' r='1.13'/><circle cx='18.36' cy='18.75' r='1.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.23 11.55 5.08 4.79M3.5 5.47l3.15 -1.35'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.88' y='11.55' width='4.05' height='4.95' rx='1.35'/><rect x='6.88' y='14.7' width='13.51' height='2.48' rx='1.24'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.88' y='11.55' width='4.05' height='4.95' rx='1.35'/><path d='M10.93 14.7h8.33a1.24 1.24 0 0 1 0 2.48H10.93'/><path d='M8.23 11.55 5.08 4.79M3.5 5.47l3.15 -1.35'/><circle cx='8.9' cy='18.75' r='1.13'/><circle cx='18.36' cy='18.75' r='1.13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
