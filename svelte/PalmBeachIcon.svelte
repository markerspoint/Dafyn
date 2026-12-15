<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.99C10.8 4.29 6.5 2.89 3.5 4.99 6.5 4.89 9.6 6.29 12 7.99z'/><path d='M12 7.99c1.2 -3.7 5.5 -5.1 8.5 -3-3 -0.1 -6.1 1.3 -8.5 3z'/><path d='M12 7.99c-3.3 -0.6 -6.6 1.2 -7.5 4.75 2.4 -2 4.6 -3.4 7.5 -4.75z'/><path d='M12 7.99c3.3 -0.6 6.6 1.2 7.5 4.75-2.4 -2 -4.6 -3.4 -7.5 -4.75z'/><path d='M12 8.49c1 3.5 1 7.5 0 11.5M3.5 19.99h17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.99C10.8 4.29 6.5 2.89 3.5 4.99 6.5 4.89 9.6 6.29 12 7.99z'/><path d='M12 7.99c1.2 -3.7 5.5 -5.1 8.5 -3-3 -0.1 -6.1 1.3 -8.5 3z'/><path d='M12 7.99c-3.3 -0.6 -6.6 1.2 -7.5 4.75 2.4 -2 4.6 -3.4 7.5 -4.75z'/><path d='M12 7.99c3.3 -0.6 6.6 1.2 7.5 4.75-2.4 -2 -4.6 -3.4 -7.5 -4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.49c1 3.5 1 7.5 0 11.5M3.5 19.99h17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7.99C10.8 4.29 6.5 2.89 3.5 4.99 6.5 4.89 9.6 6.29 12 7.99z'/><path d='M12 7.99c1.2 -3.7 5.5 -5.1 8.5 -3-3 -0.1 -6.1 1.3 -8.5 3z'/><path d='M12 7.99c-3.3 -0.6 -6.6 1.2 -7.5 4.75 2.4 -2 4.6 -3.4 7.5 -4.75z'/><path d='M12 7.99c3.3 -0.6 6.6 1.2 7.5 4.75-2.4 -2 -4.6 -3.4 -7.5 -4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.99C10.8 4.29 6.5 2.89 3.5 4.99 6.5 4.89 9.6 6.29 12 7.99z'/><path d='M12 7.99c1.2 -3.7 5.5 -5.1 8.5 -3-3 -0.1 -6.1 1.3 -8.5 3z'/><path d='M12 7.99c-3.3 -0.6 -6.6 1.2 -7.5 4.75 2.4 -2 4.6 -3.4 7.5 -4.75z'/><path d='M12 7.99c3.3 -0.6 6.6 1.2 7.5 4.75-2.4 -2 -4.6 -3.4 -7.5 -4.75z'/><path d='M12 8.49c1 3.5 1 7.5 0 11.5M3.5 19.99h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
