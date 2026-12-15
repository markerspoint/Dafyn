<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.11h7.29M4.71 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11M13.21 4.11h7.29M14.43 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11'/><path d='M4.71 11.88h4.86M14.43 9.21h4.86'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.71 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11z'/><path d='M14.43 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 11.88h1.94M15.89 9.21h1.94' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.71 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11z'/><path d='M14.43 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.11h7.29M13.21 4.11h7.29'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.71 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11z'/><path d='M14.43 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.11h7.29M4.71 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11M13.21 4.11h7.29M14.43 4.11v13.36a2.43 2.43 0 0 0 4.86 0V4.11'/><path d='M4.71 11.88h4.86M14.43 9.21h4.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
