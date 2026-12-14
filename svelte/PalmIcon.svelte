<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.5C9 6 5.5 6 3 9c3-1 6-1 9-.5z'/><path d='M12 8.5c3-2.5 6.5-2.5 9 .5-3-1-6-1-9-.5z'/><path d='M12 8.5C11 5 8.5 3 5 3c2.5 1 4.5 3 7 5.5z'/><path d='M12 8.5c1-3.5 3.5-5.5 7-5.5-2.5 1-4.5 3-7 5.5z'/><path d='M12 9c.75 4 .5 8-1 12M7.5 21h8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.5C9 6 5.5 6 3 9c3-1 6-1 9-.5z'/><path d='M12 8.5c3-2.5 6.5-2.5 9 .5-3-1-6-1-9-.5z'/><path d='M12 8.5C11 5 8.5 3 5 3c2.5 1 4.5 3 7 5.5z'/><path d='M12 8.5c1-3.5 3.5-5.5 7-5.5-2.5 1-4.5 3-7 5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9c.75 4 .5 8-1 12M7.5 21h8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 8.5C9 6 5.5 6 3 9c3-1 6-1 9-.5z'/><path d='M12 8.5c3-2.5 6.5-2.5 9 .5-3-1-6-1-9-.5z'/><path d='M12 8.5C11 5 8.5 3 5 3c2.5 1 4.5 3 7 5.5z'/><path d='M12 8.5c1-3.5 3.5-5.5 7-5.5-2.5 1-4.5 3-7 5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.5C9 6 5.5 6 3 9c3-1 6-1 9-.5z'/><path d='M12 8.5c3-2.5 6.5-2.5 9 .5-3-1-6-1-9-.5z'/><path d='M12 8.5C11 5 8.5 3 5 3c2.5 1 4.5 3 7 5.5z'/><path d='M12 8.5c1-3.5 3.5-5.5 7-5.5-2.5 1-4.5 3-7 5.5z'/><path d='M12 9c.75 4 .5 8-1 12M7.5 21h8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
