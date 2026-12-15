<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5' r='2.75'/><rect x='8.5' y='10' width='7' height='7' rx='3.25'/><path d='M8.5 12.5 6.5 16.25'/><path d='M15.5 12.5 17.5 16.25'/><path d='M10.5 17 10.5 21'/><path d='M13.5 17 13.5 21'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.25v4.5' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5' r='2.75'/><rect x='8.5' y='10' width='7' height='7' rx='3.25'/><path d='M7.84 12.15L5.84 15.9A0.75 0.75 0 0 0 7.16 16.6L9.16 12.85A0.75 0.75 0 0 0 7.84 12.15z'/><path d='M14.84 12.85L16.84 16.6A0.75 0.75 0 0 0 18.16 15.9L16.16 12.15A0.75 0.75 0 0 0 14.84 12.85z'/><path d='M9.75 17L9.75 21A0.75 0.75 0 0 0 11.25 21L11.25 17A0.75 0.75 0 0 0 9.75 17z'/><path d='M12.75 17L12.75 21A0.75 0.75 0 0 0 14.25 21L14.25 17A0.75 0.75 0 0 0 12.75 17z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5' r='2.75'/><rect x='8.5' y='10' width='7' height='7' rx='3.25'/><path d='M7.84 12.15L5.84 15.9A0.75 0.75 0 0 0 7.16 16.6L9.16 12.85A0.75 0.75 0 0 0 7.84 12.15z'/><path d='M14.84 12.85L16.84 16.6A0.75 0.75 0 0 0 18.16 15.9L16.16 12.15A0.75 0.75 0 0 0 14.84 12.85z'/><path d='M9.75 17L9.75 21A0.75 0.75 0 0 0 11.25 21L11.25 17A0.75 0.75 0 0 0 9.75 17z'/><path d='M12.75 17L12.75 21A0.75 0.75 0 0 0 14.25 21L14.25 17A0.75 0.75 0 0 0 12.75 17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5' r='2.75'/><rect x='8.5' y='10' width='7' height='7' rx='3.25'/><path d='M8.5 12.5 6.5 16.25'/><path d='M15.5 12.5 17.5 16.25'/><path d='M10.5 17 10.5 21'/><path d='M13.5 17 13.5 21'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
