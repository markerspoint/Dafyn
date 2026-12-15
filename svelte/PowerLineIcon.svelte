<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/><path d='M12 3.5V21M9 21h6M5.5 6.5V4M18.5 6.5V4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5V21M9 21h6M5.5 6.5V4M18.5 6.5V4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/><path d='M12 3.5V21M9 21h6M5.5 6.5V4M18.5 6.5V4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
