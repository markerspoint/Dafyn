<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13' r='7.25'/><path d='M6.13 8.75A2.5 2.5 0 1 1 8.46 6.67'/><path d='M15.54 6.67A2.5 2.5 0 1 1 17.87 8.75'/><ellipse cx='8.75' cy='12.5' rx='1.6' ry='2.1' transform='rotate(35 8.75 12.5)' fill='currentColor'/><ellipse cx='15.25' cy='12.5' rx='1.6' ry='2.1' transform='rotate(-35 15.25 12.5)' fill='currentColor'/><path d='M11.25 16.5h1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.13 8.75A7.25 7.25 0 0 0 8.46 6.67' stroke-width='1.5'/><path d='M15.54 6.67A7.25 7.25 0 0 0 17.87 8.75' stroke-width='1.5'/><ellipse cx='8.75' cy='12.5' rx='1.6' ry='2.1' transform='rotate(35 8.75 12.5)' fill='black'/><ellipse cx='15.25' cy='12.5' rx='1.6' ry='2.1' transform='rotate(-35 15.25 12.5)' fill='black'/><path d='M11.25 16.5h1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13' r='7.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='6.25' r='2.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='12' r='.9'/><circle cx='14.75' cy='12' r='.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='13' r='7.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='6.25' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13' r='7.25'/><path d='M6.13 8.75A2.5 2.5 0 1 1 8.46 6.67'/><path d='M15.54 6.67A2.5 2.5 0 1 1 17.87 8.75'/><ellipse cx='8.75' cy='12.5' rx='1.6' ry='2.1' transform='rotate(35 8.75 12.5)' fill='currentColor'/><ellipse cx='15.25' cy='12.5' rx='1.6' ry='2.1' transform='rotate(-35 15.25 12.5)' fill='currentColor'/><path d='M11.25 16.5h1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
