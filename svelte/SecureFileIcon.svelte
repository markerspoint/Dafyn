<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.84 3.5H8.32a3.22 3.22 0 0 0 -3.22 3.22v10.57a3.22 3.22 0 0 0 3.22 3.22h7.35a3.22 3.22 0 0 0 3.22 -3.22V8.55z'/><path d='M13.84 3.5V6.95a1.61 1.61 0 0 0 1.61 1.61h3.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 10.39l2.99 1.06v1.93c0 1.84 -1.24 3.12 -2.99 3.68-1.75 -0.55 -2.99 -1.84 -2.99 -3.68v-1.93z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M13.84 3.5H8.32a3.22 3.22 0 0 0 -3.22 3.22v10.57a3.22 3.22 0 0 0 3.22 3.22h7.35a3.22 3.22 0 0 0 3.22 -3.22V8.55z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.84 3.5V6.95a1.61 1.61 0 0 0 1.61 1.61h3.45' stroke-width='1.5'/><path d='M12 10.39l2.99 1.06v1.93c0 1.84 -1.24 3.12 -2.99 3.68-1.75 -0.55 -2.99 -1.84 -2.99 -3.68v-1.93z'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.84 3.5H8.32a3.22 3.22 0 0 0 -3.22 3.22v10.57a3.22 3.22 0 0 0 3.22 3.22h7.35a3.22 3.22 0 0 0 3.22 -3.22V8.55z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.84 3.5H8.32a3.22 3.22 0 0 0 -3.22 3.22v10.57a3.22 3.22 0 0 0 3.22 3.22h7.35a3.22 3.22 0 0 0 3.22 -3.22V8.55z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.84 3.5H8.32a3.22 3.22 0 0 0 -3.22 3.22v10.57a3.22 3.22 0 0 0 3.22 3.22h7.35a3.22 3.22 0 0 0 3.22 -3.22V8.55z'/><path d='M13.84 3.5V6.95a1.61 1.61 0 0 0 1.61 1.61h3.45'/><path d='M12 10.39l2.99 1.06v1.93c0 1.84 -1.24 3.12 -2.99 3.68-1.75 -0.55 -2.99 -1.84 -2.99 -3.68v-1.93z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
