<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.27' y='15.21' width='3.46' height='5.91' rx='1.73'/><path d='M7.07 2.88v5.42a4.93 4.93 0 0 0 9.87 0v-5.42M12 2.88v12.33'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.39' y='14.99' width='3.22' height='5.51' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 3.5v5.05a4.59 4.59 0 0 0 9.19 0v-5.05M12 3.5v11.49'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.27' y='15.21' width='3.46' height='5.91' rx='1.73'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.27' y='15.21' width='3.46' height='5.91' rx='1.73'/><path d='M7.07 2.88v5.42a4.93 4.93 0 0 0 9.87 0v-5.42M12 2.88v12.33'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.39' y='14.99' width='3.22' height='5.51' rx='1.61'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 3.5v5.05a4.59 4.59 0 0 0 9.19 0v-5.05M12 3.5v11.49'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.39' y='14.99' width='3.22' height='5.51' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 3.5v5.05a4.59 4.59 0 0 0 9.19 0v-5.05M12 3.5v11.49'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
