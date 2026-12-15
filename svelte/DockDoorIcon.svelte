<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.07 18.93V7.92a2.86 2.86 0 0 1 2.86 -2.86h8.16A2.86 2.86 0 0 1 18.93 7.92v11.01'/><path d='M4.25 18.93h15.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.33 8.94h7.34M8.33 12h7.34M8.33 15.06h7.34'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.07 18.93V7.92a2.86 2.86 0 0 1 2.86 -2.86h8.16A2.86 2.86 0 0 1 18.93 7.92v11.01z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.33 8.94h7.34M8.33 12h7.34M8.33 15.06h7.34'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.07 18.93V7.92a2.86 2.86 0 0 1 2.86 -2.86h8.16A2.86 2.86 0 0 1 18.93 7.92v11.01z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 18.93h15.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.07 18.93V7.92a2.86 2.86 0 0 1 2.86 -2.86h8.16A2.86 2.86 0 0 1 18.93 7.92v11.01z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.07 18.93V7.92a2.86 2.86 0 0 1 2.86 -2.86h8.16A2.86 2.86 0 0 1 18.93 7.92v11.01'/><path d='M8.33 8.94h7.34M8.33 12h7.34M8.33 15.06h7.34'/><path d='M4.25 18.93h15.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
