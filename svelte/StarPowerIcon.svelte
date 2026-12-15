<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.52 4.25L15.74 9.18L21.12 9.77L17.11 13.41L18.22 18.7L13.52 16.01L8.82 18.7L9.93 13.41L5.92 9.77L11.3 9.18z'/><path d='M2.88 15.88h1.93M3.84 19.74h2.91'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.42 4.78L15.48 9.37L20.5 9.92L16.76 13.31L17.79 18.24L13.42 15.74L9.04 18.24L10.07 13.31L6.34 9.92L11.35 9.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.61h1.8M4.4 19.21h2.71' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.52 4.25L15.74 9.18L21.12 9.77L17.11 13.41L18.22 18.7L13.52 16.01L8.82 18.7L9.93 13.41L5.92 9.77L11.3 9.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.52 4.25L15.74 9.18L21.12 9.77L17.11 13.41L18.22 18.7L13.52 16.01L8.82 18.7L9.93 13.41L5.92 9.77L11.3 9.18z'/><path d='M2.88 15.88h1.93M3.84 19.74h2.91'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.42 4.78L15.48 9.37L20.5 9.92L16.76 13.31L17.79 18.24L13.42 15.74L9.04 18.24L10.07 13.31L6.34 9.92L11.35 9.37z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.61h1.8M4.4 19.21h2.71' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.42 4.78L15.48 9.37L20.5 9.92L16.76 13.31L17.79 18.24L13.42 15.74L9.04 18.24L10.07 13.31L6.34 9.92L11.35 9.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.61h1.8M4.4 19.21h2.71' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
