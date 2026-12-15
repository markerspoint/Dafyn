<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 11.5C9.25 7.5 7 4.5 4.75 4.5 3.6 4.5 3 5.25 3 6.75 3 9.5 5.25 11.5 10 11.5z'/><path d='M9.75 13.5c-2.5 0-4.75.75-5.25 3a2.5 2.5 0 0 0 4.5 1.75z'/><path d='M14 11.5c.75-4 3-7 5.25-7 1.15 0 1.75.75 1.75 2.25 0 2.75-2.25 4.75-7 4.75z'/><path d='M14.25 13.5c2.5 0 4.75.75 5.25 3a2.5 2.5 0 0 1-4.5 1.75z'/><path d='M12 8.75v10'/><path d='M12 8.75 10.5 5M12 8.75 13.5 5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 11.5C9.25 7.5 7 4.5 4.75 4.5 3.6 4.5 3 5.25 3 6.75 3 9.5 5.25 11.5 10 11.5z'/><path d='M9.75 13.5c-2.5 0-4.75.75-5.25 3a2.5 2.5 0 0 0 4.5 1.75z'/><path d='M14 11.5c.75-4 3-7 5.25-7 1.15 0 1.75.75 1.75 2.25 0 2.75-2.25 4.75-7 4.75z'/><path d='M14.25 13.5c2.5 0 4.75.75 5.25 3a2.5 2.5 0 0 1-4.5 1.75z'/><path d='M12 8.75v10'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.75 10.5 5M12 8.75 13.5 5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10 11.5C9.25 7.5 7 4.5 4.75 4.5 3.6 4.5 3 5.25 3 6.75 3 9.5 5.25 11.5 10 11.5z'/><path d='M9.75 13.5c-2.5 0-4.75.75-5.25 3a2.5 2.5 0 0 0 4.5 1.75z'/><path d='M14 11.5c.75-4 3-7 5.25-7 1.15 0 1.75.75 1.75 2.25 0 2.75-2.25 4.75-7 4.75z'/><path d='M14.25 13.5c2.5 0 4.75.75 5.25 3a2.5 2.5 0 0 1-4.5 1.75z'/><path d='M12 8.75v10'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 11.5C9.25 7.5 7 4.5 4.75 4.5 3.6 4.5 3 5.25 3 6.75 3 9.5 5.25 11.5 10 11.5z'/><path d='M9.75 13.5c-2.5 0-4.75.75-5.25 3a2.5 2.5 0 0 0 4.5 1.75z'/><path d='M14 11.5c.75-4 3-7 5.25-7 1.15 0 1.75.75 1.75 2.25 0 2.75-2.25 4.75-7 4.75z'/><path d='M14.25 13.5c2.5 0 4.75.75 5.25 3a2.5 2.5 0 0 1-4.5 1.75z'/><path d='M12 8.75v10'/><path d='M12 8.75 10.5 5M12 8.75 13.5 5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
