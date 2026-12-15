<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/><path d='M5 8h14'/><circle cx='8.75' cy='5.4' r='.5' fill='currentColor'/><circle cx='12' cy='5.4' r='.5' fill='currentColor'/><path d='M12 11c1.75 1.6 2.75 3 2.75 4.4a2.75 2.75 0 0 1-5.5 0c0-.9.4-1.7 1.1-2.35.15.75.5 1.1.95 1.2-.15-1.15.2-2.25.7-3.25z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8h14' stroke-width='1.5'/><circle cx='8.75' cy='5.4' r='1' fill='black' stroke='none'/><circle cx='12' cy='5.4' r='1' fill='black' stroke='none'/><path d='M12 11c1.75 1.6 2.75 3 2.75 4.4a2.75 2.75 0 0 1-5.5 0c0-.9.4-1.7 1.1-2.35.15.75.5 1.1.95 1.2-.15-1.15.2-2.25.7-3.25z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/><path d='M5 8h14'/><circle cx='8.75' cy='5.4' r='.5' fill='currentColor'/><circle cx='12' cy='5.4' r='.5' fill='currentColor'/><path d='M12 11c1.75 1.6 2.75 3 2.75 4.4a2.75 2.75 0 0 1-5.5 0c0-.9.4-1.7 1.1-2.35.15.75.5 1.1.95 1.2-.15-1.15.2-2.25.7-3.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
