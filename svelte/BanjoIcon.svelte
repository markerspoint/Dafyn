<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.58' cy='16.73' r='5.03' transform='rotate(45 11.58 12.42)'/><circle cx='11.58' cy='16.73' r='2.64' transform='rotate(45 11.58 12.42)'/><rect x='10.38' y='0.44' width='2.4' height='3.83' rx='0.96' transform='rotate(45 11.58 12.42)'/><path d='M11.58 11.7V4.27' transform='rotate(45 11.58 12.42)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.58' cy='16.73' r='2.64' stroke-width='1.6' transform='rotate(45 11.58 12.42)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.58' cy='16.73' r='5.03' transform='rotate(45 11.58 12.42)'/><rect x='10.38' y='0.44' width='2.4' height='3.83' rx='0.96' transform='rotate(45 11.58 12.42)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.58 11.7V4.27' transform='rotate(45 11.58 12.42)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='11.58' cy='16.73' r='5.03' transform='rotate(45 11.58 12.42)'/><rect x='10.38' y='0.44' width='2.4' height='3.83' rx='0.96' transform='rotate(45 11.58 12.42)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.58' cy='16.73' r='5.03' transform='rotate(45 11.58 12.42)'/><circle cx='11.58' cy='16.73' r='2.64' transform='rotate(45 11.58 12.42)'/><rect x='10.38' y='0.44' width='2.4' height='3.83' rx='0.96' transform='rotate(45 11.58 12.42)'/><path d='M11.58 11.7V4.27' transform='rotate(45 11.58 12.42)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
