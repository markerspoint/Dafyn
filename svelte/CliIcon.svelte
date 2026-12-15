<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 5.83 10.39 12l-6.44 6.17'/><path d='M13.34 18.17h6.71'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 6.25 10.5 12l-6 5.75' fill='none' stroke-width='3'/><path d='M13.25 17.75h6.25' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.95 5.83 10.39 12l-6.44 6.17' fill='none' stroke-width='3'/><path d='M13.34 18.17h6.71' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 5.83 10.39 12l-6.44 6.17'/><path d='M13.34 18.17h6.71'/></g>", "color": "<g fill=\"#93c5fd\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 6.25 10.5 12l-6 5.75' fill='none' stroke-width='3'/><path d='M13.25 17.75h6.25' fill='none' stroke-width='3'/></g><g fill=\"#3b82f6\" stroke=\"none\"><path d='M5.5 5.2 11.5 10.9Q11.8 11.1 11.9 11.4Q12 11.7 12 12Q12 12.3 11.9 12.5Q11.8 12.8 11.6 13Q11.6 13.1 11.5 13.1L5.5 18.8Q5.3 19 5 19.1Q4.8 19.3 4.5 19.2Q4.2 19.2 3.9 19.1Q3.6 19 3.4 18.8Q3.2 18.6 3.1 18.3Q3 18 3 17.7Q3 17.4 3.1 17.1Q3.2 16.9 3.5 16.7L8.3 12L3.5 7.3Q3.2 7.1 3.1 6.9Q3 6.6 3 6.3Q3 6 3.1 5.7Q3.2 5.4 3.4 5.2Q3.6 5 3.9 4.9Q4.2 4.8 4.5 4.8Q4.8 4.7 5 4.9Q5.3 5 5.5 5.2Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
