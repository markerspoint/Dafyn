<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3' width='7' height='6' rx='1.75'/><path d='M12 9v3.5M5 17v-2.75a1.75 1.75 0 0 1 1.75-1.75h10.5A1.75 1.75 0 0 1 19 14.25V17M12 12.5V17'/><circle cx='5' cy='18.75' r='1.75'/><circle cx='12' cy='18.75' r='1.75'/><circle cx='19' cy='18.75' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v1.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3' width='7' height='6' rx='1.75'/><circle cx='5' cy='18.75' r='1.75'/><circle cx='12' cy='18.75' r='1.75'/><circle cx='19' cy='18.75' r='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9v3.5M5 17v-2.75a1.75 1.75 0 0 1 1.75-1.75h10.5A1.75 1.75 0 0 1 19 14.25V17M12 12.5V17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.5' y='3' width='7' height='6' rx='1.75'/><circle cx='5' cy='18.75' r='1.75'/><circle cx='12' cy='18.75' r='1.75'/><circle cx='19' cy='18.75' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='3' width='7' height='6' rx='1.75'/><path d='M12 9v3.5M5 17v-2.75a1.75 1.75 0 0 1 1.75-1.75h10.5A1.75 1.75 0 0 1 19 14.25V17M12 12.5V17'/><circle cx='5' cy='18.75' r='1.75'/><circle cx='12' cy='18.75' r='1.75'/><circle cx='19' cy='18.75' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
