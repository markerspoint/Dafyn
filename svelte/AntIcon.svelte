<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.83' cy='10.6' r='2.33'/><ellipse cx='10.96' cy='12.7' rx='1.86' ry='1.63'/><ellipse cx='17.01' cy='13.4' rx='3.49' ry='3.26'/><path d='M10.26 14.33 8.16 18.99M11.89 14.33l1.86 4.66M5.37 8.28 4.44 5.02'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.83' cy='10.6' r='2.33'/><ellipse cx='10.96' cy='12.7' rx='1.86' ry='1.63'/><ellipse cx='17.01' cy='13.4' rx='3.49' ry='3.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.26 14.33 8.16 18.99M11.89 14.33l1.86 4.66M5.37 8.28 4.44 5.02' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.83' cy='10.6' r='2.33'/><ellipse cx='10.96' cy='12.7' rx='1.86' ry='1.63'/><ellipse cx='17.01' cy='13.4' rx='3.49' ry='3.26'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.83' cy='10.6' r='2.33'/><ellipse cx='10.96' cy='12.7' rx='1.86' ry='1.63'/><ellipse cx='17.01' cy='13.4' rx='3.49' ry='3.26'/><path d='M10.26 14.33 8.16 18.99M11.89 14.33l1.86 4.66M5.37 8.28 4.44 5.02'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.83' cy='10.6' r='2.33'/><ellipse cx='10.96' cy='12.7' rx='1.86' ry='1.63'/><ellipse cx='17.01' cy='13.4' rx='3.49' ry='3.26'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.26 14.33 8.16 18.99M11.89 14.33l1.86 4.66M5.37 8.28 4.44 5.02' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
