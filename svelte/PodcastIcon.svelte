<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='11.21' r='2.04'/><path d='M12 15.74v4.76'/><path d='M8.79 14.42a4.53 4.53 0 1 1 6.42 0'/><path d='M6.55 16.66a7.71 7.71 0 1 1 10.9 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='11.21' r='2.04'/><path d='M10.87 15.74h2.27v4.76h-2.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.79 14.42a4.53 4.53 0 1 1 6.42 0'/><path d='M6.55 16.66a7.71 7.71 0 1 1 10.9 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='11.21' r='2.04'/><path d='M10.87 15.74h2.27v4.76h-2.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='11.21' r='2.04'/><path d='M12 15.74v4.76'/><path d='M8.79 14.42a4.53 4.53 0 1 1 6.42 0'/><path d='M6.55 16.66a7.71 7.71 0 1 1 10.9 0'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='11.21' r='2.04'/><path d='M10.87 15.74h2.27v4.76h-2.27z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.79 14.42a4.53 4.53 0 1 1 6.42 0'/><path d='M6.55 16.66a7.71 7.71 0 1 1 10.9 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
