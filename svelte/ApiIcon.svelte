<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='2.07'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='2.07'/><path d='M9.47 9.47h5.05M12.69 7.41 14.76 9.47l-2.07 2.07M14.53 14.53h-5.05M11.31 12.46 9.24 14.53 11.31 16.59'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='2.07'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='2.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.47 9.47h5.05M12.69 7.41 14.76 9.47l-2.07 2.07M14.53 14.53h-5.05M11.31 12.46 9.24 14.53 11.31 16.59'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='2.07'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='2.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='2.07'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='2.07'/><path d='M9.47 9.47h5.05M12.69 7.41 14.76 9.47l-2.07 2.07M14.53 14.53h-5.05M11.31 12.46 9.24 14.53 11.31 16.59'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.11' width='4.36' height='13.78' rx='2.07'/><rect x='16.14' y='5.11' width='4.36' height='13.78' rx='2.07'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.47 9.47h5.05M12.69 7.41 14.76 9.47l-2.07 2.07M14.53 14.53h-5.05M11.31 12.46 9.24 14.53 11.31 16.59'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
