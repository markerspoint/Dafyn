<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='17' height='3.75' rx='1.875'/><rect x='3.5' y='17.25' width='17' height='3.75' rx='1.875'/><path d='M5.75 6.75v10.5M18.25 6.75v10.5'/><path d='M12 9.25v3.25'/><circle cx='12' cy='15' r='1.1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 6.75h14M5 17.25h14' stroke-width='1.4'/><path d='M12 9.25v3.25' stroke-width='2.2'/><circle cx='12' cy='15' r='1.3' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='17' height='3.75' rx='1.875'/><rect x='3.5' y='17.25' width='17' height='3.75' rx='1.875'/><rect x='5.5' y='6' width='13' height='12' rx='.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3' width='17' height='3.75' rx='1.875'/><rect x='3.5' y='17.25' width='17' height='3.75' rx='1.875'/><rect x='5.5' y='6' width='13' height='12' rx='.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='17' height='3.75' rx='1.875'/><rect x='3.5' y='17.25' width='17' height='3.75' rx='1.875'/><path d='M5.75 6.75v10.5M18.25 6.75v10.5'/><path d='M12 9.25v3.25'/><circle cx='12' cy='15' r='1.1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
