<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 9.5a4 4 0 0 1 8 0z' transform='rotate(-30 17 9.5)'/><rect x='3.5' y='18.25' width='10' height='2.75' rx='1.375'/><circle cx='5.5' cy='12.5' r='1.5'/><path d='M8.5 18.25 6.2 13.9M6.75 11.6l7.9-5.3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 9.5a4 4 0 0 1 8 0z' transform='rotate(-30 17 9.5)'/><rect x='3.5' y='18.25' width='10' height='2.75' rx='1.375'/><circle cx='5.5' cy='12.5' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 18.25 6.2 13.9M6.75 11.6l7.9-5.3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M13 9.5a4 4 0 0 1 8 0z' transform='rotate(-30 17 9.5)'/><rect x='3.5' y='18.25' width='10' height='2.75' rx='1.375'/><circle cx='5.5' cy='12.5' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 9.5a4 4 0 0 1 8 0z' transform='rotate(-30 17 9.5)'/><rect x='3.5' y='18.25' width='10' height='2.75' rx='1.375'/><circle cx='5.5' cy='12.5' r='1.5'/><path d='M8.5 18.25 6.2 13.9M6.75 11.6l7.9-5.3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
