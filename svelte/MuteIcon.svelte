<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.43 8.88L5.74 8.88Q6.78 8.88 7.58 8.19L11.04 5.25Q12 4.44 12 5.69L12 18.31Q12 19.56 11.04 18.75L7.58 15.81Q6.78 15.12 5.74 15.12L4.43 15.12Q2.88 15.12 2.88 13.57L2.88 10.43Q2.88 8.88 4.43 8.88z'/><path d='M15.91 9.39l5.22 5.22M21.12 9.39l-5.22 5.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.95 9.09L6.17 9.09Q7.14 9.09 7.88 8.45L11.11 5.71Q12 4.96 12 6.12L12 17.88Q12 19.04 11.11 18.29L7.88 15.55Q7.14 14.91 6.17 14.91L4.95 14.91Q3.5 14.91 3.5 13.46L3.5 10.54Q3.5 9.09 4.95 9.09z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.64 9.57l4.86 4.86M20.5 9.57l-4.86 4.86' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.43 8.88L5.74 8.88Q6.78 8.88 7.58 8.19L11.04 5.25Q12 4.44 12 5.69L12 18.31Q12 19.56 11.04 18.75L7.58 15.81Q6.78 15.12 5.74 15.12L4.43 15.12Q2.88 15.12 2.88 13.57L2.88 10.43Q2.88 8.88 4.43 8.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.43 8.88L5.74 8.88Q6.78 8.88 7.58 8.19L11.04 5.25Q12 4.44 12 5.69L12 18.31Q12 19.56 11.04 18.75L7.58 15.81Q6.78 15.12 5.74 15.12L4.43 15.12Q2.88 15.12 2.88 13.57L2.88 10.43Q2.88 8.88 4.43 8.88z'/><path d='M15.91 9.39l5.22 5.22M21.12 9.39l-5.22 5.22'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.95 9.09L6.17 9.09Q7.14 9.09 7.88 8.45L11.11 5.71Q12 4.96 12 6.12L12 17.88Q12 19.04 11.11 18.29L7.88 15.55Q7.14 14.91 6.17 14.91L4.95 14.91Q3.5 14.91 3.5 13.46L3.5 10.54Q3.5 9.09 4.95 9.09z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.64 9.57l4.86 4.86M20.5 9.57l-4.86 4.86' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
