<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='6.75' height='6.49' rx='2.25'/><rect x='14.13' y='14.37' width='7' height='6.75' rx='2.25'/><path d='M9.62 6.12h5.5a2.5 2.5 0 0 1 2.5 2.5v3.75M15.37 10.12l2.25 2.25 2.25 -2.25'/><circle cx='6.27' cy='17.63' r='3.25'/><path d='M9.62 17.63h1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.29' height='6.05' rx='2.1'/><rect x='13.98' y='14.21' width='6.52' height='6.29' rx='2.1'/><circle cx='6.66' cy='17.24' r='3.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 6.52h5.12a2.33 2.33 0 0 1 2.33 2.33v3.49M15.14 10.25l2.1 2.1 2.1 -2.1'/><path d='M9.78 17.24h1.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='6.75' height='6.49' rx='2.25'/><rect x='14.13' y='14.37' width='7' height='6.75' rx='2.25'/><circle cx='6.27' cy='17.63' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='6.75' height='6.49' rx='2.25'/><rect x='14.13' y='14.37' width='7' height='6.75' rx='2.25'/><path d='M9.62 6.12h5.5a2.5 2.5 0 0 1 2.5 2.5v3.75M15.37 10.12l2.25 2.25 2.25 -2.25'/><circle cx='6.27' cy='17.63' r='3.25'/><path d='M9.62 17.63h1.5'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.29' height='6.05' rx='2.1'/><rect x='13.98' y='14.21' width='6.52' height='6.29' rx='2.1'/><circle cx='6.66' cy='17.24' r='3.03'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 6.52h5.12a2.33 2.33 0 0 1 2.33 2.33v3.49M15.14 10.25l2.1 2.1 2.1 -2.1'/><path d='M9.78 17.24h1.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
