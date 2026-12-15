<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.54' y='2.88' width='6.9' height='11.35' rx='3.46'/><path d='M5.59 11.26a6.41 6.41 0 0 0 12.83 0M12 17.67v3.46M9.04 21.12h5.91'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.78' y='3.5' width='6.43' height='10.57' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 11.31a5.97 5.97 0 0 0 11.95 0M12 17.28v3.22M9.24 20.5h5.51' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.54' y='2.88' width='6.9' height='11.35' rx='3.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.54' y='2.88' width='6.9' height='11.35' rx='3.46'/><path d='M5.59 11.26a6.41 6.41 0 0 0 12.83 0M12 17.67v3.46M9.04 21.12h5.91'/></g>", "color": "<g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.78' y='3.5' width='6.43' height='10.57' rx='3.22'/></g><g fill=\"none\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 11.31a5.97 5.97 0 0 0 11.95 0M12 17.28v3.22M9.24 20.5h5.51' stroke-width='1.5'/></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M12 2.5Q12.9 2.5 13.6 2.8Q14.4 3.2 15 3.7Q15.6 4.3 15.9 5.1Q16.2 5.9 16.2 6.7V10.8Q16.2 11.7 15.9 12.5Q15.6 13.2 15 13.8Q14.4 14.4 13.6 14.7Q12.9 15.1 12 15.1Q11.1 15.1 10.4 14.7Q9.6 14.4 9 13.8Q8.4 13.2 8.1 12.5Q7.8 11.7 7.8 10.8V6.7Q7.8 5.9 8.1 5.1Q8.4 4.3 9 3.7Q9.6 3.2 10.4 2.8Q11.1 2.5 12 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
