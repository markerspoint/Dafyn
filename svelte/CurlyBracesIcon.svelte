<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.99h-0.49A2.43 2.43 0 0 0 6.17 6.41v2.91A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67v2.91a2.43 2.43 0 0 0 2.43 2.43H9.09M14.91 3.99h0.49A2.43 2.43 0 0 1 17.83 6.41v2.91A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67v2.91a2.43 2.43 0 0 1 -2.43 2.43H14.91'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.99h-0.49A2.43 2.43 0 0 0 6.17 6.41v2.91A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67v2.91a2.43 2.43 0 0 0 2.43 2.43H9.09M14.91 3.99h0.49A2.43 2.43 0 0 1 17.83 6.41v2.91A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67v2.91a2.43 2.43 0 0 1 -2.43 2.43H14.91' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.09 3.99h-0.49A2.43 2.43 0 0 0 6.17 6.41v2.91A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67v2.91a2.43 2.43 0 0 0 2.43 2.43H9.09M14.91 3.99h0.49A2.43 2.43 0 0 1 17.83 6.41v2.91A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67v2.91a2.43 2.43 0 0 1 -2.43 2.43H14.91' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.99h-0.49A2.43 2.43 0 0 0 6.17 6.41v2.91A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67v2.91a2.43 2.43 0 0 0 2.43 2.43H9.09M14.91 3.99h0.49A2.43 2.43 0 0 1 17.83 6.41v2.91A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67v2.91a2.43 2.43 0 0 1 -2.43 2.43H14.91'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.99h-0.49A2.43 2.43 0 0 0 6.17 6.41v2.91A2.67 2.67 0 0 1 3.5 12 2.67 2.67 0 0 1 6.17 14.67v2.91a2.43 2.43 0 0 0 2.43 2.43H9.09M14.91 3.99h0.49A2.43 2.43 0 0 1 17.83 6.41v2.91A2.67 2.67 0 0 0 20.5 12 2.67 2.67 0 0 0 17.83 14.67v2.91a2.43 2.43 0 0 1 -2.43 2.43H14.91' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
