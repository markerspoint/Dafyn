<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.73A3.5 3.5 0 0 1 13.5 9.16V14.84A3.5 3.5 0 0 1 13.25 21.27V18.5H10.75V21.27A3.5 3.5 0 0 1 10.5 14.84V9.16A3.5 3.5 0 0 1 10.75 2.73V5.5H13.25z' transform='rotate(45 12 12)'/><path d='M12 10.5v3' transform='rotate(45 12 12)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M13.25 2.73A3.5 3.5 0 0 1 13.5 9.16V14.84A3.5 3.5 0 0 1 13.25 21.27V18.5H10.75V21.27A3.5 3.5 0 0 1 10.5 14.84V9.16A3.5 3.5 0 0 1 10.75 2.73V5.5H13.25z' transform='rotate(45 12 12)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.5v3' transform='rotate(45 12 12)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.73A3.5 3.5 0 0 1 13.5 9.16V14.84A3.5 3.5 0 0 1 13.25 21.27V18.5H10.75V21.27A3.5 3.5 0 0 1 10.5 14.84V9.16A3.5 3.5 0 0 1 10.75 2.73V5.5H13.25z' transform='rotate(45 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.25 2.73A3.5 3.5 0 0 1 13.5 9.16V14.84A3.5 3.5 0 0 1 13.25 21.27V18.5H10.75V21.27A3.5 3.5 0 0 1 10.5 14.84V9.16A3.5 3.5 0 0 1 10.75 2.73V5.5H13.25z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.73A3.5 3.5 0 0 1 13.5 9.16V14.84A3.5 3.5 0 0 1 13.25 21.27V18.5H10.75V21.27A3.5 3.5 0 0 1 10.5 14.84V9.16A3.5 3.5 0 0 1 10.75 2.73V5.5H13.25z' transform='rotate(45 12 12)'/><path d='M12 10.5v3' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
