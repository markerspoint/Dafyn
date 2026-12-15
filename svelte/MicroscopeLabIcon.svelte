<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.5' y='2.25' width='4.5' height='10.5' rx='2' transform='rotate(-30 9.75 7.5)'/><rect x='4.5' y='18' width='15' height='2.75' rx='1.375'/><path d='M12.75 7.25a6.25 6.25 0 0 1 3.5 10.75M7.5 15h5.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.5' y='2.25' width='4.5' height='10.5' rx='2' transform='rotate(-30 9.75 7.5)'/><rect x='4.5' y='18' width='15' height='2.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 7.25a6.25 6.25 0 0 1 3.5 10.75M7.5 15h5.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.5' y='2.25' width='4.5' height='10.5' rx='2' transform='rotate(-30 9.75 7.5)'/><rect x='4.5' y='18' width='15' height='2.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.5' y='2.25' width='4.5' height='10.5' rx='2' transform='rotate(-30 9.75 7.5)'/><rect x='4.5' y='18' width='15' height='2.75' rx='1.375'/><path d='M12.75 7.25a6.25 6.25 0 0 1 3.5 10.75M7.5 15h5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
