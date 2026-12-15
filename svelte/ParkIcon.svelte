<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.76' cy='8.15' r='4.88'/><path d='M7.76 13.03v7.71'/><path d='M12.9 12.26h8.22M12.9 15.85h8.22M13.93 15.85v4.63M20.09 15.85v4.63'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.05' cy='8.41' r='4.55'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.05 12.96v7.18' stroke-width='1.5'/><path d='M12.84 12.24h7.66M12.84 15.59h7.66M13.8 15.59v4.31M19.54 15.59v4.31' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.76' cy='8.15' r='4.88'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.76' cy='8.15' r='4.88'/><path d='M7.76 13.03v7.71'/><path d='M12.9 12.26h8.22M12.9 15.85h8.22M13.93 15.85v4.63M20.09 15.85v4.63'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.05' cy='8.41' r='4.55'/></g><g fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.05 12.96v7.18' stroke-width='1.5'/><path d='M12.84 12.24h7.66M12.84 15.59h7.66M13.8 15.59v4.31M19.54 15.59v4.31' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
