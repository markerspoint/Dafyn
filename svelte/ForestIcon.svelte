<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.99 7.37 2.88 16.63h8.22z'/><path d='M15.98 3.26l-5.14 13.37h10.28z'/><path d='M6.99 16.63v4.11M15.98 16.63v4.11'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 7.69 3.5 16.31h7.66z'/><path d='M15.71 3.86l-4.79 12.45h9.58z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 16.31v3.83M15.71 16.31v3.83' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.99 7.37 2.88 16.63h8.22z'/><path d='M15.98 3.26l-5.14 13.37h10.28z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.99 7.37 2.88 16.63h8.22z'/><path d='M15.98 3.26l-5.14 13.37h10.28z'/><path d='M6.99 16.63v4.11M15.98 16.63v4.11'/></g>", "color": "<g fill=\"#86efac\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 7.69 3.5 16.31h7.66z'/><path d='M15.71 3.86l-4.79 12.45h9.58z'/></g><g fill=\"none\" stroke=\"#86efac\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 16.31v3.83M15.71 16.31v3.83' stroke-width='1.5'/></g><g fill=\"#22c55e\" stroke=\"none\"><path d='M14.8 3.5Q14.9 3.1 15.4 2.9Q15.5 2.9 15.7 2.9Q15.9 2.9 16.1 2.9Q16.3 3 16.4 3.2Q16.6 3.3 16.6 3.5L21.4 16Q21.5 16.1 21.5 16.3Q21.5 16.5 21.4 16.7Q21.3 16.9 21.2 17Q21.1 17.2 20.9 17.2Q20.7 17.3 20.5 17.3H11.2Q11.4 17.3 11.5 17.2Q11.7 17.2 11.9 17Q12 16.9 12.1 16.7Q12.2 16.5 12.2 16.3Q12.2 16.1 12.1 15.9L11 13.4Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
