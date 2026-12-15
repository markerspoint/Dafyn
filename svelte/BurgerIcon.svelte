<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.5v-.25A5.75 5.75 0 0 1 9.75 3.5h4.5A5.75 5.75 0 0 1 20 9.25v.25z'/><rect x='3' y='12.5' width='18' height='1.5' rx='.75'/><path d='M4.5 17h15v.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='6.5' r='.8' fill='black' stroke='none'/><circle cx='14' cy='6.5' r='.8' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.5v-.25A5.75 5.75 0 0 1 9.75 3.5h4.5A5.75 5.75 0 0 1 20 9.25v.25z'/><rect x='3' y='12.5' width='18' height='1.5' rx='.75'/><path d='M4.5 17h15v.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 9.5v-.25A5.75 5.75 0 0 1 9.75 3.5h4.5A5.75 5.75 0 0 1 20 9.25v.25z'/><rect x='3' y='12.5' width='18' height='1.5' rx='.75'/><path d='M4.5 17h15v.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.5v-.25A5.75 5.75 0 0 1 9.75 3.5h4.5A5.75 5.75 0 0 1 20 9.25v.25z'/><rect x='3' y='12.5' width='18' height='1.5' rx='.75'/><path d='M4.5 17h15v.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
