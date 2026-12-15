<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 7.06Q12 6.36 12.67 7.06L18.04 12.64Q18.71 13.34 17.74 13.34L6.26 13.34Q5.29 13.34 5.96 12.64Z'/><path d='M12 13.34V21.12M4.49 2.88h15.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.38 7.4Q12 6.75 12.62 7.4L17.63 12.6Q18.25 13.25 17.35 13.25L6.65 13.25Q5.75 13.25 6.37 12.6Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.25V20.5M5 3.5h14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.33 7.06Q12 6.36 12.67 7.06L18.04 12.64Q18.71 13.34 17.74 13.34L6.26 13.34Q5.29 13.34 5.96 12.64Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.33 7.06Q12 6.36 12.67 7.06L18.04 12.64Q18.71 13.34 17.74 13.34L6.26 13.34Q5.29 13.34 5.96 12.64Z'/><path d='M12 13.34V21.12M4.49 2.88h15.03'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.38 7.4Q12 6.75 12.62 7.4L17.63 12.6Q18.25 13.25 17.35 13.25L6.65 13.25Q5.75 13.25 6.37 12.6Z'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.25V20.5M5 3.5h14' stroke-width='1.5'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M5 2.8H19Q19.1 2.8 19.3 2.8Q19.4 2.9 19.5 3Q19.6 3.1 19.7 3.2Q19.7 3.4 19.8 3.5Q19.7 3.6 19.7 3.8Q19.6 3.9 19.5 4Q19.4 4.1 19.3 4.2Q19.1 4.2 19 4.2H5Q4.9 4.2 4.7 4.2Q4.6 4.1 4.5 4Q4.4 3.9 4.3 3.8Q4.2 3.6 4.2 3.5Q4.2 3.4 4.3 3.2Q4.4 3.1 4.5 3Q4.6 2.9 4.7 2.8Q4.9 2.8 5 2.8Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
