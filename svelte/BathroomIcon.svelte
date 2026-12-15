<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.25h15.5v2.15a4.74 4.74 0 0 1 -4.74 4.74h-6.03A4.74 4.74 0 0 1 4.25 13.4z'/><path d='M7.26 11.25V6.73a2.15 2.15 0 0 1 4.09 -0.95M8.12 17.92l-0.86 1.51M15.88 17.92l0.86 1.51'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 11.25h15.5v2.15a4.74 4.74 0 0 1 -4.74 4.74h-6.03A4.74 4.74 0 0 1 4.25 13.4z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.83 13.83h2.58' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.25h15.5v2.15a4.74 4.74 0 0 1 -4.74 4.74h-6.03A4.74 4.74 0 0 1 4.25 13.4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.26 11.25V6.73a2.15 2.15 0 0 1 4.09 -0.95M8.12 17.92l-0.86 1.51M15.88 17.92l0.86 1.51'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 11.25h15.5v2.15a4.74 4.74 0 0 1 -4.74 4.74h-6.03A4.74 4.74 0 0 1 4.25 13.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.25h15.5v2.15a4.74 4.74 0 0 1 -4.74 4.74h-6.03A4.74 4.74 0 0 1 4.25 13.4z'/><path d='M7.26 11.25V6.73a2.15 2.15 0 0 1 4.09 -0.95M8.12 17.92l-0.86 1.51M15.88 17.92l0.86 1.51'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
