<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='4.5' r='2.25'/><path d='M13.5 8.75 10.75 14'/><path d='M13.25 9.25 9.75 9.5 7 12.25M13.5 9.25l2.25 3h3M10.75 14l4 2.5-.75 4.5M10.75 14 9 17.75H4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='4.5' r='2.25'/><rect x='10.88' y='7.16' width='2.5' height='8.43' rx='1.25' transform='rotate(27.65 12.12 11.38)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 9.25 9.75 9.5 7 12.25M13.5 9.25l2.25 3h3M10.75 14l4 2.5-.75 4.5M10.75 14 9 17.75H4.5' stroke-width='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15' cy='4.5' r='2.25'/><rect x='10.88' y='7.16' width='2.5' height='8.43' rx='1.25' transform='rotate(27.65 12.12 11.38)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15' cy='4.5' r='2.25'/><path d='M13.5 8.75 10.75 14'/><path d='M13.25 9.25 9.75 9.5 7 12.25M13.5 9.25l2.25 3h3M10.75 14l4 2.5-.75 4.5M10.75 14 9 17.75H4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
