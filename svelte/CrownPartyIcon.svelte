<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.42 9.7L8.32 13.15 12 7.87l3.68 5.28L19.58 9.7l-1.38 8.96a1.38 1.38 0 0 1 -1.38 1.15H7.18a1.38 1.38 0 0 1 -1.38 -1.15z'/><circle cx='4.42' cy='6.95' r='0.92' fill='currentColor'/><circle cx='12' cy='5.11' r='0.92' fill='currentColor'/><circle cx='19.58' cy='6.95' r='0.92' fill='currentColor'/><path d='M6.49 16.6h11.03'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 16.6h10.11' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.42 9.7L8.32 13.15 12 7.87l3.68 5.28L19.58 9.7l-1.38 8.96a1.38 1.38 0 0 1 -1.38 1.15H7.18a1.38 1.38 0 0 1 -1.38 -1.15z'/><circle cx='4.42' cy='6.95' r='1.15'/><circle cx='12' cy='5.11' r='1.15'/><circle cx='19.58' cy='6.95' r='1.15'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.42 9.7L8.32 13.15 12 7.87l3.68 5.28L19.58 9.7l-1.38 8.96a1.38 1.38 0 0 1 -1.38 1.15H7.18a1.38 1.38 0 0 1 -1.38 -1.15z'/><circle cx='4.42' cy='6.95' r='1.15'/><circle cx='12' cy='5.11' r='1.15'/><circle cx='19.58' cy='6.95' r='1.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.42 9.7L8.32 13.15 12 7.87l3.68 5.28L19.58 9.7l-1.38 8.96a1.38 1.38 0 0 1 -1.38 1.15H7.18a1.38 1.38 0 0 1 -1.38 -1.15z'/><circle cx='4.42' cy='6.95' r='0.92' fill='currentColor'/><circle cx='12' cy='5.11' r='0.92' fill='currentColor'/><circle cx='19.58' cy='6.95' r='0.92' fill='currentColor'/><path d='M6.49 16.6h11.03'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
