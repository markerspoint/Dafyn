<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M6.1 6.6c1.45-1.35 3.4-2.1 5.4-2.1.75 0 1 .9.45 1.4l-1.2 1.1c-.6.55-.55 1.5.15 1.95l.35.2c.8.5.7 1.7-.15 2.05l-1.6.7c-.6.25-.95.85-.95 1.5v1c0 .85-1 1.3-1.65.75C5.1 13.6 4.6 9.15 6.1 6.6z'/><path d='M14.4 12.4c1.6-.5 3.45.3 4.05 1.9.4 1.1-.1 2.25-1 2.95l-2.35 1.85c-.7.55-1.7.05-1.7-.85v-1.55c0-.5-.2-1-.6-1.35-.9-.8-.65-2.5.6-2.95z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='12' r='8.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.1 6.6c1.45-1.35 3.4-2.1 5.4-2.1.75 0 1 .9.45 1.4l-1.2 1.1c-.6.55-.55 1.5.15 1.95l.35.2c.8.5.7 1.7-.15 2.05l-1.6.7c-.6.25-.95.85-.95 1.5v1c0 .85-1 1.3-1.65.75C5.1 13.6 4.6 9.15 6.1 6.6z' fill='black' stroke-width='1.5'/><path d='M14.4 12.4c1.6-.5 3.45.3 4.05 1.9.4 1.1-.1 2.25-1 2.95l-2.35 1.85c-.7.55-1.7.05-1.7-.85v-1.55c0-.5-.2-1-.6-1.35-.9-.8-.65-2.5.6-2.95z' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='8.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M6.1 6.6c1.45-1.35 3.4-2.1 5.4-2.1.75 0 1 .9.45 1.4l-1.2 1.1c-.6.55-.55 1.5.15 1.95l.35.2c.8.5.7 1.7-.15 2.05l-1.6.7c-.6.25-.95.85-.95 1.5v1c0 .85-1 1.3-1.65.75C5.1 13.6 4.6 9.15 6.1 6.6z'/><path d='M14.4 12.4c1.6-.5 3.45.3 4.05 1.9.4 1.1-.1 2.25-1 2.95l-2.35 1.85c-.7.55-1.7.05-1.7-.85v-1.55c0-.5-.2-1-.6-1.35-.9-.8-.65-2.5.6-2.95z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
