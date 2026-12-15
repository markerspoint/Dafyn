<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.68' y='4.25' width='14.64' height='3.23' rx='1.61'/><rect x='4.68' y='16.52' width='14.64' height='3.23' rx='1.61'/><path d='M6.62 7.48v9.04M17.38 7.48v9.04'/><path d='M12 9.63v2.8'/><circle cx='12' cy='14.58' r='0.95' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.97 7.48h12.06M5.97 16.52h12.06' stroke-width='1.4'/><path d='M12 9.63v2.8' stroke-width='2.2'/><circle cx='12' cy='14.58' r='1.12' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.68' y='4.25' width='14.64' height='3.23' rx='1.61'/><rect x='4.68' y='16.52' width='14.64' height='3.23' rx='1.61'/><rect x='6.4' y='6.83' width='11.19' height='10.33' rx='0.43'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.68' y='4.25' width='14.64' height='3.23' rx='1.61'/><rect x='4.68' y='16.52' width='14.64' height='3.23' rx='1.61'/><rect x='6.4' y='6.83' width='11.19' height='10.33' rx='0.43'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.68' y='4.25' width='14.64' height='3.23' rx='1.61'/><rect x='4.68' y='16.52' width='14.64' height='3.23' rx='1.61'/><path d='M6.62 7.48v9.04M17.38 7.48v9.04'/><path d='M12 9.63v2.8'/><circle cx='12' cy='14.58' r='0.95' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
