<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.04 11.06V10.59a7.08 7.08 0 0 1 14.17 0v0.47'/><rect x='3.86' y='10.59' width='4.72' height='7.08' rx='2.36'/><rect x='16.61' y='11.06' width='3.54' height='4.72' rx='1.77'/><path d='M6.22 17.67v0.24a1.42 1.42 0 0 0 1.42 1.42H11.18'/><rect x='11.18' y='17.91' width='3.78' height='2.6' rx='1.3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.86' y='10.59' width='4.72' height='7.08' rx='2.36'/><rect x='16.61' y='11.06' width='3.54' height='4.72' rx='1.77'/><rect x='11.18' y='17.91' width='3.78' height='2.6' rx='1.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.04 11.06V10.59a7.08 7.08 0 0 1 14.17 0v0.47'/><path d='M6.22 17.67v0.24a1.42 1.42 0 0 0 1.42 1.42H11.18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.86' y='10.59' width='4.72' height='7.08' rx='2.36'/><rect x='16.61' y='11.06' width='3.54' height='4.72' rx='1.77'/><rect x='11.18' y='17.91' width='3.78' height='2.6' rx='1.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.04 11.06V10.59a7.08 7.08 0 0 1 14.17 0v0.47'/><rect x='3.86' y='10.59' width='4.72' height='7.08' rx='2.36'/><rect x='16.61' y='11.06' width='3.54' height='4.72' rx='1.77'/><path d='M6.22 17.67v0.24a1.42 1.42 0 0 0 1.42 1.42H11.18'/><rect x='11.18' y='17.91' width='3.78' height='2.6' rx='1.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
