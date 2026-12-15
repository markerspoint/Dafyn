<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.41 8.86 9.21 11.42 12 7.46l2.79 3.96 2.79 -2.56-1.4 8.15h-8.38z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/><circle cx='5.95' cy='7' r='1.4'/><circle cx='12' cy='4.9' r='1.4'/><circle cx='18.05' cy='7' r='1.4'/><path d='M8.51 14.22h6.99'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.81 17.01h8.38' stroke-width='1.5'/><path d='M8.51 14.22h6.99' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.41 8.86 9.21 11.42 12 7.46l2.79 3.96 2.79 -2.56-1.4 8.15h-8.38z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/><circle cx='5.95' cy='7' r='1.4'/><circle cx='12' cy='4.9' r='1.4'/><circle cx='18.05' cy='7' r='1.4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.41 8.86 9.21 11.42 12 7.46l2.79 3.96 2.79 -2.56-1.4 8.15h-8.38z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/><circle cx='5.95' cy='7' r='1.4'/><circle cx='12' cy='4.9' r='1.4'/><circle cx='18.05' cy='7' r='1.4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.41 8.86 9.21 11.42 12 7.46l2.79 3.96 2.79 -2.56-1.4 8.15h-8.38z'/><rect x='5.95' y='17.01' width='12.11' height='3.49' rx='1.75'/><circle cx='5.95' cy='7' r='1.4'/><circle cx='12' cy='4.9' r='1.4'/><circle cx='18.05' cy='7' r='1.4'/><path d='M8.51 14.22h6.99'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
