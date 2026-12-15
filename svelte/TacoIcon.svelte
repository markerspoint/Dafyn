<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 18.75A9 9 0 0 1 4.05 14.52A1.70 1.70 0 0 1 6.06 11.99A1.70 1.70 0 0 1 8.82 10.33A1.70 1.70 0 0 1 12.00 9.75A1.70 1.70 0 0 1 15.18 10.33A1.70 1.70 0 0 1 17.94 11.99A1.70 1.70 0 0 1 19.95 14.52A9 9 0 0 1 21 18.75a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.75z'/><path d='M5.75 16.25a6.75 6.75 0 0 1 12.5 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 16.25a6.75 6.75 0 0 1 12.5 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 18.75A9 9 0 0 1 4.05 14.52A1.70 1.70 0 0 1 6.06 11.99A1.70 1.70 0 0 1 8.82 10.33A1.70 1.70 0 0 1 12.00 9.75A1.70 1.70 0 0 1 15.18 10.33A1.70 1.70 0 0 1 17.94 11.99A1.70 1.70 0 0 1 19.95 14.52A9 9 0 0 1 21 18.75a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 18.75A9 9 0 0 1 4.05 14.52A1.70 1.70 0 0 1 6.06 11.99A1.70 1.70 0 0 1 8.82 10.33A1.70 1.70 0 0 1 12.00 9.75A1.70 1.70 0 0 1 15.18 10.33A1.70 1.70 0 0 1 17.94 11.99A1.70 1.70 0 0 1 19.95 14.52A9 9 0 0 1 21 18.75a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 18.75A9 9 0 0 1 4.05 14.52A1.70 1.70 0 0 1 6.06 11.99A1.70 1.70 0 0 1 8.82 10.33A1.70 1.70 0 0 1 12.00 9.75A1.70 1.70 0 0 1 15.18 10.33A1.70 1.70 0 0 1 17.94 11.99A1.70 1.70 0 0 1 19.95 14.52A9 9 0 0 1 21 18.75a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.75z'/><path d='M5.75 16.25a6.75 6.75 0 0 1 12.5 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
