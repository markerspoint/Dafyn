<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12V6a2.5 2.5 0 0 1 2.5-2.5h2.5a2 2 0 0 1 2 2V9h7a2 2 0 0 1 2 2v2.25'/><path d='M11.5 15H15'/><circle cx='7.5' cy='16.5' r='4'/><circle cx='17.5' cy='18' r='2.5'/><circle cx='7.5' cy='16.5' r='.75' fill='currentColor'/><path d='M15.5 9V6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='16.5' r='5.7' stroke-width='1.4'/><circle cx='17.5' cy='18' r='4.2' stroke-width='1.4'/><circle cx='7.5' cy='16.5' r='1.5' fill='black'/><rect x='6.75' y='5.75' width='2.5' height='3' rx='.75' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 13V6a2.5 2.5 0 0 1 2.5-2.5h2.5a2 2 0 0 1 2 2V9h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-7.5z'/><circle cx='7.5' cy='16.5' r='4'/><circle cx='17.5' cy='18' r='2.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 9V6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 13V6a2.5 2.5 0 0 1 2.5-2.5h2.5a2 2 0 0 1 2 2V9h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-7.5z'/><circle cx='7.5' cy='16.5' r='4'/><circle cx='17.5' cy='18' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12V6a2.5 2.5 0 0 1 2.5-2.5h2.5a2 2 0 0 1 2 2V9h7a2 2 0 0 1 2 2v2.25'/><path d='M11.5 15H15'/><circle cx='7.5' cy='16.5' r='4'/><circle cx='17.5' cy='18' r='2.5'/><circle cx='7.5' cy='16.5' r='.75' fill='currentColor'/><path d='M15.5 9V6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
