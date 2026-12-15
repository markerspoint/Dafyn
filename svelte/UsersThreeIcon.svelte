<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8' r='3.25'/><path d='M6 20.5v-.5a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v.5'/><circle cx='4.75' cy='9.5' r='2.25'/><circle cx='19.25' cy='9.5' r='2.25'/><path d='M2 18.75a3.5 3.5 0 0 1 3.5-3.5'/><path d='M22 18.75a3.5 3.5 0 0 0-3.5-3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 20.5v-.5a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v.5' stroke-width='3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8' r='3.25'/><path d='M6 20.5v-.5a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v.5z'/><circle cx='4.75' cy='9.5' r='2.25'/><circle cx='19.25' cy='9.5' r='2.25'/><path d='M2 18.75a3.5 3.5 0 0 1 3.5-3.5h.25L4.5 18.75z'/><path d='M22 18.75a3.5 3.5 0 0 0-3.5-3.5h-.25l1.25 3.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 20.5v-.5a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='8' r='3.25'/><path d='M6 20.5v-.5a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v.5z'/><circle cx='4.75' cy='9.5' r='2.25'/><circle cx='19.25' cy='9.5' r='2.25'/><path d='M2 18.75a3.5 3.5 0 0 1 3.5-3.5h.25L4.5 18.75z'/><path d='M22 18.75a3.5 3.5 0 0 0-3.5-3.5h-.25l1.25 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8' r='3.25'/><path d='M6 20.5v-.5a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v.5'/><circle cx='4.75' cy='9.5' r='2.25'/><circle cx='19.25' cy='9.5' r='2.25'/><path d='M2 18.75a3.5 3.5 0 0 1 3.5-3.5'/><path d='M22 18.75a3.5 3.5 0 0 0-3.5-3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
