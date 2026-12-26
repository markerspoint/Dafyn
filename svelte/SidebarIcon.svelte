<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.42' width='18.25' height='17.18' rx='4.83'/><path d='M9.32 3.42v17.18'/></g>", "solid": "<g stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M10 21.25V2.75H16.75C19.65 2.75 22 5.1 22 8V16C22 18.9 19.65 21.25 16.75 21.25ZM7.25 2.75H9V21.25H7.25C4.35 21.25 2 18.9 2 16V8C2 5.1 4.35 2.75 7.25 2.75Z'/></g><g fill=\"currentColor\" stroke=\"none\"><path d='M10 21.25V2.75H16.75C19.65 2.75 22 5.1 22 8V16C22 18.9 19.65 21.25 16.75 21.25Z'/><path d='M7.25 2.75H9V21.25H7.25C4.35 21.25 2 18.9 2 16V8C2 5.1 4.35 2.75 7.25 2.75Z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='3.42' width='18.25' height='17.18' rx='4.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.42' width='18.25' height='17.18' rx='4.83'/><path d='M9.32 3.42v17.18'/></g>", "color": "<g fill=\"#ffffff\" stroke=\"none\"><path d='M10 21.25V2.75H16.75C19.65 2.75 22 5.1 22 8V16C22 18.9 19.65 21.25 16.75 21.25ZM7.25 2.75H9V21.25H7.25C4.35 21.25 2 18.9 2 16V8C2 5.1 4.35 2.75 7.25 2.75Z'/></g><g fill=\"#93c5fd\" stroke=\"none\"><path d='M10 21.25V2.75H16.75C19.65 2.75 22 5.1 22 8V16C22 18.9 19.65 21.25 16.75 21.25Z'/><path d='M7.25 2.75H9V21.25H7.25C4.35 21.25 2 18.9 2 16V8C2 5.1 4.35 2.75 7.25 2.75Z'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M7.25 2.75H9V21.25H7.25C4.35 21.25 2 18.9 2 16V8C2 5.1 4.35 2.75 7.25 2.75Z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"none\"><path fill-opacity='0.35' d='M10 21.25V2.75H16.75C19.65 2.75 22 5.1 22 8V16C22 18.9 19.65 21.25 16.75 21.25Z'/><path d='M7.25 2.75H9V21.25H7.25C4.35 21.25 2 18.9 2 16V8C2 5.1 4.35 2.75 7.25 2.75Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
