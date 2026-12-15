<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.81' width='17' height='2.83' rx='1.42'/><rect x='3.5' y='13.42' width='17' height='2.83' rx='1.42'/><path d='M5.86 3.97v2.83M18.14 3.97v2.83M5.86 9.64v3.78M18.14 9.64v3.78M5.86 16.25v3.78M18.14 16.25v3.78'/><path d='M8.22 13.42l7.56 -3.78M8.22 20.03l7.56 -3.78'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.81' width='17' height='2.83' rx='1.42'/><rect x='3.5' y='13.42' width='17' height='2.83' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 3.97v2.83M18.14 3.97v2.83M5.86 9.64v3.78M18.14 9.64v3.78M5.86 16.25v3.78M18.14 16.25v3.78' stroke-width='1.5'/><path d='M8.22 13.42l7.56 -3.78M8.22 20.03l7.56 -3.78' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.81' width='17' height='2.83' rx='1.42'/><rect x='3.5' y='13.42' width='17' height='2.83' rx='1.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.81' width='17' height='2.83' rx='1.42'/><rect x='3.5' y='13.42' width='17' height='2.83' rx='1.42'/><path d='M5.86 3.97v2.83M18.14 3.97v2.83M5.86 9.64v3.78M18.14 9.64v3.78M5.86 16.25v3.78M18.14 16.25v3.78'/><path d='M8.22 13.42l7.56 -3.78M8.22 20.03l7.56 -3.78'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.81' width='17' height='2.83' rx='1.42'/><rect x='3.5' y='13.42' width='17' height='2.83' rx='1.42'/></g><g fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 3.97v2.83M18.14 3.97v2.83M5.86 9.64v3.78M18.14 9.64v3.78M5.86 16.25v3.78M18.14 16.25v3.78' stroke-width='1.5'/><path d='M8.22 13.42l7.56 -3.78M8.22 20.03l7.56 -3.78' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
