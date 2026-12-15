<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.08 9Q20.8 8.46 20.08 7.92L15.52 4.5Q14.8 3.96 14.8 4.86L14.8 12.06Q14.8 12.96 15.52 12.42Z'/><path d='M14.8 8.46C10.3 8.46 3.55 10.46 3.55 19.71'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.08 9Q20.8 8.46 20.08 7.92L15.52 4.5Q14.8 3.96 14.8 4.86L14.8 12.06Q14.8 12.96 15.52 12.42Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.8 8.46C10.3 8.46 3.55 10.46 3.55 19.71' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.08 9Q20.8 8.46 20.08 7.92L15.52 4.5Q14.8 3.96 14.8 4.86L14.8 12.06Q14.8 12.96 15.52 12.42Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.08 9Q20.8 8.46 20.08 7.92L15.52 4.5Q14.8 3.96 14.8 4.86L14.8 12.06Q14.8 12.96 15.52 12.42Z'/><path d='M14.8 8.46C10.3 8.46 3.55 10.46 3.55 19.71'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.08 9Q20.8 8.46 20.08 7.92L15.52 4.5Q14.8 3.96 14.8 4.86L14.8 12.06Q14.8 12.96 15.52 12.42Z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.8 8.46C10.3 8.46 3.55 10.46 3.55 19.71' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
