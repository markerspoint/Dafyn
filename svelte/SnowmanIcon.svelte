<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='16.25' r='5.25'/><circle cx='12' cy='8.25' r='3.25'/><rect x='10' y='2.25' width='4' height='3' rx='1'/><path d='M7.25 14 4 12M16.75 14 20 12M9 5.25h6'/><circle cx='12' cy='14.5' r='.6' fill='currentColor'/><circle cx='12' cy='17.75' r='.6' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.25' r='3.25' stroke-width='3.5' fill='black'/><rect x='10' y='2.25' width='4' height='3' rx='1' stroke-width='3.5' fill='black'/><circle cx='12' cy='14.5' r='1' fill='black' stroke='none'/><circle cx='12' cy='17.75' r='1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='16.25' r='5.25'/><circle cx='12' cy='8.25' r='3.25'/><rect x='10' y='2.25' width='4' height='3' rx='1'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.25' r='3.25'/><rect x='10' y='2.25' width='4' height='3' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 14 4 12M16.75 14 20 12M9 5.25h6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='16.25' r='5.25'/><circle cx='12' cy='8.25' r='3.25'/><rect x='10' y='2.25' width='4' height='3' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='16.25' r='5.25'/><circle cx='12' cy='8.25' r='3.25'/><rect x='10' y='2.25' width='4' height='3' rx='1'/><path d='M7.25 14 4 12M16.75 14 20 12M9 5.25h6'/><circle cx='12' cy='14.5' r='.6' fill='currentColor'/><circle cx='12' cy='17.75' r='.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
