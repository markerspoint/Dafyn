<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='15.75' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='11' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='6.25' width='11.5' height='4.75' rx='2.375'/><path d='M18.75 3.5v16.25M16 17l2.75 2.75L21.5 17'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11h11.5M3 15.75h11.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='15.75' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='11' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='6.25' width='11.5' height='4.75' rx='2.375'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.75 3.5v16.25M16 17l2.75 2.75L21.5 17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='15.75' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='11' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='6.25' width='11.5' height='4.75' rx='2.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='15.75' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='11' width='11.5' height='4.75' rx='2.375'/><rect x='3' y='6.25' width='11.5' height='4.75' rx='2.375'/><path d='M18.75 3.5v16.25M16 17l2.75 2.75L21.5 17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
