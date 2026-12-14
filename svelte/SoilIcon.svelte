<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='9.5' width='18' height='11' rx='3.5'/><path d='M12 6.5c0-2.25 1.5-3.75 4.25-3.75 0 2.25-1.5 3.75-4.25 3.75z'/><path d='M3 13.25c3 1 6-1 9 0s6 1 9 0'/><circle cx='7.5' cy='17' r='.6' fill='currentColor'/><circle cx='12.5' cy='17.5' r='.6' fill='currentColor'/><circle cx='16.75' cy='16.25' r='.6' fill='currentColor'/><path d='M12 9.5V5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 13.25c3 1 6-1 9 0s6 1 9 0'/><circle cx='7.5' cy='17' r='1.25' fill='black' stroke='none'/><circle cx='12.5' cy='17.5' r='1.25' fill='black' stroke='none'/><circle cx='16.75' cy='16.25' r='1.25' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='9.5' width='18' height='11' rx='3.5'/><path d='M12 6.5c0-2.25 1.5-3.75 4.25-3.75 0 2.25-1.5 3.75-4.25 3.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.5V5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3' y='9.5' width='18' height='11' rx='3.5'/><path d='M12 6.5c0-2.25 1.5-3.75 4.25-3.75 0 2.25-1.5 3.75-4.25 3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='9.5' width='18' height='11' rx='3.5'/><path d='M12 6.5c0-2.25 1.5-3.75 4.25-3.75 0 2.25-1.5 3.75-4.25 3.75z'/><path d='M3 13.25c3 1 6-1 9 0s6 1 9 0'/><circle cx='7.5' cy='17' r='.6' fill='currentColor'/><circle cx='12.5' cy='17.5' r='.6' fill='currentColor'/><circle cx='16.75' cy='16.25' r='.6' fill='currentColor'/><path d='M12 9.5V5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
