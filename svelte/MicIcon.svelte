<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.88' width='7' height='11.5' rx='3.5'/><path d='M5.51 11.62a6.49 6.49 0 0 0 13 0M12 18.13v3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.74' y='3.5' width='6.52' height='10.71' rx='3.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 11.65a6.05 6.05 0 0 0 12.11 0M12 17.71v2.79' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.5' y='2.88' width='7' height='11.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.88' width='7' height='11.5' rx='3.5'/><path d='M5.51 11.62a6.49 6.49 0 0 0 13 0M12 18.13v3'/></g>", "color": "<g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.74' y='3.5' width='6.52' height='10.71' rx='3.26'/></g><g fill=\"none\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 11.65a6.05 6.05 0 0 0 12.11 0M12 17.71v2.79' stroke-width='1.5'/></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M12 2.5Q12.9 2.5 13.7 2.8Q14.4 3.2 15 3.7Q15.6 4.3 15.9 5.1Q16.3 5.9 16.3 6.8V11Q16.3 11.8 15.9 12.6Q15.6 13.4 15 14Q14.4 14.6 13.7 14.9Q12.9 15.2 12 15.2Q11.1 15.2 10.3 14.9Q9.6 14.6 9 14Q8.4 13.4 8.1 12.6Q7.7 11.8 7.7 11V6.8Q7.7 5.9 8.1 5.1Q8.4 4.3 9 3.7Q9.6 3.2 10.3 2.8Q11.1 2.5 12 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
