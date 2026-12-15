<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.6' y='3.5' width='6.8' height='5.83' rx='1.7'/><path d='M12 9.33v3.4M5.2 17.1v-2.67a1.7 1.7 0 0 1 1.7 -1.7h10.2A1.7 1.7 0 0 1 18.8 14.43V17.1M12 12.73V17.1'/><circle cx='5.2' cy='18.8' r='1.7'/><circle cx='12' cy='18.8' r='1.7'/><circle cx='18.8' cy='18.8' r='1.7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.98v1.7' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.6' y='3.5' width='6.8' height='5.83' rx='1.7'/><circle cx='5.2' cy='18.8' r='1.7'/><circle cx='12' cy='18.8' r='1.7'/><circle cx='18.8' cy='18.8' r='1.7'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.33v3.4M5.2 17.1v-2.67a1.7 1.7 0 0 1 1.7 -1.7h10.2A1.7 1.7 0 0 1 18.8 14.43V17.1M12 12.73V17.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.6' y='3.5' width='6.8' height='5.83' rx='1.7'/><circle cx='5.2' cy='18.8' r='1.7'/><circle cx='12' cy='18.8' r='1.7'/><circle cx='18.8' cy='18.8' r='1.7'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.6' y='3.5' width='6.8' height='5.83' rx='1.7'/><path d='M12 9.33v3.4M5.2 17.1v-2.67a1.7 1.7 0 0 1 1.7 -1.7h10.2A1.7 1.7 0 0 1 18.8 14.43V17.1M12 12.73V17.1'/><circle cx='5.2' cy='18.8' r='1.7'/><circle cx='12' cy='18.8' r='1.7'/><circle cx='18.8' cy='18.8' r='1.7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
