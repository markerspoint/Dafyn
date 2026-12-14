<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M6.4 6.1c1.6.15 2.85 1.4 2.85 3 0 1.1-.9 2-2 2h-.5c-1 0-1.75.75-1.75 1.75 0 1.2-.55 2-1.25 2.45'/><path d='M15.25 4.1c-1.1.9-1.25 2.4-.25 3.4.75.75 2 .9 2.9.3l2.3-1.4M13.75 20.4l.5-2.65c.2-1.1 1.15-1.9 2.25-1.9h1.25c1 0 1.9-.55 2.3-1.45'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.4 6.1c1.6.15 2.85 1.4 2.85 3 0 1.1-.9 2-2 2h-.5c-1 0-1.75.75-1.75 1.75 0 1.2-.55 2-1.25 2.45' stroke-width='1.6'/><path d='M15.25 4.1c-1.1.9-1.25 2.4-.25 3.4.75.75 2 .9 2.9.3l2.3-1.4M13.75 20.4l.5-2.65c.2-1.1 1.15-1.9 2.25-1.9h1.25c1 0 1.9-.55 2.3-1.45' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='12' r='8.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M6.4 6.1c1.6.15 2.85 1.4 2.85 3 0 1.1-.9 2-2 2h-.5c-1 0-1.75.75-1.75 1.75 0 1.2-.55 2-1.25 2.45'/><path d='M15.25 4.1c-1.1.9-1.25 2.4-.25 3.4.75.75 2 .9 2.9.3l2.3-1.4M13.75 20.4l.5-2.65c.2-1.1 1.15-1.9 2.25-1.9h1.25c1 0 1.9-.55 2.3-1.45'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
