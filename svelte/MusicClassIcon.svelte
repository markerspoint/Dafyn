<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='17.9' r='2.68'/><circle cx='17.1' cy='15.76' r='2.68'/><path d='M9.05 17.9V5.83l10.73 -2.15V15.76M9.05 9.05l10.73 -2.15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='17.5' r='2.5'/><circle cx='16.75' cy='15.5' r='2.5'/><path d='M9.25 6.25 19.25 4.25v3l-10 2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 17.5V6.25M19.25 15.5V4.25' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.36' cy='17.9' r='2.68'/><circle cx='17.1' cy='15.76' r='2.68'/><path d='M9.05 5.83 19.78 3.68v3.22l-10.73 2.15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='17.9' r='2.68'/><circle cx='17.1' cy='15.76' r='2.68'/><path d='M9.05 17.9V5.83l10.73 -2.15V15.76M9.05 9.05l10.73 -2.15'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='17.5' r='2.5'/><circle cx='16.75' cy='15.5' r='2.5'/><path d='M9.25 6.25 19.25 4.25v3l-10 2z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 17.5V6.25M19.25 15.5V4.25' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
