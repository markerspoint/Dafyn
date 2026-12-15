<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.03 9.28Q20.75 8.75 20.03 8.22L15.72 5.03Q15 4.5 15 5.4L15 12.1Q15 13 15.72 12.47Z'/><path d='M15 8.75L9.5 8.75A5.75 5.75 0 0 0 9.5 20.25L14.5 20.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.03 9.28Q20.75 8.75 20.03 8.22L15.72 5.03Q15 4.5 15 5.4L15 12.1Q15 13 15.72 12.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 8.75L9.5 8.75A5.75 5.75 0 0 0 9.5 20.25L14.5 20.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.03 9.28Q20.75 8.75 20.03 8.22L15.72 5.03Q15 4.5 15 5.4L15 12.1Q15 13 15.72 12.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.03 9.28Q20.75 8.75 20.03 8.22L15.72 5.03Q15 4.5 15 5.4L15 12.1Q15 13 15.72 12.47Z'/><path d='M15 8.75L9.5 8.75A5.75 5.75 0 0 0 9.5 20.25L14.5 20.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
