<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='10' r='2.25'/><ellipse cx='10.75' cy='12' rx='1.75' ry='1.5'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3'/><path d='M7.25 10.75 9 11.5M12.5 12.25h1M10 13.5 8 18.5M11.5 13.5l2 5M4.5 7.75 3.75 4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='10' r='2.25'/><ellipse cx='10.75' cy='12' rx='1.75' ry='1.5'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 10.75 9 11.5M12.5 12.25h1M10 13.5 8 18.5M11.5 13.5l2 5M4.5 7.75 3.75 4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='5' cy='10' r='2.25'/><ellipse cx='10.75' cy='12' rx='1.75' ry='1.5'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5' cy='10' r='2.25'/><ellipse cx='10.75' cy='12' rx='1.75' ry='1.5'/><ellipse cx='17.25' cy='12.75' rx='3.75' ry='3'/><path d='M7.25 10.75 9 11.5M12.5 12.25h1M10 13.5 8 18.5M11.5 13.5l2 5M4.5 7.75 3.75 4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
