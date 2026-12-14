<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 13 9.5)' cx='13' cy='9.5' rx='7.75' ry='5.5'/><circle cx='6.75' cy='15.25' r='1.75'/><path d='M6.1 16.9c-.75 1.6-.35 3 1.15 3.6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 13 9.5)' cx='13' cy='9.5' rx='5.25' ry='3' fill='black'/><circle cx='6.75' cy='15.25' r='1.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 13 9.5)' cx='13' cy='9.5' rx='7.75' ry='5.5'/><circle cx='6.75' cy='15.25' r='1.75'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='15.25' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.1 16.9c-.75 1.6-.35 3 1.15 3.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><ellipse transform='rotate(-20 13 9.5)' cx='13' cy='9.5' rx='7.75' ry='5.5'/><circle cx='6.75' cy='15.25' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse transform='rotate(-20 13 9.5)' cx='13' cy='9.5' rx='7.75' ry='5.5'/><circle cx='6.75' cy='15.25' r='1.75'/><path d='M6.1 16.9c-.75 1.6-.35 3 1.15 3.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
