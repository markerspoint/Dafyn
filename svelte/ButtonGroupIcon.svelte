<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='7.07' width='18.25' height='9.87' rx='3.95'/><path d='M8.79 7.07v9.87M15.21 7.07v9.87'/></g>", "solid": "<g stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9 17V7H15V17ZM6.75 7H8V17H6.75C4.13 17 2 14.87 2 12.25V11.75C2 9.13 4.13 7 6.75 7ZM16 7H17.25C19.87 7 22 9.13 22 11.75V12.25C22 14.87 19.87 17 17.25 17H16Z'/></g><g fill=\"currentColor\" stroke=\"none\"><path d='M9 17V7H15V17Z'/><path d='M6.75 7H8V17H6.75C4.13 17 2 14.87 2 12.25V11.75C2 9.13 4.13 7 6.75 7Z'/><path d='M16 7H17.25C19.87 7 22 9.13 22 11.75V12.25C22 14.87 19.87 17 17.25 17H16Z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='7.07' width='18.25' height='9.87' rx='3.95'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='7.07' width='18.25' height='9.87' rx='3.95'/><path d='M8.79 7.07v9.87M15.21 7.07v9.87'/></g>", "color": "<g fill=\"#ffffff\" stroke=\"none\"><path d='M9 17V7H15V17ZM6.75 7H8V17H6.75C4.13 17 2 14.87 2 12.25V11.75C2 9.13 4.13 7 6.75 7ZM16 7H17.25C19.87 7 22 9.13 22 11.75V12.25C22 14.87 19.87 17 17.25 17H16Z'/></g><g fill=\"#93c5fd\" stroke=\"none\"><path d='M9 17V7H15V17Z'/><path d='M6.75 7H8V17H6.75C4.13 17 2 14.87 2 12.25V11.75C2 9.13 4.13 7 6.75 7Z'/><path d='M16 7H17.25C19.87 7 22 9.13 22 11.75V12.25C22 14.87 19.87 17 17.25 17H16Z'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M6.75 7H8V17H6.75C4.13 17 2 14.87 2 12.25V11.75C2 9.13 4.13 7 6.75 7Z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"none\"><path fill-opacity='0.35' d='M9 17V7H15V17Z'/><path fill-opacity='0.35' d='M16 7H17.25C19.87 7 22 9.13 22 11.75V12.25C22 14.87 19.87 17 17.25 17H16Z'/><path d='M6.75 7H8V17H6.75C4.13 17 2 14.87 2 12.25V11.75C2 9.13 4.13 7 6.75 7Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
