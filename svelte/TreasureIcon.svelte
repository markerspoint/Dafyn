<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v7.75a2.74 2.74 0 0 1 -2.74 2.74h-10.03a2.74 2.74 0 0 1 -2.74 -2.74z'/><path d='M4.25 10.4h6.15M13.6 10.4h6.15'/><rect x='10.4' y='9.03' width='3.19' height='4.1' rx='0.91'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.4h15.5'/><rect x='10.4' y='9.03' width='3.19' height='4.1' rx='0.91' fill='black' stroke-width='4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v7.75a2.74 2.74 0 0 1 -2.74 2.74h-10.03a2.74 2.74 0 0 1 -2.74 -2.74z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.4' y='9.03' width='3.19' height='4.1' rx='0.91'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v7.75a2.74 2.74 0 0 1 -2.74 2.74h-10.03a2.74 2.74 0 0 1 -2.74 -2.74z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.03a4.56 4.56 0 0 1 4.56 -4.56h6.38a4.56 4.56 0 0 1 4.56 4.56v7.75a2.74 2.74 0 0 1 -2.74 2.74h-10.03a2.74 2.74 0 0 1 -2.74 -2.74z'/><path d='M4.25 10.4h6.15M13.6 10.4h6.15'/><rect x='10.4' y='9.03' width='3.19' height='4.1' rx='0.91'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
