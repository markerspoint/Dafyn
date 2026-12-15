<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.85C9.67 6.06 5.95 6.06 3.62 8.85 6.41 8.15 9.44 8.39 12 8.85z'/><path d='M12 8.85C14.33 6.06 18.05 6.06 20.38 8.85 17.59 8.15 14.56 8.39 12 8.85z'/><path d='M12 8.85C11.53 5.59 9.21 3.5 5.95 3.5 8.74 4.43 10.84 6.29 12 8.85z'/><path d='M12 8.85C12.47 5.59 14.79 3.5 18.05 3.5 15.26 4.43 13.16 6.29 12 8.85z'/><path d='M11.3 9.78C11.53 13.74 11.07 17.24 9.44 20.5H12.93C13.86 17.24 13.63 13.74 12.7 9.78z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.85C9.67 6.06 5.95 6.06 3.62 8.85 6.41 8.15 9.44 8.39 12 8.85z'/><path d='M12 8.85C14.33 6.06 18.05 6.06 20.38 8.85 17.59 8.15 14.56 8.39 12 8.85z'/><path d='M12 8.85C11.53 5.59 9.21 3.5 5.95 3.5 8.74 4.43 10.84 6.29 12 8.85z'/><path d='M12 8.85C12.47 5.59 14.79 3.5 18.05 3.5 15.26 4.43 13.16 6.29 12 8.85z'/><path d='M11.3 9.78C11.53 13.74 11.07 17.24 9.44 20.5H12.93C13.86 17.24 13.63 13.74 12.7 9.78z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8.85C9.67 6.06 5.95 6.06 3.62 8.85 6.41 8.15 9.44 8.39 12 8.85z'/><path d='M12 8.85C14.33 6.06 18.05 6.06 20.38 8.85 17.59 8.15 14.56 8.39 12 8.85z'/><path d='M12 8.85C11.53 5.59 9.21 3.5 5.95 3.5 8.74 4.43 10.84 6.29 12 8.85z'/><path d='M12 8.85C12.47 5.59 14.79 3.5 18.05 3.5 15.26 4.43 13.16 6.29 12 8.85z'/><path d='M11.3 9.78C11.53 13.74 11.07 17.24 9.44 20.5H12.93C13.86 17.24 13.63 13.74 12.7 9.78z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.85C9.67 6.06 5.95 6.06 3.62 8.85 6.41 8.15 9.44 8.39 12 8.85z'/><path d='M12 8.85C14.33 6.06 18.05 6.06 20.38 8.85 17.59 8.15 14.56 8.39 12 8.85z'/><path d='M12 8.85C11.53 5.59 9.21 3.5 5.95 3.5 8.74 4.43 10.84 6.29 12 8.85z'/><path d='M12 8.85C12.47 5.59 14.79 3.5 18.05 3.5 15.26 4.43 13.16 6.29 12 8.85z'/><path d='M11.3 9.78C11.53 13.74 11.07 17.24 9.44 20.5H12.93C13.86 17.24 13.63 13.74 12.7 9.78z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
