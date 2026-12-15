<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.81' y='3.5' width='8.38' height='3.03' rx='1.51'/><path d='M9.44 6.53l-0.93 4.89M14.56 6.53l0.93 4.89'/><rect x='5.48' y='11.42' width='13.04' height='3.26' rx='1.63'/><path d='M12 14.68V20.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.81' y='3.5' width='8.38' height='3.03' rx='1.51'/><path d='M9.44 6.53h5.12l0.93 4.89h-6.99z'/><rect x='5.48' y='11.42' width='13.04' height='3.26' rx='1.63'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.74 6.53h6.52M6.88 11.42h10.25' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.81' y='3.5' width='8.38' height='3.03' rx='1.51'/><path d='M9.44 6.53h5.12l0.93 4.89h-6.99z'/><rect x='5.48' y='11.42' width='13.04' height='3.26' rx='1.63'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.68V20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.81' y='3.5' width='8.38' height='3.03' rx='1.51'/><path d='M9.44 6.53h5.12l0.93 4.89h-6.99z'/><rect x='5.48' y='11.42' width='13.04' height='3.26' rx='1.63'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.81' y='3.5' width='8.38' height='3.03' rx='1.51'/><path d='M9.44 6.53l-0.93 4.89M14.56 6.53l0.93 4.89'/><rect x='5.48' y='11.42' width='13.04' height='3.26' rx='1.63'/><path d='M12 14.68V20.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
