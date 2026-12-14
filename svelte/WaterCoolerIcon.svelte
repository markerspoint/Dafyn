<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='2.5' width='10' height='6.75' rx='3'/><path d='M10.5 9.25V11M13.5 9.25V11'/><rect x='6' y='11' width='12' height='10.5' rx='2.5'/><rect x='8.75' y='13.75' width='6.5' height='4.5' rx='1.25'/><path d='M12 13.75v1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='13.75' width='6.5' height='4.5' rx='1.25' fill='black'/><path d='M7.5 11h9' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='2.5' width='10' height='6.75' rx='3'/><rect x='10.5' y='9' width='3' height='2.25' rx='0.5'/><rect x='6' y='11' width='12' height='10.5' rx='2.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.75v1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='7' y='2.5' width='10' height='6.75' rx='3'/><rect x='10.5' y='9' width='3' height='2.25' rx='0.5'/><rect x='6' y='11' width='12' height='10.5' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='2.5' width='10' height='6.75' rx='3'/><path d='M10.5 9.25V11M13.5 9.25V11'/><rect x='6' y='11' width='12' height='10.5' rx='2.5'/><rect x='8.75' y='13.75' width='6.5' height='4.5' rx='1.25'/><path d='M12 13.75v1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
