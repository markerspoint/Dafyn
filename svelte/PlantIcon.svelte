<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 13.98h10.25l-1.21 4.94a2.1 2.1 0 0 1 -2.03 1.58H10.24a2.1 2.1 0 0 1 -2.03 -1.58z'/><path d='M12.12 10.72C8.16 10.72 5.6 8.39 5.6 4.44c3.96 0 6.52 2.33 6.52 6.29z'/><path d='M12.12 9.33c0 -3.49 2.33 -5.82 6.29 -5.82 0 3.49 -2.33 5.82 -6.29 5.82z'/><path d='M12.12 13.98V9.33'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 13.98h10.25l-1.21 4.94a2.1 2.1 0 0 1 -2.03 1.58H10.24a2.1 2.1 0 0 1 -2.03 -1.58z'/><path d='M12.12 10.72C8.16 10.72 5.6 8.39 5.6 4.44c3.96 0 6.52 2.33 6.52 6.29z'/><path d='M12.12 9.33c0 -3.49 2.33 -5.82 6.29 -5.82 0 3.49 -2.33 5.82 -6.29 5.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.12 13.98v-3.26'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 13.98h10.25l-1.21 4.94a2.1 2.1 0 0 1 -2.03 1.58H10.24a2.1 2.1 0 0 1 -2.03 -1.58z'/><path d='M12.12 10.72C8.16 10.72 5.6 8.39 5.6 4.44c3.96 0 6.52 2.33 6.52 6.29z'/><path d='M12.12 9.33c0 -3.49 2.33 -5.82 6.29 -5.82 0 3.49 -2.33 5.82 -6.29 5.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 13.98h10.25l-1.21 4.94a2.1 2.1 0 0 1 -2.03 1.58H10.24a2.1 2.1 0 0 1 -2.03 -1.58z'/><path d='M12.12 10.72C8.16 10.72 5.6 8.39 5.6 4.44c3.96 0 6.52 2.33 6.52 6.29z'/><path d='M12.12 9.33c0 -3.49 2.33 -5.82 6.29 -5.82 0 3.49 -2.33 5.82 -6.29 5.82z'/><path d='M12.12 13.98V9.33'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
