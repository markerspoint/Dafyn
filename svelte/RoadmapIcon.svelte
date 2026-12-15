<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 12.75s-3.75-3.4-3.75-6.25a3.75 3.75 0 0 1 7.5 0c0 2.85-3.75 6.25-3.75 6.25z'/><circle cx='4.75' cy='19.5' r='2'/><path d='M7 19.5h6.25a3 3 0 0 0 0-6H8.5a3 3 0 0 1 0-6H11'/><circle cx='17.75' cy='6.5' r='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.75' cy='6.5' r='1.4' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 12.75s-3.75-3.4-3.75-6.25a3.75 3.75 0 0 1 7.5 0c0 2.85-3.75 6.25-3.75 6.25z'/><circle cx='4.75' cy='19.5' r='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 19.5h6.25a3 3 0 0 0 0-6H8.5a3 3 0 0 1 0-6H11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M17.75 12.75s-3.75-3.4-3.75-6.25a3.75 3.75 0 0 1 7.5 0c0 2.85-3.75 6.25-3.75 6.25z'/><circle cx='4.75' cy='19.5' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 12.75s-3.75-3.4-3.75-6.25a3.75 3.75 0 0 1 7.5 0c0 2.85-3.75 6.25-3.75 6.25z'/><circle cx='4.75' cy='19.5' r='2'/><path d='M7 19.5h6.25a3 3 0 0 0 0-6H8.5a3 3 0 0 1 0-6H11'/><circle cx='17.75' cy='6.5' r='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
