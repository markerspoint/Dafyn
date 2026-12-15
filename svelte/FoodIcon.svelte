<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.65 15.45a7.35 7.35 0 0 1 14.7 0z'/><rect x='3.5' y='15.45' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.49' r='1.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.86 13.15a4.36 4.36 0 0 1 2.3 -2.76'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.65 15.45a7.35 7.35 0 0 1 14.7 0z'/><rect x='3.5' y='15.45' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.49' r='1.15'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 13.15a4.36 4.36 0 0 1 2.3 -2.76'/><path d='M3.73 15.45h16.54' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.65 15.45a7.35 7.35 0 0 1 14.7 0z'/><rect x='3.5' y='15.45' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.49' r='1.15'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.65 15.45a7.35 7.35 0 0 1 14.7 0z'/><rect x='3.5' y='15.45' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.49' r='1.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.65 15.45a7.35 7.35 0 0 1 14.7 0z'/><rect x='3.5' y='15.45' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.49' r='1.15'/><path d='M7.86 13.15a4.36 4.36 0 0 1 2.3 -2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
