<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='6.01' width='18.25' height='2.08' rx='1.04'/><rect x='6.78' y='12.27' width='10.42' height='2.08' rx='1.04'/><path d='M12 2.88V21.12M8.88 21.12h6.26M5.23 6.01V3.4M18.77 6.01V3.4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.42' width='17' height='1.94' rx='0.97'/><rect x='7.14' y='12.25' width='9.71' height='1.94' rx='0.97'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5V20.5M9.09 20.5h5.83M5.69 6.42V3.99M18.31 6.42V3.99' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='6.01' width='18.25' height='2.08' rx='1.04'/><rect x='6.78' y='12.27' width='10.42' height='2.08' rx='1.04'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='6.01' width='18.25' height='2.08' rx='1.04'/><rect x='6.78' y='12.27' width='10.42' height='2.08' rx='1.04'/><path d='M12 2.88V21.12M8.88 21.12h6.26M5.23 6.01V3.4M18.77 6.01V3.4'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.42' width='17' height='1.94' rx='0.97'/><rect x='7.14' y='12.25' width='9.71' height='1.94' rx='0.97'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5V20.5M9.09 20.5h5.83M5.69 6.42V3.99M18.31 6.42V3.99' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
