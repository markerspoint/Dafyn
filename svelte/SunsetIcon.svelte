<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.58 20.01a5.42 5.42 0 0 1 10.85 0'/><path d='M2.88 20.01h18.25'/><path d='M3.62 14.83l1.73 0.99M20.38 14.83l-1.73 0.99'/><path d='M12 3.98v7.4M9.28 8.66 12 11.38 14.72 8.66'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 19.46a5.05 5.05 0 0 1 10.11 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.46h17'/><path d='M4.19 14.64l1.61 0.92M19.81 14.64l-1.61 0.92'/><path d='M12 4.53v6.89M9.47 8.89 12 11.42 14.53 8.89'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.58 20.01a5.42 5.42 0 0 1 10.85 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.58 20.01a5.42 5.42 0 0 1 10.85 0'/><path d='M2.88 20.01h18.25'/><path d='M3.62 14.83l1.73 0.99M20.38 14.83l-1.73 0.99'/><path d='M12 3.98v7.4M9.28 8.66 12 11.38 14.72 8.66'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 19.46a5.05 5.05 0 0 1 10.11 0z'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.46h17'/><path d='M4.19 14.64l1.61 0.92M19.81 14.64l-1.61 0.92'/><path d='M12 4.53v6.89M9.47 8.89 12 11.42 14.53 8.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
