<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.63' width='3.55' height='16.73' rx='1.27'/><rect x='17.57' y='3.63' width='3.55' height='16.73' rx='1.27'/><path d='M6.43 8.7c3.55 -2.03 7.6 -2.03 11.15 0M6.43 17.31h11.15M9.21 7.68v9.63M12 6.92v10.39M14.79 7.68v9.63'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.2' width='3.31' height='15.58' rx='1.18'/><rect x='17.19' y='4.2' width='3.31' height='15.58' rx='1.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 8.93c3.31 -1.89 7.08 -1.89 10.39 0M6.81 16.95h10.39M9.4 7.98v8.97M12 7.27v9.68M14.6 7.98v8.97' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='3.63' width='3.55' height='16.73' rx='1.27'/><rect x='17.57' y='3.63' width='3.55' height='16.73' rx='1.27'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='3.63' width='3.55' height='16.73' rx='1.27'/><rect x='17.57' y='3.63' width='3.55' height='16.73' rx='1.27'/><path d='M6.43 8.7c3.55 -2.03 7.6 -2.03 11.15 0M6.43 17.31h11.15M9.21 7.68v9.63M12 6.92v10.39M14.79 7.68v9.63'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.2' width='3.31' height='15.58' rx='1.18'/><rect x='17.19' y='4.2' width='3.31' height='15.58' rx='1.18'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 8.93c3.31 -1.89 7.08 -1.89 10.39 0M6.81 16.95h10.39M9.4 7.98v8.97M12 7.27v9.68M14.6 7.98v8.97' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
