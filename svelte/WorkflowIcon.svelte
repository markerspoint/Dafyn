<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.29' height='6.05' rx='2.1'/><rect x='13.98' y='14.21' width='6.52' height='6.29' rx='2.1'/><path d='M9.78 6.52h5.12a2.33 2.33 0 0 1 2.33 2.33v3.49M15.14 10.25l2.1 2.1 2.1 -2.1'/><circle cx='6.66' cy='17.24' r='3.03'/><path d='M9.78 17.24h1.4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.29' height='6.05' rx='2.1'/><rect x='13.98' y='14.21' width='6.52' height='6.29' rx='2.1'/><circle cx='6.66' cy='17.24' r='3.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 6.52h5.12a2.33 2.33 0 0 1 2.33 2.33v3.49M15.14 10.25l2.1 2.1 2.1 -2.1'/><path d='M9.78 17.24h1.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='6.29' height='6.05' rx='2.1'/><rect x='13.98' y='14.21' width='6.52' height='6.29' rx='2.1'/><circle cx='6.66' cy='17.24' r='3.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.29' height='6.05' rx='2.1'/><rect x='13.98' y='14.21' width='6.52' height='6.29' rx='2.1'/><path d='M9.78 6.52h5.12a2.33 2.33 0 0 1 2.33 2.33v3.49M15.14 10.25l2.1 2.1 2.1 -2.1'/><circle cx='6.66' cy='17.24' r='3.03'/><path d='M9.78 17.24h1.4'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.29' height='6.05' rx='2.1'/><rect x='13.98' y='14.21' width='6.52' height='6.29' rx='2.1'/><circle cx='6.66' cy='17.24' r='3.03'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.78 6.52h5.12a2.33 2.33 0 0 1 2.33 2.33v3.49M15.14 10.25l2.1 2.1 2.1 -2.1'/><path d='M9.78 17.24h1.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
