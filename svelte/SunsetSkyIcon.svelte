<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 19.8a5.28 5.28 0 0 1 10.56 0z'/><path d='M5.57 15.49l-1.25 -0.72M18.43 15.49l1.25 -0.72M2.88 19.8h18.25'/><path d='M12 4.2v5.28M9.6 7.08 12 9.48l2.4 -2.4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.01 15.25l-1.16 -0.67M17.99 15.25l1.16 -0.67M3.5 19.27h17'/><path d='M12 4.73v4.92M9.76 7.42 12 9.65l2.24 -2.24'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.72 19.8a5.28 5.28 0 0 1 10.56 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 19.8a5.28 5.28 0 0 1 10.56 0z'/><path d='M5.57 15.49l-1.25 -0.72M18.43 15.49l1.25 -0.72M2.88 19.8h18.25'/><path d='M12 4.2v5.28M9.6 7.08 12 9.48l2.4 -2.4'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.01 15.25l-1.16 -0.67M17.99 15.25l1.16 -0.67M3.5 19.27h17'/><path d='M12 4.73v4.92M9.76 7.42 12 9.65l2.24 -2.24'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
