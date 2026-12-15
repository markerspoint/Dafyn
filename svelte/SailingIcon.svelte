<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 16.94h18.25l-1.62 2.79a2.53 2.53 0 0 1 -2.18 1.27H6.68a2.53 2.53 0 0 1 -2.18 -1.27z'/><path d='M12.76 3v11.66H19.1z'/><path d='M10.23 6.55v8.12H4.9z'/><path d='M12.76 14.66V16.94'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.6h17l-1.51 2.6a2.36 2.36 0 0 1 -2.03 1.18H7.04a2.36 2.36 0 0 1 -2.03 -1.18z'/><path d='M12.71 3.62v10.86H18.61z'/><path d='M10.35 6.92v7.56H5.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 14.48V16.6' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 16.94h18.25l-1.62 2.79a2.53 2.53 0 0 1 -2.18 1.27H6.68a2.53 2.53 0 0 1 -2.18 -1.27z'/><path d='M12.76 3v11.66H19.1z'/><path d='M10.23 6.55v8.12H4.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 16.94h18.25l-1.62 2.79a2.53 2.53 0 0 1 -2.18 1.27H6.68a2.53 2.53 0 0 1 -2.18 -1.27z'/><path d='M12.76 3v11.66H19.1z'/><path d='M10.23 6.55v8.12H4.9z'/><path d='M12.76 14.66V16.94'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.6h17l-1.51 2.6a2.36 2.36 0 0 1 -2.03 1.18H7.04a2.36 2.36 0 0 1 -2.03 -1.18z'/><path d='M12.71 3.62v10.86H18.61z'/><path d='M10.35 6.92v7.56H5.39z'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 14.48V16.6' stroke-width='1.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M11.3 6.9V14.5Q11.3 14.7 11.3 14.9Q11.2 15 11.1 15.2Q10.9 15.3 10.7 15.4Q10.5 15.5 10.3 15.5H5.4Q5.2 15.5 5 15.4Q4.8 15.3 4.7 15.2Q4.5 15 4.5 14.9Q4.4 14.7 4.4 14.5Q4.4 14.2 4.6 13.9L9.5 6.4Q9.6 6.2 9.8 6.1Q10 6 10.1 5.9Q10.3 5.9 10.5 5.9Q10.7 6 10.9 6.1Q11.3 6.4 11.3 6.9Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
