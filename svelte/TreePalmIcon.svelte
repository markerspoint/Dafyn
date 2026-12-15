<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.75C9.5 5.75 5.5 5.75 3 8.75 6 8 9.25 8.25 12 8.75z'/><path d='M12 8.75C14.5 5.75 18.5 5.75 21 8.75 18 8 14.75 8.25 12 8.75z'/><path d='M12 8.75C11.5 5.25 9 3 5.5 3 8.5 4 10.75 6 12 8.75z'/><path d='M12 8.75C12.5 5.25 15 3 18.5 3 15.5 4 13.25 6 12 8.75z'/><path d='M11.25 9.75C11.5 14 11 17.75 9.25 21.25H13C14 17.75 13.75 14 12.75 9.75z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.75C9.5 5.75 5.5 5.75 3 8.75 6 8 9.25 8.25 12 8.75z'/><path d='M12 8.75C14.5 5.75 18.5 5.75 21 8.75 18 8 14.75 8.25 12 8.75z'/><path d='M12 8.75C11.5 5.25 9 3 5.5 3 8.5 4 10.75 6 12 8.75z'/><path d='M12 8.75C12.5 5.25 15 3 18.5 3 15.5 4 13.25 6 12 8.75z'/><path d='M11.25 9.75C11.5 14 11 17.75 9.25 21.25H13C14 17.75 13.75 14 12.75 9.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8.75C9.5 5.75 5.5 5.75 3 8.75 6 8 9.25 8.25 12 8.75z'/><path d='M12 8.75C14.5 5.75 18.5 5.75 21 8.75 18 8 14.75 8.25 12 8.75z'/><path d='M12 8.75C11.5 5.25 9 3 5.5 3 8.5 4 10.75 6 12 8.75z'/><path d='M12 8.75C12.5 5.25 15 3 18.5 3 15.5 4 13.25 6 12 8.75z'/><path d='M11.25 9.75C11.5 14 11 17.75 9.25 21.25H13C14 17.75 13.75 14 12.75 9.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.75C9.5 5.75 5.5 5.75 3 8.75 6 8 9.25 8.25 12 8.75z'/><path d='M12 8.75C14.5 5.75 18.5 5.75 21 8.75 18 8 14.75 8.25 12 8.75z'/><path d='M12 8.75C11.5 5.25 9 3 5.5 3 8.5 4 10.75 6 12 8.75z'/><path d='M12 8.75C12.5 5.25 15 3 18.5 3 15.5 4 13.25 6 12 8.75z'/><path d='M11.25 9.75C11.5 14 11 17.75 9.25 21.25H13C14 17.75 13.75 14 12.75 9.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
