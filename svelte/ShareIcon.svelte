<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.32' cy='5.91' r='3.04'/><circle cx='6.68' cy='12' r='3.04'/><circle cx='17.32' cy='18.09' r='3.04'/><path d='M9.32 10.48l5.38 -3.04M9.32 13.52l5.38 3.04'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.96' cy='6.33' r='2.83'/><circle cx='7.04' cy='12' r='2.83'/><circle cx='16.96' cy='17.67' r='2.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 10.58l5.01 -2.83M9.5 13.42l5.01 2.83' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='17.32' cy='5.91' r='3.04'/><circle cx='6.68' cy='12' r='3.04'/><circle cx='17.32' cy='18.09' r='3.04'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.32' cy='5.91' r='3.04'/><circle cx='6.68' cy='12' r='3.04'/><circle cx='17.32' cy='18.09' r='3.04'/><path d='M9.32 10.48l5.38 -3.04M9.32 13.52l5.38 3.04'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.96' cy='6.33' r='2.83'/><circle cx='7.04' cy='12' r='2.83'/><circle cx='16.96' cy='17.67' r='2.83'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 10.58l5.01 -2.83M9.5 13.42l5.01 2.83' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
