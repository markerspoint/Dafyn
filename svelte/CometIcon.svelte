<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.37 4.55C9.73 8.53 6.38 14.27 3.5 20.5 9.73 17.62 15.47 13.31 19.45 9.63'/><circle cx='16.91' cy='7.09' r='3.59'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M14.37 4.55C9.73 8.53 6.38 14.27 3.5 20.5 9.73 17.62 15.47 13.31 19.45 9.63z'/><circle cx='16.91' cy='7.09' r='3.59'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.91' cy='7.09' r='3.59' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.37 4.55C9.73 8.53 6.38 14.27 3.5 20.5 9.73 17.62 15.47 13.31 19.45 9.63z'/><circle cx='16.91' cy='7.09' r='3.59'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.91' cy='7.09' r='3.59'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M14.37 4.55C9.73 8.53 6.38 14.27 3.5 20.5 9.73 17.62 15.47 13.31 19.45 9.63z'/><circle cx='16.91' cy='7.09' r='3.59'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.37 4.55C9.73 8.53 6.38 14.27 3.5 20.5 9.73 17.62 15.47 13.31 19.45 9.63'/><circle cx='16.91' cy='7.09' r='3.59'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
