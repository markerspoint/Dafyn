<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 5.4l8.25-.5M17.7 6.75l1.1 9M17 17.9l-8.75.7M6.15 16.75l-.8-9.25'/><circle cx='5.25' cy='5.5' r='2'/><circle cx='17.5' cy='4.75' r='2'/><circle cx='19' cy='17.75' r='2'/><circle cx='6.25' cy='18.75' r='2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 5.5l12.25-.75 1.5 13-12.75 1z'/><circle cx='5.25' cy='5.5' r='2'/><circle cx='17.5' cy='4.75' r='2'/><circle cx='19' cy='17.75' r='2'/><circle cx='6.25' cy='18.75' r='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M5.25 5.5l12.25-.75 1.5 13-12.75 1z'/><circle cx='5.25' cy='5.5' r='2'/><circle cx='17.5' cy='4.75' r='2'/><circle cx='19' cy='17.75' r='2'/><circle cx='6.25' cy='18.75' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 5.4l8.25-.5M17.7 6.75l1.1 9M17 17.9l-8.75.7M6.15 16.75l-.8-9.25'/><circle cx='5.25' cy='5.5' r='2'/><circle cx='17.5' cy='4.75' r='2'/><circle cx='19' cy='17.75' r='2'/><circle cx='6.25' cy='18.75' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
