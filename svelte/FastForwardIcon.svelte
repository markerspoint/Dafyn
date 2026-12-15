<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 6.18L10.7 10.85Q12.25 12 10.7 13.15L4.41 17.82Q2.88 18.97 2.88 17.03L2.88 6.97Q2.88 5.03 4.41 6.18z'/><path d='M14.06 6.18L20.35 10.85Q21.9 12 20.35 13.15L14.06 17.82Q12.52 18.97 12.52 17.03L12.52 6.97Q12.52 5.03 14.06 6.18z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.93 6.58L10.79 10.93Q12.23 12 10.79 13.07L4.93 17.42Q3.5 18.49 3.5 16.69L3.5 7.31Q3.5 5.51 4.93 6.58z'/><path d='M13.92 6.58L19.78 10.93Q21.22 12 19.78 13.07L13.92 17.42Q12.48 18.49 12.48 16.69L12.48 7.31Q12.48 5.51 13.92 6.58z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.41 6.18L10.7 10.85Q12.25 12 10.7 13.15L4.41 17.82Q2.88 18.97 2.88 17.03L2.88 6.97Q2.88 5.03 4.41 6.18z'/><path d='M14.06 6.18L20.35 10.85Q21.9 12 20.35 13.15L14.06 17.82Q12.52 18.97 12.52 17.03L12.52 6.97Q12.52 5.03 14.06 6.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 6.18L10.7 10.85Q12.25 12 10.7 13.15L4.41 17.82Q2.88 18.97 2.88 17.03L2.88 6.97Q2.88 5.03 4.41 6.18z'/><path d='M14.06 6.18L20.35 10.85Q21.9 12 20.35 13.15L14.06 17.82Q12.52 18.97 12.52 17.03L12.52 6.97Q12.52 5.03 14.06 6.18z'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.93 6.58L10.79 10.93Q12.23 12 10.79 13.07L4.93 17.42Q3.5 18.49 3.5 16.69L3.5 7.31Q3.5 5.51 4.93 6.58z'/><path d='M13.92 6.58L19.78 10.93Q21.22 12 19.78 13.07L13.92 17.42Q12.48 18.49 12.48 16.69L12.48 7.31Q12.48 5.51 13.92 6.58z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
