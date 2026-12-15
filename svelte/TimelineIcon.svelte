<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/><path d='M6 7.75v2M6 14.25v2'/><path d='M11 5.5h9M11 12h6M11 18.5h8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 7.75v2M6 14.25v2'/><path d='M11 5.5h9M11 12h6M11 18.5h8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6' cy='5.5' r='2.25'/><circle cx='6' cy='12' r='2.25'/><circle cx='6' cy='18.5' r='2.25'/><path d='M6 7.75v2M6 14.25v2'/><path d='M11 5.5h9M11 12h6M11 18.5h8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
