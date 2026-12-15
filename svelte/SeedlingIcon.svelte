<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.78C12 8.62 8.88 6.01 3.66 6.01c0 4.18 3.12 6.77 8.34 6.77z'/><path d='M12 10.18C12 6.01 14.87 2.88 20.34 2.88c0 4.18 -2.87 7.3 -8.34 7.3z'/><path d='M12 21.12V10.18M5.23 21.12h13.56'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.73C12 8.85 9.09 6.42 4.23 6.42c0 3.89 2.91 6.31 7.77 6.31z'/><path d='M12 10.3C12 6.42 14.67 3.5 19.77 3.5c0 3.89 -2.67 6.8 -7.77 6.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5V10.3M5.69 20.5h12.63' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 12.78C12 8.62 8.88 6.01 3.66 6.01c0 4.18 3.12 6.77 8.34 6.77z'/><path d='M12 10.18C12 6.01 14.87 2.88 20.34 2.88c0 4.18 -2.87 7.3 -8.34 7.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.78C12 8.62 8.88 6.01 3.66 6.01c0 4.18 3.12 6.77 8.34 6.77z'/><path d='M12 10.18C12 6.01 14.87 2.88 20.34 2.88c0 4.18 -2.87 7.3 -8.34 7.3z'/><path d='M12 21.12V10.18M5.23 21.12h13.56'/></g>", "color": "<g fill=\"#86efac\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.73C12 8.85 9.09 6.42 4.23 6.42c0 3.89 2.91 6.31 7.77 6.31z'/><path d='M12 10.3C12 6.42 14.67 3.5 19.77 3.5c0 3.89 -2.67 6.8 -7.77 6.8z'/></g><g fill=\"none\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5V10.3M5.69 20.5h12.63' stroke-width='1.5'/></g><g fill=\"#22c55e\" stroke=\"none\"><path d='M11.3 8Q11.4 7.6 11.6 7.2Q12.2 5.8 13.3 4.7Q14.4 3.6 16.1 3.1Q17.7 2.5 19.8 2.5Q20 2.5 20.2 2.6Q20.3 2.7 20.5 2.8Q20.6 2.9 20.7 3.1Q20.8 3.3 20.8 3.5Q20.8 5.2 20.2 6.6Q19.6 8 18.5 9.1Q17.3 10.2 15.7 10.7Q14.4 11.2 12.9 11.3Q12.7 10.4 12.4 9.7Q12 8.8 11.3 8Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
