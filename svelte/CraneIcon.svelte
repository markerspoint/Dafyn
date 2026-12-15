<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7.5' width='18' height='2.75' rx='1.375'/><rect x='3' y='10.25' width='2.5' height='2.75' rx='0.75'/><rect x='17.25' y='13.5' width='3' height='2.25' rx='0.75'/><path d='M6.75 10.25v10.25M12 10.25v10.25M6.75 20.5L12 15.4M6.75 15.4L12 10.25'/><path d='M9.25 7.5V3.25l10 4.25'/><path d='M18.75 10.25v3.25'/><path d='M18.75 15.75v2a2 2 0 1 1-4 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7.5' width='18' height='2.75' rx='1.375'/><rect x='3' y='10.25' width='2.5' height='2.75' rx='0.75'/><rect x='17.25' y='13.5' width='3' height='2.25' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 10.25v10.25M12 10.25v10.25M6.75 20.5L12 15.4M6.75 15.4L12 10.25'/><path d='M9.25 7.5V3.25l10 4.25'/><path d='M18.75 10.25v3.25'/><path d='M18.75 15.75v2a2 2 0 1 1-4 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='7.5' width='18' height='2.75' rx='1.375'/><rect x='3' y='10.25' width='2.5' height='2.75' rx='0.75'/><rect x='17.25' y='13.5' width='3' height='2.25' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7.5' width='18' height='2.75' rx='1.375'/><rect x='3' y='10.25' width='2.5' height='2.75' rx='0.75'/><rect x='17.25' y='13.5' width='3' height='2.25' rx='0.75'/><path d='M6.75 10.25v10.25M12 10.25v10.25M6.75 20.5L12 15.4M6.75 15.4L12 10.25'/><path d='M9.25 7.5V3.25l10 4.25'/><path d='M18.75 10.25v3.25'/><path d='M18.75 15.75v2a2 2 0 1 1-4 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
