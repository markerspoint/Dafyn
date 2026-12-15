<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.48' y='2.56' width='4.52' height='10.53' rx='2.01' transform='rotate(-30 9.75 7.82)'/><rect x='4.47' y='18.37' width='15.05' height='2.76' rx='1.38'/><path d='M12.75 7.58a6.27 6.27 0 0 1 3.51 10.79M7.48 15.35h5.52'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.79' y='3.21' width='4.21' height='9.81' rx='1.87' transform='rotate(-30 9.9 8.11)'/><rect x='4.99' y='17.93' width='14.02' height='2.57' rx='1.29'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.7 7.88a5.84 5.84 0 0 1 3.27 10.05M7.79 15.12h5.14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.48' y='2.56' width='4.52' height='10.53' rx='2.01' transform='rotate(-30 9.75 7.82)'/><rect x='4.47' y='18.37' width='15.05' height='2.76' rx='1.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.48' y='2.56' width='4.52' height='10.53' rx='2.01' transform='rotate(-30 9.75 7.82)'/><rect x='4.47' y='18.37' width='15.05' height='2.76' rx='1.38'/><path d='M12.75 7.58a6.27 6.27 0 0 1 3.51 10.79M7.48 15.35h5.52'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.79' y='3.21' width='4.21' height='9.81' rx='1.87' transform='rotate(-30 9.9 8.11)'/><rect x='4.99' y='17.93' width='14.02' height='2.57' rx='1.29'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.7 7.88a5.84 5.84 0 0 1 3.27 10.05M7.79 15.12h5.14' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
