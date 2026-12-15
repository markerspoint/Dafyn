<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.27 8.88A1.3 1.3 0 0 1 7.57 7.57h8.87a1.3 1.3 0 0 1 1.3 1.3V11.74a5.73 5.73 0 0 1 -11.48 0z'/><path d='M9.39 2.88V7.57M14.61 2.88V7.57M12 17.47V21.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 9.09A1.21 1.21 0 0 1 7.87 7.87h8.26a1.21 1.21 0 0 1 1.21 1.21V11.76a5.34 5.34 0 0 1 -10.69 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 3.5V7.87M14.43 3.5V7.87M12 17.1V20.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.27 8.88A1.3 1.3 0 0 1 7.57 7.57h8.87a1.3 1.3 0 0 1 1.3 1.3V11.74a5.73 5.73 0 0 1 -11.48 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.27 8.88A1.3 1.3 0 0 1 7.57 7.57h8.87a1.3 1.3 0 0 1 1.3 1.3V11.74a5.73 5.73 0 0 1 -11.48 0z'/><path d='M9.39 2.88V7.57M14.61 2.88V7.57M12 17.47V21.12'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 9.09A1.21 1.21 0 0 1 7.87 7.87h8.26a1.21 1.21 0 0 1 1.21 1.21V11.76a5.34 5.34 0 0 1 -10.69 0z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 3.5V7.87M14.43 3.5V7.87M12 17.1V20.5' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 9.09A1.21 1.21 0 0 1 7.87 7.87h8.26a1.21 1.21 0 0 1 1.21 1.21V11.76a5.34 5.34 0 0 1 -10.69 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 3.5V7.87M14.43 3.5V7.87M12 17.1V20.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
