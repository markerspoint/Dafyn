<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h1.5c.3 2 1.6 3.5 3.5 3.5s3.2-1.5 3.5-3.5H17v6c0 1.2.6 2.3 1.5 3v7c-2.6 0-4.6.5-5.5 1.5h-2c-.9-1-2.9-1.5-5.5-1.5v-7c.9-.7 1.5-1.8 1.5-3z'/><path d='M5.5 13.5c4.25 1 8.75 1 13 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 13.5c4.25 1 8.75 1 13 0' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h1.5c.3 2 1.6 3.5 3.5 3.5s3.2-1.5 3.5-3.5H17v6c0 1.2.6 2.3 1.5 3v7c-2.6 0-4.6.5-5.5 1.5h-2c-.9-1-2.9-1.5-5.5-1.5v-7c.9-.7 1.5-1.8 1.5-3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 3.5h1.5c.3 2 1.6 3.5 3.5 3.5s3.2-1.5 3.5-3.5H17v6c0 1.2.6 2.3 1.5 3v7c-2.6 0-4.6.5-5.5 1.5h-2c-.9-1-2.9-1.5-5.5-1.5v-7c.9-.7 1.5-1.8 1.5-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3.5h1.5c.3 2 1.6 3.5 3.5 3.5s3.2-1.5 3.5-3.5H17v6c0 1.2.6 2.3 1.5 3v7c-2.6 0-4.6.5-5.5 1.5h-2c-.9-1-2.9-1.5-5.5-1.5v-7c.9-.7 1.5-1.8 1.5-3z'/><path d='M5.5 13.5c4.25 1 8.75 1 13 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
