<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.57 8.67a5.12 5.12 0 0 1 10.23 0z' transform='rotate(-30 16.69 8.67)'/><rect x='2.88' y='17.38' width='12.28' height='3.07' rx='1.54'/><circle cx='4.93' cy='10.21' r='1.79'/><path d='M9.02 17.38 5.84 11.85M6.46 9.19l7.68 -4.86'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.6 8.9a4.77 4.77 0 0 1 9.53 0z' transform='rotate(-30 16.37 8.9)'/><rect x='3.5' y='17.01' width='11.44' height='2.86' rx='1.43'/><circle cx='5.41' cy='10.33' r='1.67'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.22 17.01 6.26 11.86M6.84 9.38l7.15 -4.53' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.57 8.67a5.12 5.12 0 0 1 10.23 0z' transform='rotate(-30 16.69 8.67)'/><rect x='2.88' y='17.38' width='12.28' height='3.07' rx='1.54'/><circle cx='4.93' cy='10.21' r='1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.57 8.67a5.12 5.12 0 0 1 10.23 0z' transform='rotate(-30 16.69 8.67)'/><rect x='2.88' y='17.38' width='12.28' height='3.07' rx='1.54'/><circle cx='4.93' cy='10.21' r='1.79'/><path d='M9.02 17.38 5.84 11.85M6.46 9.19l7.68 -4.86'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.6 8.9a4.77 4.77 0 0 1 9.53 0z' transform='rotate(-30 16.37 8.9)'/><rect x='3.5' y='17.01' width='11.44' height='2.86' rx='1.43'/><circle cx='5.41' cy='10.33' r='1.67'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.22 17.01 6.26 11.86M6.84 9.38l7.15 -4.53' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
