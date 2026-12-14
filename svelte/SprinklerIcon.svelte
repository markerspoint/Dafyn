<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 16.5a4.25 4.25 0 0 1 8.5 0z'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/><path d='M12 10V7M8.25 11.25 6 9.25M15.75 11.25 18 9.25M12 3.5h.01M4 6.75h.01M20 6.75h.01'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 16.5a4.25 4.25 0 0 1 8.5 0z'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10V7M8.25 11.25 6 9.25M15.75 11.25 18 9.25M12 3.5h.01M4 6.75h.01M20 6.75h.01'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M7.75 16.5a4.25 4.25 0 0 1 8.5 0z'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 16.5a4.25 4.25 0 0 1 8.5 0z'/><rect x='5' y='18.25' width='14' height='2.5' rx='1.25'/><path d='M12 10V7M8.25 11.25 6 9.25M15.75 11.25 18 9.25M12 3.5h.01M4 6.75h.01M20 6.75h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
