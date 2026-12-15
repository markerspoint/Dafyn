<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88v12.08M7.17 10.12 12 14.95l4.83 -4.83'/><path d='M3.14 14.68v2.15a4.29 4.29 0 0 0 4.29 4.29h9.12a4.29 4.29 0 0 0 4.29 -4.29v-2.15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 10.25h9L12 14.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v8'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.17 10.12h9.66L12 14.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.88v12.08M7.17 10.12 12 14.95l4.83 -4.83'/><path d='M3.14 14.68v2.15a4.29 4.29 0 0 0 4.29 4.29h9.12a4.29 4.29 0 0 0 4.29 -4.29v-2.15'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 10.25h9L12 14.75z'/></g><g fill=\"none\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v8'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M7.5 9.2H11V3.5Q11 3.3 11.1 3.1Q11.2 2.9 11.3 2.8Q11.4 2.7 11.6 2.6Q11.8 2.5 12 2.5Q12.2 2.5 12.4 2.6Q12.6 2.7 12.7 2.8Q12.8 2.9 12.9 3.1Q13 3.3 13 3.5V9.2H16.5Q16.7 9.2 16.9 9.3Q17.1 9.4 17.2 9.5Q17.3 9.7 17.4 9.9Q17.5 10.1 17.5 10.2Q17.5 10.7 17.2 11L12.7 15.5Q12.6 15.6 12.4 15.7Q12.2 15.7 12 15.7Q11.8 15.7 11.6 15.7Q11.4 15.6 11.3 15.5L6.8 11Q6.7 10.8 6.6 10.6Q6.5 10.4 6.5 10.2Q6.5 10.1 6.6 9.9Q6.7 9.7 6.8 9.5Q7.1 9.2 7.5 9.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
