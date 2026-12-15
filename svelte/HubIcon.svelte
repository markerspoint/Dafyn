<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.31'/><circle cx='5.39' cy='5.39' r='1.89'/><circle cx='18.61' cy='5.39' r='1.89'/><circle cx='5.39' cy='18.61' r='1.89'/><circle cx='18.61' cy='18.61' r='1.89'/><path d='M9.64 9.64 6.81 6.81M14.36 9.64l2.83 -2.83M9.64 14.36l-2.83 2.83M14.36 14.36l2.83 2.83'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.04' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.31'/><circle cx='5.39' cy='5.39' r='1.89'/><circle cx='18.61' cy='5.39' r='1.89'/><circle cx='5.39' cy='18.61' r='1.89'/><circle cx='18.61' cy='18.61' r='1.89'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.64 9.64 6.81 6.81M14.36 9.64l2.83 -2.83M9.64 14.36l-2.83 2.83M14.36 14.36l2.83 2.83'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='3.31'/><circle cx='5.39' cy='5.39' r='1.89'/><circle cx='18.61' cy='5.39' r='1.89'/><circle cx='5.39' cy='18.61' r='1.89'/><circle cx='18.61' cy='18.61' r='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.31'/><circle cx='5.39' cy='5.39' r='1.89'/><circle cx='18.61' cy='5.39' r='1.89'/><circle cx='5.39' cy='18.61' r='1.89'/><circle cx='18.61' cy='18.61' r='1.89'/><path d='M9.64 9.64 6.81 6.81M14.36 9.64l2.83 -2.83M9.64 14.36l-2.83 2.83M14.36 14.36l2.83 2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
