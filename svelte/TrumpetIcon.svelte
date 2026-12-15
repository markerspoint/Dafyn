<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.45 9.84L19.32 6.66Q21.12 5.47 21.12 7.28V16.53Q21.12 18.33 19.32 17.14L14.45 13.96H4.16a1.29 1.29 0 0 1 -1.29 -1.29v-1.55A1.29 1.29 0 0 1 4.16 9.84z'/><path d='M7.24 9.84V6.25M10.33 9.84V6.25M6.21 13.96v1.8a2.06 2.06 0 0 0 2.06 2.06h3.08a2.06 2.06 0 0 0 2.06 -2.06V13.96'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.28 9.99L18.82 7.03Q20.5 5.92 20.5 7.6V16.22Q20.5 17.9 18.82 16.79L14.28 13.83H4.7a1.2 1.2 0 0 1 -1.2 -1.2v-1.44A1.2 1.2 0 0 1 4.7 9.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.57 9.99V6.64M10.44 9.99V6.64M6.61 13.83v1.68a1.92 1.92 0 0 0 1.92 1.92h2.87a1.92 1.92 0 0 0 1.92 -1.92V13.83' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.45 9.84L19.32 6.66Q21.12 5.47 21.12 7.28V16.53Q21.12 18.33 19.32 17.14L14.45 13.96H4.16a1.29 1.29 0 0 1 -1.29 -1.29v-1.55A1.29 1.29 0 0 1 4.16 9.84z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.45 9.84L19.32 6.66Q21.12 5.47 21.12 7.28V16.53Q21.12 18.33 19.32 17.14L14.45 13.96H4.16a1.29 1.29 0 0 1 -1.29 -1.29v-1.55A1.29 1.29 0 0 1 4.16 9.84z'/><path d='M7.24 9.84V6.25M10.33 9.84V6.25M6.21 13.96v1.8a2.06 2.06 0 0 0 2.06 2.06h3.08a2.06 2.06 0 0 0 2.06 -2.06V13.96'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.28 9.99L18.82 7.03Q20.5 5.92 20.5 7.6V16.22Q20.5 17.9 18.82 16.79L14.28 13.83H4.7a1.2 1.2 0 0 1 -1.2 -1.2v-1.44A1.2 1.2 0 0 1 4.7 9.99z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.57 9.99V6.64M10.44 9.99V6.64M6.61 13.83v1.68a1.92 1.92 0 0 0 1.92 1.92h2.87a1.92 1.92 0 0 0 1.92 -1.92V13.83' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
