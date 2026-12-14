<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 6.8L10.25 6.8L7.25 18z'/><path d='M13.75 6.8L19.75 6.8L16.75 18z'/><path d='M2.5 5Q7.25 11 12 5Q16.75 11 21.5 5'/><circle cx='7.25' cy='10.5' r='.9' fill='currentColor' stroke='none'/><circle cx='16.75' cy='10.5' r='.9' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='10.5' r='1.1' fill='black' stroke='none'/><circle cx='16.75' cy='10.5' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 6.8L10.25 6.8L7.25 18z'/><path d='M13.75 6.8L19.75 6.8L16.75 18z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 5Q7.25 11 12 5Q16.75 11 21.5 5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M4.25 6.8L10.25 6.8L7.25 18z'/><path d='M13.75 6.8L19.75 6.8L16.75 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 6.8L10.25 6.8L7.25 18z'/><path d='M13.75 6.8L19.75 6.8L16.75 18z'/><path d='M2.5 5Q7.25 11 12 5Q16.75 11 21.5 5'/><circle cx='7.25' cy='10.5' r='.9' fill='currentColor' stroke='none'/><circle cx='16.75' cy='10.5' r='.9' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
