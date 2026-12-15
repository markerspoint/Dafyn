<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.73 4.98Q7 5.5 7.73 6.02L11.52 8.73Q12.25 9.25 12.25 8.35L12.25 2.65Q12.25 1.75 11.52 2.27Z'/><path d='M12.5 5.5A7.5 7.5 0 1 1 5.2 9.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.73 4.98Q7 5.5 7.73 6.02L11.52 8.73Q12.25 9.25 12.25 8.35L12.25 2.65Q12.25 1.75 11.52 2.27Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 5.5A7.5 7.5 0 1 1 5.2 9.83'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.73 4.98Q7 5.5 7.73 6.02L11.52 8.73Q12.25 9.25 12.25 8.35L12.25 2.65Q12.25 1.75 11.52 2.27Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.73 4.98Q7 5.5 7.73 6.02L11.52 8.73Q12.25 9.25 12.25 8.35L12.25 2.65Q12.25 1.75 11.52 2.27Z'/><path d='M12.5 5.5A7.5 7.5 0 1 1 5.2 9.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
