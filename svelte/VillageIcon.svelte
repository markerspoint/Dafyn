<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 13.6l-2.6-2.15a1.3 1.3 0 0 0-1.65 0l-3.25 2.7c-.3.25-.5.65-.5 1.05v5.3h8'/><path d='M11 20.5v-8.6c0-.5.2-.95.6-1.25l3.6-3a1.4 1.4 0 0 1 1.8 0l3.4 2.85c.4.3.6.8.6 1.3v8.7z'/><path d='M14.5 20.5v-3a1.5 1.5 0 0 1 3 0v3M6.75 20.5v-2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 20.5v-3a1.5 1.5 0 0 1 3 0v3z' fill='black'/><path d='M6.75 20.5v-2.25'/><path d='M11 12v8.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 13.6l-2.6-2.15a1.3 1.3 0 0 0-1.65 0l-3.25 2.7c-.3.25-.5.65-.5 1.05v5.3h8z'/><path d='M11 20.5v-8.6c0-.5.2-.95.6-1.25l3.6-3a1.4 1.4 0 0 1 1.8 0l3.4 2.85c.4.3.6.8.6 1.3v8.7z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11 13.6l-2.6-2.15a1.3 1.3 0 0 0-1.65 0l-3.25 2.7c-.3.25-.5.65-.5 1.05v5.3h8z'/><path d='M11 20.5v-8.6c0-.5.2-.95.6-1.25l3.6-3a1.4 1.4 0 0 1 1.8 0l3.4 2.85c.4.3.6.8.6 1.3v8.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 13.6l-2.6-2.15a1.3 1.3 0 0 0-1.65 0l-3.25 2.7c-.3.25-.5.65-.5 1.05v5.3h8'/><path d='M11 20.5v-8.6c0-.5.2-.95.6-1.25l3.6-3a1.4 1.4 0 0 1 1.8 0l3.4 2.85c.4.3.6.8.6 1.3v8.7z'/><path d='M14.5 20.5v-3a1.5 1.5 0 0 1 3 0v3M6.75 20.5v-2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
