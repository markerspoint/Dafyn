<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.5' r='2.5'/><path d='M7.5 13c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4z'/><rect x='8.5' y='13' width='7' height='5' rx='0.75'/><rect x='6' y='18' width='12' height='2.5' rx='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 13h8M6 18h12' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.5' r='2.5'/><path d='M7.5 13c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4z'/><rect x='8.5' y='13' width='7' height='5' rx='0.75'/><rect x='6' y='18' width='12' height='2.5' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='5.5' r='2.5'/><path d='M7.5 13c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4z'/><rect x='8.5' y='13' width='7' height='5' rx='0.75'/><rect x='6' y='18' width='12' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.5' r='2.5'/><path d='M7.5 13c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4z'/><rect x='8.5' y='13' width='7' height='5' rx='0.75'/><rect x='6' y='18' width='12' height='2.5' rx='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
