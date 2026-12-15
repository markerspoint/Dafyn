<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/><path d='M12.46 6.66A6.93 6.93 0 1 1 5.72 10.66'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.46 6.66A6.93 6.93 0 1 1 5.72 10.66'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/><path d='M12.46 6.66A6.93 6.93 0 1 1 5.72 10.66'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.06 6.18Q7.38 6.66 8.06 7.14L11.56 9.64Q12.23 10.12 12.23 9.29L12.23 4.02Q12.23 3.19 11.56 3.67Z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.46 6.66A6.93 6.93 0 1 1 5.72 10.66'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
