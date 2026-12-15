<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M12.75 4.6c2.3-.2 4.55.9 5.95 2.75.6.8.05 1.9-.95 1.9h-1.1c-1 0-1.75.75-1.75 1.75v.6c0 1.1-1.05 1.9-2.1 1.55l-.35-.1c-1-.35-1.5-1.45-1.1-2.4l.25-.6c.35-.85.05-1.8-.7-2.3l-.45-.3c-.95-.6-.65-2.05.45-2.3z'/><path d='M15.25 16.25c.6-.85 1.95-1 2.75-.3.55.5.45 1.35-.2 1.7l-1.4.75c-.9.5-1.75-.45-1.15-2.15z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='12' r='8.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 4.6c2.3-.2 4.55.9 5.95 2.75.6.8.05 1.9-.95 1.9h-1.1c-1 0-1.75.75-1.75 1.75v.6c0 1.1-1.05 1.9-2.1 1.55l-.35-.1c-1-.35-1.5-1.45-1.1-2.4l.25-.6c.35-.85.05-1.8-.7-2.3l-.45-.3c-.95-.6-.65-2.05.45-2.3z' stroke-width='1.5'/><path d='M15.25 16.25c.6-.85 1.95-1 2.75-.3.55.5.45 1.35-.2 1.7l-1.4.75c-.9.5-1.75-.45-1.15-2.15z' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='8.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M12.75 4.6c2.3-.2 4.55.9 5.95 2.75.6.8.05 1.9-.95 1.9h-1.1c-1 0-1.75.75-1.75 1.75v.6c0 1.1-1.05 1.9-2.1 1.55l-.35-.1c-1-.35-1.5-1.45-1.1-2.4l.25-.6c.35-.85.05-1.8-.7-2.3l-.45-.3c-.95-.6-.65-2.05.45-2.3z'/><path d='M15.25 16.25c.6-.85 1.95-1 2.75-.3.55.5.45 1.35-.2 1.7l-1.4.75c-.9.5-1.75-.45-1.15-2.15z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
