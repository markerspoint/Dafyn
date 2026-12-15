<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.32L14.33 10.66L14.33 13.34L12 14.68L9.67 13.34L9.67 10.66z'/><path d='M12 9.09L12 3.5M14.51 10.55L19.36 7.75M14.51 13.45L19.36 16.25M12 14.91L12 20.5M9.49 13.45L4.64 16.25M9.49 10.55L4.64 7.75M12 5.96l-1.54 -1.3M12 5.96l1.54 -1.3M17.23 8.98l0.35 -1.99M17.23 8.98l1.89 0.69M17.23 15.02l1.89 -0.69M17.23 15.02l0.35 1.99M12 18.04l1.54 1.3M12 18.04l-1.54 1.3M6.77 15.02l-0.35 1.99M6.77 15.02l-1.89 -0.69M6.77 8.98l-1.89 0.69M6.77 8.98l-0.35 -1.99'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.32L14.33 10.66L14.33 13.34L12 14.68L9.67 13.34L9.67 10.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.09L12 3.5M14.51 10.55L19.36 7.75M14.51 13.45L19.36 16.25M12 14.91L12 20.5M9.49 13.45L4.64 16.25M9.49 10.55L4.64 7.75M12 5.96l-1.54 -1.3M12 5.96l1.54 -1.3M17.23 8.98l0.35 -1.99M17.23 8.98l1.89 0.69M17.23 15.02l1.89 -0.69M17.23 15.02l0.35 1.99M12 18.04l1.54 1.3M12 18.04l-1.54 1.3M6.77 15.02l-0.35 1.99M6.77 15.02l-1.89 -0.69M6.77 8.98l-1.89 0.69M6.77 8.98l-0.35 -1.99'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 9.32L14.33 10.66L14.33 13.34L12 14.68L9.67 13.34L9.67 10.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.32L14.33 10.66L14.33 13.34L12 14.68L9.67 13.34L9.67 10.66z'/><path d='M12 9.09L12 3.5M14.51 10.55L19.36 7.75M14.51 13.45L19.36 16.25M12 14.91L12 20.5M9.49 13.45L4.64 16.25M9.49 10.55L4.64 7.75M12 5.96l-1.54 -1.3M12 5.96l1.54 -1.3M17.23 8.98l0.35 -1.99M17.23 8.98l1.89 0.69M17.23 15.02l1.89 -0.69M17.23 15.02l0.35 1.99M12 18.04l1.54 1.3M12 18.04l-1.54 1.3M6.77 15.02l-0.35 1.99M6.77 15.02l-1.89 -0.69M6.77 8.98l-1.89 0.69M6.77 8.98l-0.35 -1.99'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
