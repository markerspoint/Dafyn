<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 7.2c1.8-2.6 5.4-3.9 8.6-3.2 3.6.8 6.6 3.7 6.7 7.4.1 3.4-2 5.1-3.5 6.9-1.6 1.9-3.3 3.4-6.1 3.1-3.2-.3-5.9-2.6-6.6-5.6-.5-2.4-.4-6.2.9-8.6z'/><path d='M9 8.6c1.7-1.9 4.9-2.6 7-1.1 1.9 1.3 2.3 4.1 1.2 6.1-1 1.8-2.4 3.4-4.6 3.9-2.2.5-4.6-.4-5.4-2.5-.7-2-.1-4.6 1.8-6.4z'/><circle cx='13.25' cy='11.5' r='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 8.6c1.7-1.9 4.9-2.6 7-1.1 1.9 1.3 2.3 4.1 1.2 6.1-1 1.8-2.4 3.4-4.6 3.9-2.2.5-4.6-.4-5.4-2.5-.7-2-.1-4.6 1.8-6.4z' stroke-width='1.6'/><circle cx='13.25' cy='11.5' r='1.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 7.2c1.8-2.6 5.4-3.9 8.6-3.2 3.6.8 6.6 3.7 6.7 7.4.1 3.4-2 5.1-3.5 6.9-1.6 1.9-3.3 3.4-6.1 3.1-3.2-.3-5.9-2.6-6.6-5.6-.5-2.4-.4-6.2.9-8.6z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.2 7.2c1.8-2.6 5.4-3.9 8.6-3.2 3.6.8 6.6 3.7 6.7 7.4.1 3.4-2 5.1-3.5 6.9-1.6 1.9-3.3 3.4-6.1 3.1-3.2-.3-5.9-2.6-6.6-5.6-.5-2.4-.4-6.2.9-8.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.2 7.2c1.8-2.6 5.4-3.9 8.6-3.2 3.6.8 6.6 3.7 6.7 7.4.1 3.4-2 5.1-3.5 6.9-1.6 1.9-3.3 3.4-6.1 3.1-3.2-.3-5.9-2.6-6.6-5.6-.5-2.4-.4-6.2.9-8.6z'/><path d='M9 8.6c1.7-1.9 4.9-2.6 7-1.1 1.9 1.3 2.3 4.1 1.2 6.1-1 1.8-2.4 3.4-4.6 3.9-2.2.5-4.6-.4-5.4-2.5-.7-2-.1-4.6 1.8-6.4z'/><circle cx='13.25' cy='11.5' r='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
