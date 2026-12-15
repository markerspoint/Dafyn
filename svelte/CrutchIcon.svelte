<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='2.75' width='12.5' height='3.25' rx='1.6'/><rect x='10.5' y='18' width='3' height='3.25' rx='1.25'/><path d='M8.5 6 10.6 15.25h2.8L15.5 6'/><path d='M12 15.25V18M9.5 10.5h5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='2.75' width='12.5' height='3.25' rx='1.6'/><rect x='10.5' y='18' width='3' height='3.25' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 6 10.6 15.25h2.8L15.5 6'/><path d='M12 15.25V18M9.5 10.5h5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.75' y='2.75' width='12.5' height='3.25' rx='1.6'/><rect x='10.5' y='18' width='3' height='3.25' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='2.75' width='12.5' height='3.25' rx='1.6'/><rect x='10.5' y='18' width='3' height='3.25' rx='1.25'/><path d='M8.5 6 10.6 15.25h2.8L15.5 6'/><path d='M12 15.25V18M9.5 10.5h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
