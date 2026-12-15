<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='7.75' r='2.25'/><circle cx='19' cy='7.75' r='2.25'/><path d='M2.5 16.75v-.5a3.5 3.5 0 0 1 5.6-2.8M21.5 16.75v-.5a3.5 3.5 0 0 0-5.6-2.8'/><circle cx='12' cy='8.75' r='2.75'/><path d='M6.5 20.5v-.75a5.5 5.5 0 0 1 11 0v.75z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='2.75' stroke-width='4.5' fill='black'/><path d='M6.5 20.5v-.75a5.5 5.5 0 0 1 11 0v.75z' stroke-width='4.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='7.75' r='2.25'/><circle cx='19' cy='7.75' r='2.25'/><path d='M2.5 16.75v-.5a3.5 3.5 0 0 1 5.6-2.8L7 16.75z'/><path d='M21.5 16.75v-.5a3.5 3.5 0 0 0-5.6-2.8L17 16.75z'/><circle cx='12' cy='8.75' r='2.75'/><path d='M6.5 20.5v-.75a5.5 5.5 0 0 1 11 0v.75z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.75' r='2.75'/><path d='M6.5 20.5v-.75a5.5 5.5 0 0 1 11 0v.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5' cy='7.75' r='2.25'/><circle cx='19' cy='7.75' r='2.25'/><path d='M2.5 16.75v-.5a3.5 3.5 0 0 1 5.6-2.8L7 16.75z'/><path d='M21.5 16.75v-.5a3.5 3.5 0 0 0-5.6-2.8L17 16.75z'/><circle cx='12' cy='8.75' r='2.75'/><path d='M6.5 20.5v-.75a5.5 5.5 0 0 1 11 0v.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='7.75' r='2.25'/><circle cx='19' cy='7.75' r='2.25'/><path d='M2.5 16.75v-.5a3.5 3.5 0 0 1 5.6-2.8M21.5 16.75v-.5a3.5 3.5 0 0 0-5.6-2.8'/><circle cx='12' cy='8.75' r='2.75'/><path d='M6.5 20.5v-.75a5.5 5.5 0 0 1 11 0v.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
