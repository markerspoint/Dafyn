<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.5' cy='12.25' r='3.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='7' r='2.5'/><circle cx='13.5' cy='18.75' r='2.5'/><path d='M9.30 9.85L7.69 8.09M14.03 10.21L16.06 8.57M12.46 15.36L12.76 16.36'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.5' cy='12.25' r='3.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='7' r='2.5'/><circle cx='13.5' cy='18.75' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.30 9.85L7.69 8.09M14.03 10.21L16.06 8.57M12.46 15.36L12.76 16.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='11.5' cy='12.25' r='3.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='7' r='2.5'/><circle cx='13.5' cy='18.75' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.5' cy='12.25' r='3.25'/><circle cx='6' cy='6.25' r='2.5'/><circle cx='18' cy='7' r='2.5'/><circle cx='13.5' cy='18.75' r='2.5'/><path d='M9.30 9.85L7.69 8.09M14.03 10.21L16.06 8.57M12.46 15.36L12.76 16.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
