<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.39' width='17' height='6.71' rx='2.68'/><path d='M7.08 11.11v6.71a1.79 1.79 0 0 0 1.79 1.79h6.26a1.79 1.79 0 0 0 1.79 -1.79V11.11'/><path d='M7.08 7.75h9.84'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='15.36' r='1.57'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='4.39' width='17' height='6.71' rx='2.68'/><rect x='7.08' y='8.42' width='9.84' height='11.18' rx='1.79'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.74 12.22h12.53' stroke-width='1.5'/><path d='M7.08 7.75h9.84'/><circle cx='12' cy='15.36' r='1.57'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.39' width='17' height='6.71' rx='2.68'/><rect x='7.08' y='8.42' width='9.84' height='11.18' rx='1.79'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.39' width='17' height='6.71' rx='2.68'/><rect x='7.08' y='8.42' width='9.84' height='11.18' rx='1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.39' width='17' height='6.71' rx='2.68'/><path d='M7.08 11.11v6.71a1.79 1.79 0 0 0 1.79 1.79h6.26a1.79 1.79 0 0 0 1.79 -1.79V11.11'/><path d='M7.08 7.75h9.84'/><circle cx='12' cy='15.36' r='1.57'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
