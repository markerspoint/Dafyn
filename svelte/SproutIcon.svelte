<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.27 13.34c-5.1 0 -8.05 -2.95 -8.05 -8.05 5.1 0 8.05 2.95 8.05 8.05z'/><path d='M12.27 10.66c0 -4.56 2.68 -7.51 7.51 -7.51 0 4.56 -2.68 7.51 -7.51 7.51z'/><path d='M5.29 20.86a6.98 3.49 0 0 1 13.96 0z'/><path d='M12.27 17.37V10.66'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 13.25c-4.75 0 -7.5 -2.75 -7.5 -7.5 4.75 0 7.5 2.75 7.5 7.5z'/><path d='M12.25 10.75c0 -4.25 2.5 -7 7 -7 0 4.25 -2.5 7 -7 7z'/><path d='M5.75 20.25a6.5 3.25 0 0 1 13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 17V12.25' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.27 13.34c-5.1 0 -8.05 -2.95 -8.05 -8.05 5.1 0 8.05 2.95 8.05 8.05z'/><path d='M12.27 10.66c0 -4.56 2.68 -7.51 7.51 -7.51 0 4.56 -2.68 7.51 -7.51 7.51z'/><path d='M5.29 20.86a6.98 3.49 0 0 1 13.96 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.27 13.34c-5.1 0 -8.05 -2.95 -8.05 -8.05 5.1 0 8.05 2.95 8.05 8.05z'/><path d='M12.27 10.66c0 -4.56 2.68 -7.51 7.51 -7.51 0 4.56 -2.68 7.51 -7.51 7.51z'/><path d='M5.29 20.86a6.98 3.49 0 0 1 13.96 0z'/><path d='M12.27 17.37V10.66'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 13.25c-4.75 0 -7.5 -2.75 -7.5 -7.5 4.75 0 7.5 2.75 7.5 7.5z'/><path d='M12.25 10.75c0 -4.25 2.5 -7 7 -7 0 4.25 -2.5 7 -7 7z'/><path d='M5.75 20.25a6.5 3.25 0 0 1 13 0z'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 17V12.25' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
