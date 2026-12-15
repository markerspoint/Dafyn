<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.76 16.32Q11.66 17.64 10.55 16.32L4.44 9.03Q3.34 7.71 5.05 7.71L18.26 7.71Q19.98 7.71 18.87 9.03Z' transform='rotate(270 11.66 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 16.02Q11.68 17.25 10.65 16.02L4.96 9.23Q3.93 8 5.53 8L17.83 8Q19.43 8 18.4 9.23Z' transform='rotate(270 11.68 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.76 16.32Q11.66 17.64 10.55 16.32L4.44 9.03Q3.34 7.71 5.05 7.71L18.26 7.71Q19.98 7.71 18.87 9.03Z' transform='rotate(270 11.66 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.76 16.32Q11.66 17.64 10.55 16.32L4.44 9.03Q3.34 7.71 5.05 7.71L18.26 7.71Q19.98 7.71 18.87 9.03Z' transform='rotate(270 11.66 12)'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 16.02Q11.68 17.25 10.65 16.02L4.96 9.23Q3.93 8 5.53 8L17.83 8Q19.43 8 18.4 9.23Z' transform='rotate(270 11.68 12)'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 16.02Q11.68 17.25 10.65 16.02L4.96 9.23Q3.93 8 5.53 8L17.83 8Q19.43 8 18.4 9.23Z' transform='rotate(270 11.68 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
