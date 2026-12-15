<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21 6.4 13.4a1.6 1.6 0 0 1 0-1.85L9.25 7h5.5l2.85 4.55a1.6 1.6 0 0 1 0 1.85z'/><rect x='8.5' y='2.75' width='7' height='2.5' rx='1.25'/><path d='M12 20.25v-5.5'/><circle cx='12' cy='12.75' r='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.75v-6' stroke-width='1.6'/><circle cx='12' cy='12.75' r='1.5' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21 6.4 13.4a1.6 1.6 0 0 1 0-1.85L9.25 7h5.5l2.85 4.55a1.6 1.6 0 0 1 0 1.85z'/><rect x='8.5' y='2.75' width='7' height='2.5' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 21 6.4 13.4a1.6 1.6 0 0 1 0-1.85L9.25 7h5.5l2.85 4.55a1.6 1.6 0 0 1 0 1.85z'/><rect x='8.5' y='2.75' width='7' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21 6.4 13.4a1.6 1.6 0 0 1 0-1.85L9.25 7h5.5l2.85 4.55a1.6 1.6 0 0 1 0 1.85z'/><rect x='8.5' y='2.75' width='7' height='2.5' rx='1.25'/><path d='M12 20.25v-5.5'/><circle cx='12' cy='12.75' r='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
