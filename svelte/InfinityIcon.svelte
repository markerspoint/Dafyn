<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.6-2.2-3.2-3.75-5.25-3.75a3.75 3.75 0 0 0 0 7.5c2.05 0 3.65-1.55 5.25-3.75s3.2-3.75 5.25-3.75a3.75 3.75 0 0 1 0 7.5c-2.05 0-3.65-1.55-5.25-3.75z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.6-2.2-3.2-3.75-5.25-3.75a3.75 3.75 0 0 0 0 7.5c2.05 0 3.65-1.55 5.25-3.75s3.2-3.75 5.25-3.75a3.75 3.75 0 0 1 0 7.5c-2.05 0-3.65-1.55-5.25-3.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 12c-1.6-2.2-3.2-3.75-5.25-3.75a3.75 3.75 0 0 0 0 7.5c2.05 0 3.65-1.55 5.25-3.75s3.2-3.75 5.25-3.75a3.75 3.75 0 0 1 0 7.5c-2.05 0-3.65-1.55-5.25-3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12c-1.6-2.2-3.2-3.75-5.25-3.75a3.75 3.75 0 0 0 0 7.5c2.05 0 3.65-1.55 5.25-3.75s3.2-3.75 5.25-3.75a3.75 3.75 0 0 1 0 7.5c-2.05 0-3.65-1.55-5.25-3.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
