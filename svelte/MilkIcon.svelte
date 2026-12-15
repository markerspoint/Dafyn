<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4.75h6l3 4.5v8.75a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18V9.25z'/><rect x='9' y='2.5' width='6' height='2.25' rx='1'/><path d='M6 9.25h12'/><path d='M12 11.75c1.4 1.6 2.25 2.9 2.25 4.1a2.25 2.25 0 0 1-4.5 0c0-1.2.85-2.5 2.25-4.1z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 9.25h14M8 4.75h8' stroke-width='1.5'/><path d='M12 11.75c1.4 1.6 2.25 2.9 2.25 4.1a2.25 2.25 0 0 1-4.5 0c0-1.2.85-2.5 2.25-4.1z' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4.75h6l3 4.5v8.75a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18V9.25z'/><rect x='9' y='2.5' width='6' height='2.25' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9 4.75h6l3 4.5v8.75a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18V9.25z'/><rect x='9' y='2.5' width='6' height='2.25' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4.75h6l3 4.5v8.75a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18V9.25z'/><rect x='9' y='2.5' width='6' height='2.25' rx='1'/><path d='M6 9.25h12'/><path d='M12 11.75c1.4 1.6 2.25 2.9 2.25 4.1a2.25 2.25 0 0 1-4.5 0c0-1.2.85-2.5 2.25-4.1z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
