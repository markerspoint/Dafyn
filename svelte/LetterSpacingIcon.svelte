<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.44 13.52 12 2.88 16.56 13.52M9.06 9.97h5.88'/><path d='M3.88 18.59h16.22M6.68 16.06 3.88 18.59l2.79 2.53M17.32 16.06 20.12 18.59l-2.79 2.53'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 13.42 12 3.5 16.25 13.42M9.26 10.11h5.48' fill='none' stroke-width='3'/><path d='M7.28 15.78 4.21 18.14 7.28 20.5z'/><path d='M16.72 15.78l3.07 2.36L16.72 20.5z'/><path d='M6.33 18.14h11.33' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.44 13.52 12 2.88 16.56 13.52M9.06 9.97h5.88' fill='none' stroke-width='3'/><path d='M6.93 16.06 3.64 18.59 6.93 21.12z'/><path d='M17.07 16.06l3.3 2.53L17.07 21.12z'/><path d='M5.91 18.59h12.16' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.44 13.52 12 2.88 16.56 13.52M9.06 9.97h5.88'/><path d='M3.88 18.59h16.22M6.68 16.06 3.88 18.59l2.79 2.53M17.32 16.06 20.12 18.59l-2.79 2.53'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 13.42 12 3.5 16.25 13.42M9.26 10.11h5.48' fill='none' stroke-width='3'/><path d='M7.28 15.78 4.21 18.14 7.28 20.5z'/><path d='M16.72 15.78l3.07 2.36L16.72 20.5z'/><path d='M6.33 18.14h11.33' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
