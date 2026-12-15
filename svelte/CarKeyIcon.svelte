<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='8.5' height='13' rx='4.25'/><path d='M12 8h6.75a1.75 1.75 0 0 1 0 3.5H18v2h-2.75v-2H12'/><path d='M6.25 7.25h3M6.25 10.75h3'/><circle cx='7.75' cy='18.75' r='2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 7.25h3M6.25 10.75h3'/><path d='M12 8v3.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='8.5' height='13' rx='4.25'/><path d='M12 8h6.75a1.75 1.75 0 0 1 0 3.5H18v2h-2.75v-2H12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.75' cy='18.75' r='2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3' width='8.5' height='13' rx='4.25'/><path d='M12 8h6.75a1.75 1.75 0 0 1 0 3.5H18v2h-2.75v-2H12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='8.5' height='13' rx='4.25'/><path d='M12 8h6.75a1.75 1.75 0 0 1 0 3.5H18v2h-2.75v-2H12'/><path d='M6.25 7.25h3M6.25 10.75h3'/><circle cx='7.75' cy='18.75' r='2.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
