<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c1.5 0 2.5 1.75 2.5 3.75v3.75a2.5 2.5 0 0 1-5 0V6.5c0-2 1-3.75 2.5-3.75z'/><rect x='7.25' y='12' width='3' height='9' rx='1.5' transform='rotate(18 8.75 12)'/><rect x='13.75' y='12' width='3' height='9' rx='1.5' transform='rotate(-18 15.25 12)'/><path d='M12 4.5v4'/><circle cx='12' cy='11' r='0.6' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5v4' stroke-width='1.5'/><circle cx='12' cy='11' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c1.5 0 2.5 1.75 2.5 3.75v3.75a2.5 2.5 0 0 1-5 0V6.5c0-2 1-3.75 2.5-3.75z'/><rect x='7.25' y='12' width='3' height='9' rx='1.5' transform='rotate(18 8.75 12)'/><rect x='13.75' y='12' width='3' height='9' rx='1.5' transform='rotate(-18 15.25 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 2.75c1.5 0 2.5 1.75 2.5 3.75v3.75a2.5 2.5 0 0 1-5 0V6.5c0-2 1-3.75 2.5-3.75z'/><rect x='7.25' y='12' width='3' height='9' rx='1.5' transform='rotate(18 8.75 12)'/><rect x='13.75' y='12' width='3' height='9' rx='1.5' transform='rotate(-18 15.25 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c1.5 0 2.5 1.75 2.5 3.75v3.75a2.5 2.5 0 0 1-5 0V6.5c0-2 1-3.75 2.5-3.75z'/><rect x='7.25' y='12' width='3' height='9' rx='1.5' transform='rotate(18 8.75 12)'/><rect x='13.75' y='12' width='3' height='9' rx='1.5' transform='rotate(-18 15.25 12)'/><path d='M12 4.5v4'/><circle cx='12' cy='11' r='0.6' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
