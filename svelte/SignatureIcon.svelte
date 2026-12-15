<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 13.29l0.94 -3.55 5.54 -5.54a1.82 1.82 0 0 1 2.61 2.61l-5.54 5.54z'/><path d='M2.88 16.69c1.31 -2.88 2.61 -5.23 3.66 -5.23 1.31 0 0.26 4.7 1.82 4.7 0.78 0 1.31 -1.31 2.09 -1.31'/><path d='M2.88 20.34h17.76'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.53 13.2l0.88 -3.31 5.16 -5.16a1.7 1.7 0 0 1 2.43 2.43l-5.16 5.16z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.37c1.22 -2.68 2.43 -4.87 3.41 -4.87 1.22 0 0.24 4.38 1.7 4.38 0.73 0 1.22 -1.22 1.95 -1.22'/><path d='M3.5 19.77h16.54'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.5 13.29l0.94 -3.55 5.54 -5.54a1.82 1.82 0 0 1 2.61 2.61l-5.54 5.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 13.29l0.94 -3.55 5.54 -5.54a1.82 1.82 0 0 1 2.61 2.61l-5.54 5.54z'/><path d='M2.88 16.69c1.31 -2.88 2.61 -5.23 3.66 -5.23 1.31 0 0.26 4.7 1.82 4.7 0.78 0 1.31 -1.31 2.09 -1.31'/><path d='M2.88 20.34h17.76'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.53 13.2l0.88 -3.31 5.16 -5.16a1.7 1.7 0 0 1 2.43 2.43l-5.16 5.16z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.37c1.22 -2.68 2.43 -4.87 3.41 -4.87 1.22 0 0.24 4.38 1.7 4.38 0.73 0 1.22 -1.22 1.95 -1.22'/><path d='M3.5 19.77h16.54'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
