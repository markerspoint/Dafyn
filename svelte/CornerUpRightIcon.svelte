<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.15 8.92Q20.91 8.33 20.15 7.74L15.5 4.09Q14.74 3.5 14.74 4.46L14.74 12.19Q14.74 13.16 15.5 12.57Z'/><path d='M14.74 8.33L3.47 8.33L3.47 20.14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.59 9.13Q20.3 8.58 19.59 8.03L15.26 4.63Q14.55 4.08 14.55 4.98L14.55 12.18Q14.55 13.08 15.26 12.53Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.55 8.58L4.05 8.58L4.05 19.58' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.15 8.92Q20.91 8.33 20.15 7.74L15.5 4.09Q14.74 3.5 14.74 4.46L14.74 12.19Q14.74 13.16 15.5 12.57Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.15 8.92Q20.91 8.33 20.15 7.74L15.5 4.09Q14.74 3.5 14.74 4.46L14.74 12.19Q14.74 13.16 15.5 12.57Z'/><path d='M14.74 8.33L3.47 8.33L3.47 20.14'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.59 9.13Q20.3 8.58 19.59 8.03L15.26 4.63Q14.55 4.08 14.55 4.98L14.55 12.18Q14.55 13.08 15.26 12.53Z'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.55 8.58L4.05 8.58L4.05 19.58' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.59 9.13Q20.3 8.58 19.59 8.03L15.26 4.63Q14.55 4.08 14.55 4.98L14.55 12.18Q14.55 13.08 15.26 12.53Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.55 8.58L4.05 8.58L4.05 19.58' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
