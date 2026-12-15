<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 8h7v12.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2z' transform='rotate(45 12 12)'/><path d='M8.5 8l2.25-5.6c.4-.9 1.1-.9 1.25-.9s.85 0 1.25.9L15.5 8z' transform='rotate(45 12 12)'/><path d='M8.5 11.75h7M8.5 18.5h7' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 11.75h7M8.5 18.5h7' transform='rotate(45 12 12)' stroke-width='1.6'/><path d='M8.5 8.1h7' transform='rotate(45 12 12)' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 8h7v12.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2z' transform='rotate(45 12 12)'/><path d='M8.5 8l2.25-5.6c.4-.9 1.1-.9 1.25-.9s.85 0 1.25.9L15.5 8z' transform='rotate(45 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.5 8h7v12.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2z' transform='rotate(45 12 12)'/><path d='M8.5 8l2.25-5.6c.4-.9 1.1-.9 1.25-.9s.85 0 1.25.9L15.5 8z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 8h7v12.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2z' transform='rotate(45 12 12)'/><path d='M8.5 8l2.25-5.6c.4-.9 1.1-.9 1.25-.9s.85 0 1.25.9L15.5 8z' transform='rotate(45 12 12)'/><path d='M8.5 11.75h7M8.5 18.5h7' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
