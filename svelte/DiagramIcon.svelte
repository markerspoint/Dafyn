<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.87' cy='6.04' r='3.18'/><rect x='2.88' y='14.77' width='6.34' height='6.34' rx='2.11'/><path d='M17.69 13.72l3.44 3.7-3.44 3.7-3.44 -3.7z'/><path d='M10.02 8.69l-3.18 4.76M13.72 8.69l2.91 3.97'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.88' cy='6.45' r='2.96'/><rect x='3.5' y='14.58' width='5.91' height='5.91' rx='1.97'/><path d='M17.3 13.6l3.2 3.45-3.2 3.45-3.2 -3.45z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.16 8.92l-2.96 4.43M13.6 8.92l2.71 3.7' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='11.87' cy='6.04' r='3.18'/><rect x='2.88' y='14.77' width='6.34' height='6.34' rx='2.11'/><path d='M17.69 13.72l3.44 3.7-3.44 3.7-3.44 -3.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.87' cy='6.04' r='3.18'/><rect x='2.88' y='14.77' width='6.34' height='6.34' rx='2.11'/><path d='M17.69 13.72l3.44 3.7-3.44 3.7-3.44 -3.7z'/><path d='M10.02 8.69l-3.18 4.76M13.72 8.69l2.91 3.97'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.88' cy='6.45' r='2.96'/><rect x='3.5' y='14.58' width='5.91' height='5.91' rx='1.97'/><path d='M17.3 13.6l3.2 3.45-3.2 3.45-3.2 -3.45z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.16 8.92l-2.96 4.43M13.6 8.92l2.71 3.7' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
