<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.95' y='7.71' width='3.22' height='7.51' rx='1.61'/><rect x='10.39' y='10.93' width='3.22' height='6.44' rx='1.61'/><rect x='16.83' y='5.02' width='3.22' height='6.98' rx='1.61'/><path d='M5.56 3.14V7.71M5.56 15.22v4.83M12 6.63v4.29M12 17.37v3.76M18.44 2.88v2.15M18.44 12v4.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='8' width='3' height='7' rx='1.5'/><rect x='10.5' y='11' width='3' height='6' rx='1.5'/><rect x='16.5' y='5.5' width='3' height='6.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 3.75V8M6 15v4.5M12 7v4M12 17v3.5M18 3.5v2M18 12v4.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.95' y='7.71' width='3.22' height='7.51' rx='1.61'/><rect x='10.39' y='10.93' width='3.22' height='6.44' rx='1.61'/><rect x='16.83' y='5.02' width='3.22' height='6.98' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.95' y='7.71' width='3.22' height='7.51' rx='1.61'/><rect x='10.39' y='10.93' width='3.22' height='6.44' rx='1.61'/><rect x='16.83' y='5.02' width='3.22' height='6.98' rx='1.61'/><path d='M5.56 3.14V7.71M5.56 15.22v4.83M12 6.63v4.29M12 17.37v3.76M18.44 2.88v2.15M18.44 12v4.83'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='8' width='3' height='7' rx='1.5'/><rect x='10.5' y='11' width='3' height='6' rx='1.5'/><rect x='16.5' y='5.5' width='3' height='6.5' rx='1.5'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 3.75V8M6 15v4.5M12 7v4M12 17v3.5M18 3.5v2M18 12v4.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
