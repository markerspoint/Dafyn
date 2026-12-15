<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.97' y='3.5' width='8.03' height='12.28' rx='4.01'/><path d='M12 8.22h6.38a1.65 1.65 0 0 1 0 3.31H17.67v1.89h-2.6v-1.89H12'/><circle cx='7.99' cy='18.38' r='2.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M6.57 7.51h2.83M6.57 10.82h2.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.97' y='3.5' width='8.03' height='12.28' rx='4.01'/><path d='M12 8.22h6.38a1.65 1.65 0 0 1 0 3.31H17.67v1.89h-2.6v-1.89H12z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 7.51h2.83M6.57 10.82h2.83'/><path d='M12 8.22v3.31' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.97' y='3.5' width='8.03' height='12.28' rx='4.01'/><path d='M12 8.22h6.38a1.65 1.65 0 0 1 0 3.31H17.67v1.89h-2.6v-1.89H12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.99' cy='18.38' r='2.12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.97' y='3.5' width='8.03' height='12.28' rx='4.01'/><path d='M12 8.22h6.38a1.65 1.65 0 0 1 0 3.31H17.67v1.89h-2.6v-1.89H12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.97' y='3.5' width='8.03' height='12.28' rx='4.01'/><path d='M12 8.22h6.38a1.65 1.65 0 0 1 0 3.31H17.67v1.89h-2.6v-1.89H12'/><path d='M6.57 7.51h2.83M6.57 10.82h2.83'/><circle cx='7.99' cy='18.38' r='2.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
