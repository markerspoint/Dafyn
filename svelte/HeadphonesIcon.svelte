<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.17 13.04V11.47a7.83 7.83 0 0 1 15.64 0v1.57'/><rect x='2.88' y='13.04' width='5.47' height='7.3' rx='2.35'/><rect x='15.65' y='13.04' width='5.47' height='7.3' rx='2.35'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.97' width='5.1' height='6.8' rx='2.19'/><rect x='15.4' y='12.97' width='5.1' height='6.8' rx='2.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.71 12.97V11.51a7.29 7.29 0 0 1 14.57 0v1.46' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='13.04' width='5.47' height='7.3' rx='2.35'/><rect x='15.65' y='13.04' width='5.47' height='7.3' rx='2.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.17 13.04V11.47a7.83 7.83 0 0 1 15.64 0v1.57'/><rect x='2.88' y='13.04' width='5.47' height='7.3' rx='2.35'/><rect x='15.65' y='13.04' width='5.47' height='7.3' rx='2.35'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.97' width='5.1' height='6.8' rx='2.19'/><rect x='15.4' y='12.97' width='5.1' height='6.8' rx='2.19'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.71 12.97V11.51a7.29 7.29 0 0 1 14.57 0v1.46' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
