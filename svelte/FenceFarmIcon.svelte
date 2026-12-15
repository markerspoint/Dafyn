<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M10.25 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M17 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M7 10.25h3.25M13.75 10.25H17M7 15.5h3.25M13.75 15.5H17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M10.25 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M17 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 10.25h3.25M13.75 10.25H17M7 15.5h3.25M13.75 15.5H17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M10.25 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M17 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M10.25 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M17 20.5V7.75l1.75-2.5 1.75 2.5V20.5z'/><path d='M7 10.25h3.25M13.75 10.25H17M7 15.5h3.25M13.75 15.5H17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
