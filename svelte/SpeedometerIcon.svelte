<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.25a9 9 0 0 1 18 0v.25A2.5 2.5 0 0 1 18.5 18h-13A2.5 2.5 0 0 1 3 15.5z'/><path d='M12 14.5l3.5-4'/><circle cx='12' cy='14.5' r='0.9' fill='currentColor'/><path d='M6.5 13.5h.5M17 13.5h.5M12 8.5V9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.5l3.5-4'/><circle cx='12' cy='14.5' r='1.5' fill='black' stroke='none'/><path d='M6.5 13.5h.5M17 13.5h.5M12 8.5V9'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.25a9 9 0 0 1 18 0v.25A2.5 2.5 0 0 1 18.5 18h-13A2.5 2.5 0 0 1 3 15.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3 15.25a9 9 0 0 1 18 0v.25A2.5 2.5 0 0 1 18.5 18h-13A2.5 2.5 0 0 1 3 15.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.25a9 9 0 0 1 18 0v.25A2.5 2.5 0 0 1 18.5 18h-13A2.5 2.5 0 0 1 3 15.5z'/><path d='M12 14.5l3.5-4'/><circle cx='12' cy='14.5' r='0.9' fill='currentColor'/><path d='M6.5 13.5h.5M17 13.5h.5M12 8.5V9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
