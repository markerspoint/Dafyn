<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='9.55' width='15.5' height='9.38' rx='2.45'/><path d='M6.7 9.55V6.7a1.63 1.63 0 0 1 1.63 -1.63h7.34a1.63 1.63 0 0 1 1.63 1.63V9.55'/><circle cx='12' cy='7.31' r='1.02'/><path d='M4.45 11.39l6.61 3.43a2.04 2.04 0 0 0 1.88 0l6.61 -3.43'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='9.55' width='15.5' height='9.38' rx='2.45'/><rect x='6.7' y='5.07' width='10.61' height='5.71' rx='1.63'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.88 8.94h12.24' stroke-width='1.5'/><circle cx='12' cy='7.31' r='1.02'/><path d='M4.45 11.39l6.61 3.43a2.04 2.04 0 0 0 1.88 0l6.61 -3.43'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='9.55' width='15.5' height='9.38' rx='2.45'/><rect x='6.7' y='5.07' width='10.61' height='5.71' rx='1.63'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='9.55' width='15.5' height='9.38' rx='2.45'/><rect x='6.7' y='5.07' width='10.61' height='5.71' rx='1.63'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='9.55' width='15.5' height='9.38' rx='2.45'/><path d='M6.7 9.55V6.7a1.63 1.63 0 0 1 1.63 -1.63h7.34a1.63 1.63 0 0 1 1.63 1.63V9.55'/><circle cx='12' cy='7.31' r='1.02'/><path d='M4.45 11.39l6.61 3.43a2.04 2.04 0 0 0 1.88 0l6.61 -3.43'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
