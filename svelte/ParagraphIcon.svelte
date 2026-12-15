<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.18 3.17v17.66M17.89 3.17v17.66M20.24 3.17H9.35a5 5 0 0 0 0 10.01H13.18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.16 3.29H9.39a4.94 4.94 0 0 0 0 9.87H13.16z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.16 3.29v17.42M17.81 3.29v17.42M20.13 3.29h-6.97' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.18 3.17H9.35a5 5 0 0 0 0 10.01H13.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.18 3.17v17.66M17.89 3.17v17.66M20.24 3.17H9.35a5 5 0 0 0 0 10.01H13.18'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.16 3.29H9.39a4.94 4.94 0 0 0 0 9.87H13.16z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.16 3.29v17.42M17.81 3.29v17.42M20.13 3.29h-6.97' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.16 3.29H9.39a4.94 4.94 0 0 0 0 9.87H13.16z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.16 3.29v17.42M17.81 3.29v17.42M20.13 3.29h-6.97' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
