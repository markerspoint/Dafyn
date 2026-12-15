<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.22 3.27h9.66a5.9 5.9 0 0 1 5.9 5.9V13.2h-5.37v-4.03a0.54 0.54 0 0 0 -0.54 -0.54H4.22z'/><path d='M17.1 16.42c0.97 1.07 1.61 1.88 1.61 2.68a1.61 1.61 0 0 1 -3.22 0c0 -0.81 0.64 -1.61 1.61 -2.68z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 3.87h9a5.5 5.5 0 0 1 5.5 5.5V13.12h-5v-3.75a0.5 0.5 0 0 0 -0.5 -0.5H4.75z'/><path d='M16.75 16.12c0.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1 -3 0c0 -0.75 0.6 -1.5 1.5 -2.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.22 3.27h9.66a5.9 5.9 0 0 1 5.9 5.9V13.2h-5.37v-4.03a0.54 0.54 0 0 0 -0.54 -0.54H4.22z'/><path d='M17.1 16.42c0.97 1.07 1.61 1.88 1.61 2.68a1.61 1.61 0 0 1 -3.22 0c0 -0.81 0.64 -1.61 1.61 -2.68z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.22 3.27h9.66a5.9 5.9 0 0 1 5.9 5.9V13.2h-5.37v-4.03a0.54 0.54 0 0 0 -0.54 -0.54H4.22z'/><path d='M17.1 16.42c0.97 1.07 1.61 1.88 1.61 2.68a1.61 1.61 0 0 1 -3.22 0c0 -0.81 0.64 -1.61 1.61 -2.68z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 3.87h9a5.5 5.5 0 0 1 5.5 5.5V13.12h-5v-3.75a0.5 0.5 0 0 0 -0.5 -0.5H4.75z'/><path d='M16.75 16.12c0.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1 -3 0c0 -0.75 0.6 -1.5 1.5 -2.5z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 3.87h9a5.5 5.5 0 0 1 5.5 5.5V13.12h-5v-3.75a0.5 0.5 0 0 0 -0.5 -0.5H4.75z'/><path d='M16.75 16.12c0.9 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1 -3 0c0 -0.75 0.6 -1.5 1.5 -2.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
