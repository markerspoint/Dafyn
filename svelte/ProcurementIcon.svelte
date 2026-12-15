<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.18 10.08V6.68a3.17 3.17 0 0 0 -3.17 -3.17H7.02a3.17 3.17 0 0 0 -3.17 3.17v8.16a3.17 3.17 0 0 0 3.17 3.17h2.72'/><path d='M7.02 7.58h4.99M7.02 10.98h2.72'/><rect x='12' y='12.34' width='8.16' height='8.16' rx='2.27'/><path d='M16.08 12.34v2.72'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.42' y='10.76' width='11.33' height='11.33' rx='3.63' stroke-width='1.5'/><path d='M7.02 7.58h4.99M7.02 10.98h2.72' stroke-width='1.8'/><path d='M16.08 12.34v2.72' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.18 10.08V6.68a3.17 3.17 0 0 0 -3.17 -3.17H7.02a3.17 3.17 0 0 0 -3.17 3.17v8.16a3.17 3.17 0 0 0 3.17 3.17h2.72V11.89a1.81 1.81 0 0 1 1.81 -1.81z'/><rect x='12' y='12.34' width='8.16' height='8.16' rx='2.27'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.18 10.08V6.68a3.17 3.17 0 0 0 -3.17 -3.17H7.02a3.17 3.17 0 0 0 -3.17 3.17v8.16a3.17 3.17 0 0 0 3.17 3.17h2.72V11.89a1.81 1.81 0 0 1 1.81 -1.81z'/><rect x='12' y='12.34' width='8.16' height='8.16' rx='2.27'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.18 10.08V6.68a3.17 3.17 0 0 0 -3.17 -3.17H7.02a3.17 3.17 0 0 0 -3.17 3.17v8.16a3.17 3.17 0 0 0 3.17 3.17h2.72'/><path d='M7.02 7.58h4.99M7.02 10.98h2.72'/><rect x='12' y='12.34' width='8.16' height='8.16' rx='2.27'/><path d='M16.08 12.34v2.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
