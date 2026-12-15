<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 13.73h6.41a3.21 3.21 0 0 1 -6.41 0z'/><path d='M14.72 13.73h6.41a3.21 3.21 0 0 1 -6.41 0z'/><path d='M12 4.36v15.29M5.1 7.31h13.81M6.09 7.31 3.37 13.73M6.09 7.31 8.79 13.73M17.91 7.31 15.21 13.73M17.91 7.31l2.72 6.41'/><path d='M8.54 19.4h6.9'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.61h5.97a2.99 2.99 0 0 1 -5.97 0z'/><path d='M14.53 13.61h5.97a2.99 2.99 0 0 1 -5.97 0z'/><rect x='8.32' y='18.2' width='7.35' height='1.38' rx='0.69'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.88v14.24M5.57 7.63h12.86M6.49 7.63 3.96 13.61M6.49 7.63 9.01 13.61M17.51 7.63 14.99 13.61M17.51 7.63l2.53 5.97'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 13.73h6.41a3.21 3.21 0 0 1 -6.41 0z'/><path d='M14.72 13.73h6.41a3.21 3.21 0 0 1 -6.41 0z'/><rect x='8.05' y='18.66' width='7.89' height='1.48' rx='0.74'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 13.73h6.41a3.21 3.21 0 0 1 -6.41 0z'/><path d='M14.72 13.73h6.41a3.21 3.21 0 0 1 -6.41 0z'/><path d='M12 4.36v15.29M5.1 7.31h13.81M6.09 7.31 3.37 13.73M6.09 7.31 8.79 13.73M17.91 7.31 15.21 13.73M17.91 7.31l2.72 6.41'/><path d='M8.54 19.4h6.9'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.61h5.97a2.99 2.99 0 0 1 -5.97 0z'/><path d='M14.53 13.61h5.97a2.99 2.99 0 0 1 -5.97 0z'/><rect x='8.32' y='18.2' width='7.35' height='1.38' rx='0.69'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.88v14.24M5.57 7.63h12.86M6.49 7.63 3.96 13.61M6.49 7.63 9.01 13.61M17.51 7.63 14.99 13.61M17.51 7.63l2.53 5.97'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
