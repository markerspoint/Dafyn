<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='3' y='14' width='5' height='6.5' rx='1.25'/><rect x='16' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='16' y='14' width='5' height='6.5' rx='1.25'/><rect x='9.5' y='8' width='5' height='8' rx='2'/><path d='M5.5 10v4M18.5 10v4M5.5 12h4M14.5 12h4'/><circle cx='12' cy='12' r='.5' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='3' y='14' width='5' height='6.5' rx='1.25'/><rect x='16' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='16' y='14' width='5' height='6.5' rx='1.25'/><rect x='9.5' y='8' width='5' height='8' rx='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 10v4M18.5 10v4M5.5 12h4M14.5 12h4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='3' y='14' width='5' height='6.5' rx='1.25'/><rect x='16' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='16' y='14' width='5' height='6.5' rx='1.25'/><rect x='9.5' y='8' width='5' height='8' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='3' y='14' width='5' height='6.5' rx='1.25'/><rect x='16' y='3.5' width='5' height='6.5' rx='1.25'/><rect x='16' y='14' width='5' height='6.5' rx='1.25'/><rect x='9.5' y='8' width='5' height='8' rx='2'/><path d='M5.5 10v4M18.5 10v4M5.5 12h4M14.5 12h4'/><circle cx='12' cy='12' r='.5' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
