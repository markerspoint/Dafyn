<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14h11l-1.3 5.3a2.25 2.25 0 0 1-2.18 1.7H9.98a2.25 2.25 0 0 1-2.18-1.7z'/><path d='M12 10.5C7.75 10.5 5 8 5 3.75c4.25 0 7 2.5 7 6.75z'/><path d='M12 9c0-3.75 2.5-6.25 6.75-6.25 0 3.75-2.5 6.25-6.75 6.25z'/><path d='M12 14V9'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14h11l-1.3 5.3a2.25 2.25 0 0 1-2.18 1.7H9.98a2.25 2.25 0 0 1-2.18-1.7z'/><path d='M12 10.5C7.75 10.5 5 8 5 3.75c4.25 0 7 2.5 7 6.75z'/><path d='M12 9c0-3.75 2.5-6.25 6.75-6.25 0 3.75-2.5 6.25-6.75 6.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14v-3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 14h11l-1.3 5.3a2.25 2.25 0 0 1-2.18 1.7H9.98a2.25 2.25 0 0 1-2.18-1.7z'/><path d='M12 10.5C7.75 10.5 5 8 5 3.75c4.25 0 7 2.5 7 6.75z'/><path d='M12 9c0-3.75 2.5-6.25 6.75-6.25 0 3.75-2.5 6.25-6.75 6.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14h11l-1.3 5.3a2.25 2.25 0 0 1-2.18 1.7H9.98a2.25 2.25 0 0 1-2.18-1.7z'/><path d='M12 10.5C7.75 10.5 5 8 5 3.75c4.25 0 7 2.5 7 6.75z'/><path d='M12 9c0-3.75 2.5-6.25 6.75-6.25 0 3.75-2.5 6.25-6.75 6.25z'/><path d='M12 14V9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
