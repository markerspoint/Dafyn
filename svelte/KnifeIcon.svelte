<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.54 12.25V0.44C11.32 1.24 9.18 5 9.18 9.83v2.42z' transform='translate(-0.81 0.81) rotate(45 11.86 10.64)'/><path d='M11.86 12.25v8.59' transform='translate(-0.81 0.81) rotate(45 11.86 10.64)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.37 12.23V1.23C11.37 1.98 9.37 5.48 9.37 9.98v2.25z' transform='translate(-0.75 0.75) rotate(45 11.87 10.73)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.87 12.23v8' transform='translate(-0.75 0.75) rotate(45 11.87 10.73)' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.54 12.25V0.44C11.32 1.24 9.18 5 9.18 9.83v2.42z' transform='translate(-0.81 0.81) rotate(45 11.86 10.64)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.54 12.25V0.44C11.32 1.24 9.18 5 9.18 9.83v2.42z' transform='translate(-0.81 0.81) rotate(45 11.86 10.64)'/><path d='M11.86 12.25v8.59' transform='translate(-0.81 0.81) rotate(45 11.86 10.64)'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.37 12.23V1.23C11.37 1.98 9.37 5.48 9.37 9.98v2.25z' transform='translate(-0.75 0.75) rotate(45 11.87 10.73)'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.87 12.23v8' transform='translate(-0.75 0.75) rotate(45 11.87 10.73)' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
