<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.63' r='2.12'/><path d='M8.22 12.48a3.78 3.78 0 0 1 7.56 0'/><rect x='4.92' y='12.48' width='14.17' height='2.83' rx='1.42'/><path d='M7.28 15.31h9.44l-0.94 5.19H8.22z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='5.63' r='2.12'/><path d='M8.22 12.48a3.78 3.78 0 0 1 7.56 0z'/><rect x='4.92' y='12.48' width='14.17' height='2.83' rx='1.42'/><path d='M7.28 15.31h9.44l-0.94 5.19H8.22z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 15.31h8.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.63' r='2.12'/><path d='M8.22 12.48a3.78 3.78 0 0 1 7.56 0z'/><rect x='4.92' y='12.48' width='14.17' height='2.83' rx='1.42'/><path d='M7.28 15.31h9.44l-0.94 5.19H8.22z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5.63' r='2.12'/><path d='M8.22 12.48a3.78 3.78 0 0 1 7.56 0z'/><rect x='4.92' y='12.48' width='14.17' height='2.83' rx='1.42'/><path d='M7.28 15.31h9.44l-0.94 5.19H8.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.63' r='2.12'/><path d='M8.22 12.48a3.78 3.78 0 0 1 7.56 0'/><rect x='4.92' y='12.48' width='14.17' height='2.83' rx='1.42'/><path d='M7.28 15.31h9.44l-0.94 5.19H8.22z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
