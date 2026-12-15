<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='6.17' width='3.89' height='11.66' rx='1.7'/><rect x='8.35' y='6.9' width='12.14' height='3.4' rx='1.7'/><path d='M11.51 10.3l1.94 -3.4M15.4 10.3l1.94 -3.4'/><path d='M3.5 17.83h5.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.47' y='6.17' width='3.89' height='11.66' rx='1.7'/><rect x='8.35' y='6.9' width='12.14' height='3.4' rx='1.7'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.51 10.3l1.94 -3.4M15.4 10.3l1.94 -3.4' stroke-width='1.6'/><path d='M8.35 7.38v2.43' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='6.17' width='3.89' height='11.66' rx='1.7'/><rect x='8.35' y='6.9' width='12.14' height='3.4' rx='1.7'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.83h5.83'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.47' y='6.17' width='3.89' height='11.66' rx='1.7'/><rect x='8.35' y='6.9' width='12.14' height='3.4' rx='1.7'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='6.17' width='3.89' height='11.66' rx='1.7'/><rect x='8.35' y='6.9' width='12.14' height='3.4' rx='1.7'/><path d='M11.51 10.3l1.94 -3.4M15.4 10.3l1.94 -3.4'/><path d='M3.5 17.83h5.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
