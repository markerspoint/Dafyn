<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 5H8.75a4 4 0 0 0-4 4v8.25a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4h-.75'/><rect x='9.5' y='2.75' width='5' height='4' rx='2'/><circle cx='12' cy='12.25' r='1.6'/><path d='M9.25 18.5a2.75 2.75 0 0 1 5.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='2.75' width='5' height='4' rx='2' stroke-width='3.5' fill='black'/><circle cx='12' cy='12.25' r='1.6' fill='black' stroke-width='1.5'/><path d='M9.25 18.5a2.75 2.75 0 0 1 5.5 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.75' y='5' width='14.5' height='16.25' rx='4'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='2.75' width='5' height='4' rx='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.75' y='5' width='14.5' height='16.25' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 5H8.75a4 4 0 0 0-4 4v8.25a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4h-.75'/><rect x='9.5' y='2.75' width='5' height='4' rx='2'/><circle cx='12' cy='12.25' r='1.6'/><path d='M9.25 18.5a2.75 2.75 0 0 1 5.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
