<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 9.32V6.63a2.68 2.68 0 1 0 -2.68 2.68h10.73A2.68 2.68 0 1 0 14.68 6.63v10.73a2.68 2.68 0 1 0 2.68 -2.68H6.63a2.68 2.68 0 1 0 2.68 2.68z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5V7a2.5 2.5 0 1 0-2.5 2.5h10A2.5 2.5 0 1 0 14.5 7v10a2.5 2.5 0 1 0 2.5-2.5H7a2.5 2.5 0 1 0 2.5 2.5z' fill='none' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.32 9.32V6.63a2.68 2.68 0 1 0 -2.68 2.68h10.73A2.68 2.68 0 1 0 14.68 6.63v10.73a2.68 2.68 0 1 0 2.68 -2.68H6.63a2.68 2.68 0 1 0 2.68 2.68z' fill='none' stroke-width='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.32 9.32V6.63a2.68 2.68 0 1 0 -2.68 2.68h10.73A2.68 2.68 0 1 0 14.68 6.63v10.73a2.68 2.68 0 1 0 2.68 -2.68H6.63a2.68 2.68 0 1 0 2.68 2.68z'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5V7a2.5 2.5 0 1 0-2.5 2.5h10A2.5 2.5 0 1 0 14.5 7v10a2.5 2.5 0 1 0 2.5-2.5H7a2.5 2.5 0 1 0 2.5 2.5z' fill='none' stroke-width='2.75'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5V7a2.5 2.5 0 1 0-2.5 2.5h10A2.5 2.5 0 1 0 14.5 7v10a2.5 2.5 0 1 0 2.5-2.5H7a2.5 2.5 0 1 0 2.5 2.5z' fill='none' stroke-width='2.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
