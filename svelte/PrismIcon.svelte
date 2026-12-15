<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 4.97 15.95 19.02H3.62z'/><path d='M2.88 7.92L5.44 10.53M14.18 10.37L21.12 8.41M14.9 12.43L21.12 12.61M15.41 14.53L21.12 16.81'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 5.45 15.68 18.54H4.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.2L5.89 10.63M14.03 10.48L20.5 8.66M14.7 12.4L20.5 12.57M15.18 14.36L20.5 16.48'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.78 4.97 15.95 19.02H3.62z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 4.97 15.95 19.02H3.62z'/><path d='M2.88 7.92L5.44 10.53M14.18 10.37L21.12 8.41M14.9 12.43L21.12 12.61M15.41 14.53L21.12 16.81'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 5.45 15.68 18.54H4.19z'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.2L5.89 10.63M14.03 10.48L20.5 8.66M14.7 12.4L20.5 12.57M15.18 14.36L20.5 16.48'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 5.45 15.68 18.54H4.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.2L5.89 10.63M14.03 10.48L20.5 8.66M14.7 12.4L20.5 12.57M15.18 14.36L20.5 16.48'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
