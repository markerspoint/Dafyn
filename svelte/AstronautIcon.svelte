<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.5' r='5.75'/><path d='M4.5 20.5v-.75A3.75 3.75 0 0 1 8.25 16h7.5a3.75 3.75 0 0 1 3.75 3.75v.75z'/><rect x='8.25' y='6.25' width='7.5' height='4.75' rx='2.375'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.25' y='6.25' width='7.5' height='4.75' rx='2.375' fill='black'/><path d='M3.5 15.25h17' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.5' r='5.75'/><path d='M4.5 20.5v-.75A3.75 3.75 0 0 1 8.25 16h7.5a3.75 3.75 0 0 1 3.75 3.75v.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='8.5' r='5.75'/><path d='M4.5 20.5v-.75A3.75 3.75 0 0 1 8.25 16h7.5a3.75 3.75 0 0 1 3.75 3.75v.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.5' r='5.75'/><path d='M4.5 20.5v-.75A3.75 3.75 0 0 1 8.25 16h7.5a3.75 3.75 0 0 1 3.75 3.75v.75z'/><rect x='8.25' y='6.25' width='7.5' height='4.75' rx='2.375'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
