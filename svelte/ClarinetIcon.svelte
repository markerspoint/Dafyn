<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.49 2.88h2.39l0.48 2.87V15.3l1.91 3.34a0.96 0.96 0 0 1 -0.81 1.43h-5.54a0.96 0.96 0 0 1 -0.81 -1.43l1.91 -3.34V5.75z' transform='rotate(30 12.68 11.96)'/><path d='M11.01 6.7h3.34M12.68 9.81h0.01M12.68 12.44h0.01M12.68 15.07h0.01' transform='rotate(30 12.68 11.96)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M11.49 2.88h2.39l0.48 2.87V15.3l1.91 3.34a0.96 0.96 0 0 1 -0.81 1.43h-5.54a0.96 0.96 0 0 1 -0.81 -1.43l1.91 -3.34V5.75z' transform='rotate(30 12.68 11.96)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.01 6.7h3.34' stroke-width='1.5' transform='rotate(30 12.68 11.96)'/><path d='M12.68 9.81h0.01M12.68 12.44h0.01M12.68 15.07h0.01' transform='rotate(30 12.68 11.96)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.49 2.88h2.39l0.48 2.87V15.3l1.91 3.34a0.96 0.96 0 0 1 -0.81 1.43h-5.54a0.96 0.96 0 0 1 -0.81 -1.43l1.91 -3.34V5.75z' transform='rotate(30 12.68 11.96)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.49 2.88h2.39l0.48 2.87V15.3l1.91 3.34a0.96 0.96 0 0 1 -0.81 1.43h-5.54a0.96 0.96 0 0 1 -0.81 -1.43l1.91 -3.34V5.75z' transform='rotate(30 12.68 11.96)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.49 2.88h2.39l0.48 2.87V15.3l1.91 3.34a0.96 0.96 0 0 1 -0.81 1.43h-5.54a0.96 0.96 0 0 1 -0.81 -1.43l1.91 -3.34V5.75z' transform='rotate(30 12.68 11.96)'/><path d='M11.01 6.7h3.34M12.68 9.81h0.01M12.68 12.44h0.01M12.68 15.07h0.01' transform='rotate(30 12.68 11.96)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
