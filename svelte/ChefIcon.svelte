<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 11V8.75A2.5 2.5 0 0 1 8.4 4.75a4.5 4.5 0 0 1 7.2 0 2.5 2.5 0 0 1 1.15 4V11z'/><path d='M7.25 9h9.5'/><path d='M9.71 12.25a2.5 2.5 0 1 0 4.58 0'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 9h9.5' stroke-width='1.4'/><path d='M7 12.1h10' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 11V8.75A2.5 2.5 0 0 1 8.4 4.75a4.5 4.5 0 0 1 7.2 0 2.5 2.5 0 0 1 1.15 4V11z'/><circle cx='12' cy='13.25' r='2.5'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 11V8.75A2.5 2.5 0 0 1 8.4 4.75a4.5 4.5 0 0 1 7.2 0 2.5 2.5 0 0 1 1.15 4V11z'/><circle cx='12' cy='13.25' r='2.5'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 11V8.75A2.5 2.5 0 0 1 8.4 4.75a4.5 4.5 0 0 1 7.2 0 2.5 2.5 0 0 1 1.15 4V11z'/><path d='M7.25 9h9.5'/><path d='M9.71 12.25a2.5 2.5 0 1 0 4.58 0'/><path d='M5.5 20.5v-.25a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
