<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 6.25h9a.75.75 0 0 0 0-1.5h-2.25l-.5-2.25h-3.5l-.5 2.25H7.5a.75.75 0 0 0 0 1.5z'/><circle cx='12' cy='8.75' r='2'/><rect x='3' y='12' width='18' height='2.75' rx='1.375'/><path d='M9.25 14.75 8.5 19h7l-.75-4.25'/><path d='M12 19v2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6.25h8' stroke-width='1.4'/><path d='M4 12h16' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 6.25h9a.75.75 0 0 0 0-1.5h-2.25l-.5-2.25h-3.5l-.5 2.25H7.5a.75.75 0 0 0 0 1.5z'/><circle cx='12' cy='8.75' r='2'/><rect x='3' y='12' width='18' height='2.75' rx='1.375'/><path d='M9.25 14.75 8.5 19h7l-.75-4.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 6.25h9a.75.75 0 0 0 0-1.5h-2.25l-.5-2.25h-3.5l-.5 2.25H7.5a.75.75 0 0 0 0 1.5z'/><circle cx='12' cy='8.75' r='2'/><rect x='3' y='12' width='18' height='2.75' rx='1.375'/><path d='M9.25 14.75 8.5 19h7l-.75-4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 6.25h9a.75.75 0 0 0 0-1.5h-2.25l-.5-2.25h-3.5l-.5 2.25H7.5a.75.75 0 0 0 0 1.5z'/><circle cx='12' cy='8.75' r='2'/><rect x='3' y='12' width='18' height='2.75' rx='1.375'/><path d='M9.25 14.75 8.5 19h7l-.75-4.25'/><path d='M12 19v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
