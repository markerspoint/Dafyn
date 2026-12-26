<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='18.25' height='18.25' rx='4.83'/><path d='M9.04 2.88v18.25M14.96 2.88v18.25'/></g>", "solid": "<g stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9 22V2H15V22ZM7.75 2H8V22H7.75C4.57 22 2 19.43 2 16.25V7.75C2 4.57 4.57 2 7.75 2ZM16 2H16.25C19.43 2 22 4.57 22 7.75V16.25C22 19.43 19.43 22 16.25 22H16Z'/></g><g fill=\"currentColor\" stroke=\"none\"><path d='M9 22V2H15V22Z'/><path d='M7.75 2H8V22H7.75C4.57 22 2 19.43 2 16.25V7.75C2 4.57 4.57 2 7.75 2Z'/><path d='M16 2H16.25C19.43 2 22 4.57 22 7.75V16.25C22 19.43 19.43 22 16.25 22H16Z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='18.25' height='18.25' rx='4.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='18.25' height='18.25' rx='4.83'/><path d='M9.04 2.88v18.25M14.96 2.88v18.25'/></g>", "color": "<g fill=\"#ffffff\" stroke=\"none\"><path d='M9 22V2H15V22ZM7.75 2H8V22H7.75C4.57 22 2 19.43 2 16.25V7.75C2 4.57 4.57 2 7.75 2ZM16 2H16.25C19.43 2 22 4.57 22 7.75V16.25C22 19.43 19.43 22 16.25 22H16Z'/></g><g fill=\"#93c5fd\" stroke=\"none\"><path d='M9 22V2H15V22Z'/><path d='M7.75 2H8V22H7.75C4.57 22 2 19.43 2 16.25V7.75C2 4.57 4.57 2 7.75 2Z'/><path d='M16 2H16.25C19.43 2 22 4.57 22 7.75V16.25C22 19.43 19.43 22 16.25 22H16Z'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M9 22V2H15V22Z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"none\"><path fill-opacity='0.35' d='M7.75 2H8V22H7.75C4.57 22 2 19.43 2 16.25V7.75C2 4.57 4.57 2 7.75 2Z'/><path fill-opacity='0.35' d='M16 2H16.25C19.43 2 22 4.57 22 7.75V16.25C22 19.43 19.43 22 16.25 22H16Z'/><path d='M9 22V2H15V22Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
