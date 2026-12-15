<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.14 7.36h7v12.5a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2z' transform='rotate(45 12.64 11.36)'/><path d='M9.14 7.36l2.25 -5.6c0.4 -0.9 1.1 -0.9 1.25 -0.9s0.85 0 1.25 0.9L16.14 7.36z' transform='rotate(45 12.64 11.36)'/><path d='M9.14 11.11h7M9.14 17.86h7' transform='rotate(45 12.64 11.36)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.14 11.11h7M9.14 17.86h7' transform='rotate(45 12.64 11.36)' stroke-width='1.6'/><path d='M9.14 7.46h7' transform='rotate(45 12.64 11.36)' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.14 7.36h7v12.5a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2z' transform='rotate(45 12.64 11.36)'/><path d='M9.14 7.36l2.25 -5.6c0.4 -0.9 1.1 -0.9 1.25 -0.9s0.85 0 1.25 0.9L16.14 7.36z' transform='rotate(45 12.64 11.36)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.14 7.36h7v12.5a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2z' transform='rotate(45 12.64 11.36)'/><path d='M9.14 7.36l2.25 -5.6c0.4 -0.9 1.1 -0.9 1.25 -0.9s0.85 0 1.25 0.9L16.14 7.36z' transform='rotate(45 12.64 11.36)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.14 7.36h7v12.5a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2z' transform='rotate(45 12.64 11.36)'/><path d='M9.14 7.36l2.25 -5.6c0.4 -0.9 1.1 -0.9 1.25 -0.9s0.85 0 1.25 0.9L16.14 7.36z' transform='rotate(45 12.64 11.36)'/><path d='M9.14 11.11h7M9.14 17.86h7' transform='rotate(45 12.64 11.36)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
