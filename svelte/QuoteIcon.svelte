<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='14.95' r='3.49'/><circle cx='17.1' cy='14.95' r='3.49'/><path d='M3.41 14.95V12.54a6.71 6.71 0 0 1 5.64 -6.6M13.61 14.95V12.54a6.71 6.71 0 0 1 5.64 -6.6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='14.75' r='3.25'/><circle cx='16.75' cy='14.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15M13.5 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.9' cy='14.95' r='3.49'/><circle cx='17.1' cy='14.95' r='3.49'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='14.95' r='3.49'/><circle cx='17.1' cy='14.95' r='3.49'/><path d='M3.41 14.95V12.54a6.71 6.71 0 0 1 5.64 -6.6M13.61 14.95V12.54a6.71 6.71 0 0 1 5.64 -6.6'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='14.75' r='3.25'/><circle cx='16.75' cy='14.75' r='3.25'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15M13.5 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='14.75' r='3.25'/><circle cx='16.75' cy='14.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15M13.5 14.75V12.5a6.25 6.25 0 0 1 5.25-6.15' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
