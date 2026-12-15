<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 6.03V5.11A1.38 1.38 0 0 1 10.62 3.73h6.43A1.38 1.38 0 0 1 18.43 5.11V10.16'/><path d='M5.57 10.16V7.41a1.38 1.38 0 0 1 1.38 -1.38h6.43A1.38 1.38 0 0 1 14.76 7.41v2.76'/><rect x='3.5' y='10.16' width='17' height='10.11' rx='2.76'/><path d='M7.18 15.22h4.14'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.76 10.16V7.41a1.38 1.38 0 0 0 -1.38 -1.38H9.24' stroke-width='1.5'/><path d='M6.03 10.16h11.95' stroke-width='1.5'/><path d='M7.18 15.22h4.14'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 6.03V5.11A1.38 1.38 0 0 1 10.62 3.73h6.43A1.38 1.38 0 0 1 18.43 5.11V10.16H9.24z'/><path d='M5.57 10.16V7.41a1.38 1.38 0 0 1 1.38 -1.38h6.43A1.38 1.38 0 0 1 14.76 7.41v2.76z'/><rect x='3.5' y='10.16' width='17' height='10.11' rx='2.76'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.24 6.03V5.11A1.38 1.38 0 0 1 10.62 3.73h6.43A1.38 1.38 0 0 1 18.43 5.11V10.16H9.24z'/><path d='M5.57 10.16V7.41a1.38 1.38 0 0 1 1.38 -1.38h6.43A1.38 1.38 0 0 1 14.76 7.41v2.76z'/><rect x='3.5' y='10.16' width='17' height='10.11' rx='2.76'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 6.03V5.11A1.38 1.38 0 0 1 10.62 3.73h6.43A1.38 1.38 0 0 1 18.43 5.11V10.16'/><path d='M5.57 10.16V7.41a1.38 1.38 0 0 1 1.38 -1.38h6.43A1.38 1.38 0 0 1 14.76 7.41v2.76'/><rect x='3.5' y='10.16' width='17' height='10.11' rx='2.76'/><path d='M7.18 15.22h4.14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
