<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.75l2.25 2.75v9h-4.5v-9z' transform='rotate(45 12 12)'/><rect x='7.25' y='13.5' width='9.5' height='2.25' rx='1.1' transform='rotate(45 12 12)'/><circle cx='12' cy='20.25' r='1.5' transform='rotate(45 12 12)'/><path d='M12 15.75v3' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.5v6' transform='rotate(45 12 12)' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.75l2.25 2.75v9h-4.5v-9z' transform='rotate(45 12 12)'/><rect x='7.25' y='13.5' width='9.5' height='2.25' rx='1.1' transform='rotate(45 12 12)'/><circle cx='12' cy='20.25' r='1.5' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.75v3' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 1.75l2.25 2.75v9h-4.5v-9z' transform='rotate(45 12 12)'/><rect x='7.25' y='13.5' width='9.5' height='2.25' rx='1.1' transform='rotate(45 12 12)'/><circle cx='12' cy='20.25' r='1.5' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 1.75l2.25 2.75v9h-4.5v-9z' transform='rotate(45 12 12)'/><rect x='7.25' y='13.5' width='9.5' height='2.25' rx='1.1' transform='rotate(45 12 12)'/><circle cx='12' cy='20.25' r='1.5' transform='rotate(45 12 12)'/><path d='M12 15.75v3' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
