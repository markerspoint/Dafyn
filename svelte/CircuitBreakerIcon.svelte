<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4' width='17' height='16' rx='4.5'/><rect x='6.5' y='7.5' width='4.5' height='9' rx='2.25'/><rect x='13' y='7.5' width='4.5' height='9' rx='2.25'/><circle cx='8.75' cy='9.75' r='.6' fill='currentColor'/><circle cx='15.25' cy='14.25' r='.6' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='7.5' width='4.5' height='9' rx='2.25' fill='black' stroke-width='1.5'/><rect x='13' y='7.5' width='4.5' height='9' rx='2.25' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4' width='17' height='16' rx='4.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='9.75' r='.6'/><circle cx='15.25' cy='14.25' r='.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3.5' y='4' width='17' height='16' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4' width='17' height='16' rx='4.5'/><rect x='6.5' y='7.5' width='4.5' height='9' rx='2.25'/><rect x='13' y='7.5' width='4.5' height='9' rx='2.25'/><circle cx='8.75' cy='9.75' r='.6' fill='currentColor'/><circle cx='15.25' cy='14.25' r='.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
