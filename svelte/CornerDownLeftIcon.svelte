<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.85 15.08Q3.09 15.67 3.85 16.26L8.5 19.91Q9.26 20.5 9.26 19.54L9.26 11.81Q9.26 10.84 8.5 11.43Z'/><path d='M9.26 15.67L20.53 15.67L20.53 3.86'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 14.87Q3.7 15.42 4.41 15.97L8.74 19.37Q9.45 19.92 9.45 19.02L9.45 11.82Q9.45 10.92 8.74 11.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.45 15.42L19.95 15.42L19.95 4.42' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.85 15.08Q3.09 15.67 3.85 16.26L8.5 19.91Q9.26 20.5 9.26 19.54L9.26 11.81Q9.26 10.84 8.5 11.43Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.85 15.08Q3.09 15.67 3.85 16.26L8.5 19.91Q9.26 20.5 9.26 19.54L9.26 11.81Q9.26 10.84 8.5 11.43Z'/><path d='M9.26 15.67L20.53 15.67L20.53 3.86'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 14.87Q3.7 15.42 4.41 15.97L8.74 19.37Q9.45 19.92 9.45 19.02L9.45 11.82Q9.45 10.92 8.74 11.47Z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.45 15.42L19.95 15.42L19.95 4.42' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 14.87Q3.7 15.42 4.41 15.97L8.74 19.37Q9.45 19.92 9.45 19.02L9.45 11.82Q9.45 10.92 8.74 11.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.45 15.42L19.95 15.42L19.95 4.42' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
