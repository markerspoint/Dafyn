<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.15 15.08Q20.91 15.67 20.15 16.26L15.5 19.91Q14.74 20.5 14.74 19.54L14.74 11.81Q14.74 10.84 15.5 11.43Z'/><path d='M14.74 15.67L3.47 15.67L3.47 3.86'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.59 14.87Q20.3 15.42 19.59 15.97L15.26 19.37Q14.55 19.92 14.55 19.02L14.55 11.82Q14.55 10.92 15.26 11.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.55 15.42L4.05 15.42L4.05 4.42' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.15 15.08Q20.91 15.67 20.15 16.26L15.5 19.91Q14.74 20.5 14.74 19.54L14.74 11.81Q14.74 10.84 15.5 11.43Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.15 15.08Q20.91 15.67 20.15 16.26L15.5 19.91Q14.74 20.5 14.74 19.54L14.74 11.81Q14.74 10.84 15.5 11.43Z'/><path d='M14.74 15.67L3.47 15.67L3.47 3.86'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.59 14.87Q20.3 15.42 19.59 15.97L15.26 19.37Q14.55 19.92 14.55 19.02L14.55 11.82Q14.55 10.92 15.26 11.47Z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.55 15.42L4.05 15.42L4.05 4.42' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.59 14.87Q20.3 15.42 19.59 15.97L15.26 19.37Q14.55 19.92 14.55 19.02L14.55 11.82Q14.55 10.92 15.26 11.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.55 15.42L4.05 15.42L4.05 4.42' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
