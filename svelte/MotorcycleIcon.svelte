<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.5' cy='16.25' r='3.25'/><circle cx='18.5' cy='16.25' r='3.25'/><path d='M8.5 10.75h7.75a1.25 1.25 0 0 1 1.2 1.6l-.45 1.5a2 2 0 0 1-1.9 1.4H11a2.5 2.5 0 0 1-2.5-2.5z'/><path d='M5.5 16.25 9 10.75h6.25M14.5 6.25h2l2 10'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.5' cy='16.25' r='1' fill='black'/><circle cx='18.5' cy='16.25' r='1' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.5' cy='16.25' r='3.25'/><circle cx='18.5' cy='16.25' r='3.25'/><path d='M8.5 10.75h7.75a1.25 1.25 0 0 1 1.2 1.6l-.45 1.5a2 2 0 0 1-1.9 1.4H11a2.5 2.5 0 0 1-2.5-2.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 16.25 8.75 11.25M14.5 6.25h2l2 10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.5' cy='16.25' r='3.25'/><circle cx='18.5' cy='16.25' r='3.25'/><path d='M8.5 10.75h7.75a1.25 1.25 0 0 1 1.2 1.6l-.45 1.5a2 2 0 0 1-1.9 1.4H11a2.5 2.5 0 0 1-2.5-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.5' cy='16.25' r='3.25'/><circle cx='18.5' cy='16.25' r='3.25'/><path d='M8.5 10.75h7.75a1.25 1.25 0 0 1 1.2 1.6l-.45 1.5a2 2 0 0 1-1.9 1.4H11a2.5 2.5 0 0 1-2.5-2.5z'/><path d='M5.5 16.25 9 10.75h6.25M14.5 6.25h2l2 10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
