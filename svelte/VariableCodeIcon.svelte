<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 4.5h-.5A2 2 0 0 0 4.75 6.5v3.25L3.25 12l1.5 2.25v3.25a2 2 0 0 0 2 2h.5M16.75 4.5h.5a2 2 0 0 1 2 2v3.25L20.75 12l-1.5 2.25v3.25a2 2 0 0 1-2 2h-.5'/><path d='M9.75 9.25l4.5 5.5M14.25 9.25l-4.5 5.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 4.5h-.5A2 2 0 0 0 4.75 6.5v3.25L3.25 12l1.5 2.25v3.25a2 2 0 0 0 2 2h.5M16.75 4.5h.5a2 2 0 0 1 2 2v3.25L20.75 12l-1.5 2.25v3.25a2 2 0 0 1-2 2h-.5' fill='none' stroke-width='3'/><path d='M9.75 9.25l4.5 5.5M14.25 9.25l-4.5 5.5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 4.5h-.5A2 2 0 0 0 4.75 6.5v3.25L3.25 12l1.5 2.25v3.25a2 2 0 0 0 2 2h.5M16.75 4.5h.5a2 2 0 0 1 2 2v3.25L20.75 12l-1.5 2.25v3.25a2 2 0 0 1-2 2h-.5' fill='none' stroke-width='3'/><path d='M9.75 9.25l4.5 5.5M14.25 9.25l-4.5 5.5' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 4.5h-.5A2 2 0 0 0 4.75 6.5v3.25L3.25 12l1.5 2.25v3.25a2 2 0 0 0 2 2h.5M16.75 4.5h.5a2 2 0 0 1 2 2v3.25L20.75 12l-1.5 2.25v3.25a2 2 0 0 1-2 2h-.5'/><path d='M9.75 9.25l4.5 5.5M14.25 9.25l-4.5 5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
