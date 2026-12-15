<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.75c0 4.5 4 7.75 9 7.75s9-3.25 9-7.75'/><path d='M3 12.75a9 2.5 0 0 0 18 0'/><path d='M5.5 13.25C5.5 8.75 6.75 6.25 8.65 6.25s3.15 2.5 3.15 7'/><path d='M12.2 13.25c0-4.75 1.25-7.5 3.15-7.5s3.15 2.75 3.15 7.5'/><path d='M8 17l1.75 1.75M12 16.75l2 2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.75a9 2.5 0 0 0 18 0' stroke-width='1.6'/><path d='M8 17l1.75 1.75M12 16.75l2 2' stroke-width='1.6'/><path d='M12 13.25V9' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.75c0 4.5 4 7.75 9 7.75s9-3.25 9-7.75z'/><path d='M5.5 13.25C5.5 8.75 6.75 6.25 8.65 6.25s3.15 2.5 3.15 7z'/><path d='M12.2 13.25c0-4.75 1.25-7.5 3.15-7.5s3.15 2.75 3.15 7.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 12.75c0 4.5 4 7.75 9 7.75s9-3.25 9-7.75z'/><path d='M5.5 13.25C5.5 8.75 6.75 6.25 8.65 6.25s3.15 2.5 3.15 7z'/><path d='M12.2 13.25c0-4.75 1.25-7.5 3.15-7.5s3.15 2.75 3.15 7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.75c0 4.5 4 7.75 9 7.75s9-3.25 9-7.75'/><path d='M3 12.75a9 2.5 0 0 0 18 0'/><path d='M5.5 13.25C5.5 8.75 6.75 6.25 8.65 6.25s3.15 2.5 3.15 7'/><path d='M12.2 13.25c0-4.75 1.25-7.5 3.15-7.5s3.15 2.75 3.15 7.5'/><path d='M8 17l1.75 1.75M12 16.75l2 2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
