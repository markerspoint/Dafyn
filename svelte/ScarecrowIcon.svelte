<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 6.95h8.27a0.69 0.69 0 0 0 0 -1.38h-2.07l-0.46 -2.07h-3.22l-0.46 2.07H7.86a0.69 0.69 0 0 0 0 1.38z'/><circle cx='12' cy='9.24' r='1.84'/><rect x='3.73' y='12.23' width='16.54' height='2.53' rx='1.26'/><path d='M9.47 14.76 8.78 18.66h6.43l-0.69 -3.91'/><path d='M12 18.66v1.84'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 6.95h7.35' stroke-width='1.4'/><path d='M4.65 12.23h14.7' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 6.95h8.27a0.69 0.69 0 0 0 0 -1.38h-2.07l-0.46 -2.07h-3.22l-0.46 2.07H7.86a0.69 0.69 0 0 0 0 1.38z'/><circle cx='12' cy='9.24' r='1.84'/><rect x='3.73' y='12.23' width='16.54' height='2.53' rx='1.26'/><path d='M9.47 14.76 8.78 18.66h6.43l-0.69 -3.91z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.66v1.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.86 6.95h8.27a0.69 0.69 0 0 0 0 -1.38h-2.07l-0.46 -2.07h-3.22l-0.46 2.07H7.86a0.69 0.69 0 0 0 0 1.38z'/><circle cx='12' cy='9.24' r='1.84'/><rect x='3.73' y='12.23' width='16.54' height='2.53' rx='1.26'/><path d='M9.47 14.76 8.78 18.66h6.43l-0.69 -3.91z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.86 6.95h8.27a0.69 0.69 0 0 0 0 -1.38h-2.07l-0.46 -2.07h-3.22l-0.46 2.07H7.86a0.69 0.69 0 0 0 0 1.38z'/><circle cx='12' cy='9.24' r='1.84'/><rect x='3.73' y='12.23' width='16.54' height='2.53' rx='1.26'/><path d='M9.47 14.76 8.78 18.66h6.43l-0.69 -3.91'/><path d='M12 18.66v1.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
