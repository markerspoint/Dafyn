<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.21L14.42 11.12L19.84 11.91L15.92 15.74L16.84 21.12L12 18.58L7.16 21.12L8.08 15.74L4.16 11.91L9.58 11.12z'/><path d='M4.28 4.16l1.29 1.8M19.72 4.16l-1.29 1.8M12 2.88v1.55'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.61L14.25 11.18L19.3 11.92L15.65 15.48L16.51 20.5L12 18.13L7.49 20.5L8.35 15.48L4.7 11.92L9.75 11.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.81 4.7l1.2 1.68M19.19 4.7l-1.2 1.68M12 3.5v1.44' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.21L14.42 11.12L19.84 11.91L15.92 15.74L16.84 21.12L12 18.58L7.16 21.12L8.08 15.74L4.16 11.91L9.58 11.12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.21L14.42 11.12L19.84 11.91L15.92 15.74L16.84 21.12L12 18.58L7.16 21.12L8.08 15.74L4.16 11.91L9.58 11.12z'/><path d='M4.28 4.16l1.29 1.8M19.72 4.16l-1.29 1.8M12 2.88v1.55'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.61L14.25 11.18L19.3 11.92L15.65 15.48L16.51 20.5L12 18.13L7.49 20.5L8.35 15.48L4.7 11.92L9.75 11.18z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.81 4.7l1.2 1.68M19.19 4.7l-1.2 1.68M12 3.5v1.44' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
