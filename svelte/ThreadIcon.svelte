<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='2.99' rx='1.38'/><rect x='5.57' y='17.51' width='12.86' height='2.99' rx='1.38'/><path d='M7.41 6.49v11.03M16.59 6.49v11.03'/><path d='M7.41 10.62l9.19 -1.84M7.41 14.76l9.19 -1.84'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.57' y='3.5' width='12.86' height='2.99' rx='1.38'/><rect x='5.57' y='17.51' width='12.86' height='2.99' rx='1.38'/><rect x='7.41' y='6.49' width='9.19' height='11.03' rx='0'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.65 6.49h14.7M4.65 17.51h14.7' stroke-width='1.5'/><path d='M7.41 10.62l9.19 -1.84M7.41 14.76l9.19 -1.84' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='2.99' rx='1.38'/><rect x='5.57' y='17.51' width='12.86' height='2.99' rx='1.38'/><rect x='7.41' y='6.49' width='9.19' height='11.03' rx='0'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.57' y='3.5' width='12.86' height='2.99' rx='1.38'/><rect x='5.57' y='17.51' width='12.86' height='2.99' rx='1.38'/><rect x='7.41' y='6.49' width='9.19' height='11.03' rx='0'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='2.99' rx='1.38'/><rect x='5.57' y='17.51' width='12.86' height='2.99' rx='1.38'/><path d='M7.41 6.49v11.03M16.59 6.49v11.03'/><path d='M7.41 10.62l9.19 -1.84M7.41 14.76l9.19 -1.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
