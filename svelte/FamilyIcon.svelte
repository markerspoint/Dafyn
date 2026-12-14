<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.75' cy='5.25' r='2.25'/><circle cx='18.25' cy='5.25' r='2.25'/><circle cx='12' cy='11.75' r='1.75'/><rect x='3.25' y='10' width='5' height='10.5' rx='2.5'/><rect x='15.75' y='10' width='5' height='10.5' rx='2.5'/><rect x='10' y='15.75' width='4' height='4.75' rx='2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.75' cy='5.25' r='2.25'/><circle cx='18.25' cy='5.25' r='2.25'/><circle cx='12' cy='11.75' r='1.75'/><rect x='3.25' y='10' width='5' height='10.5' rx='2.5'/><rect x='15.75' y='10' width='5' height='10.5' rx='2.5'/><rect x='10' y='15.75' width='4' height='4.75' rx='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='5.75' cy='5.25' r='2.25'/><circle cx='18.25' cy='5.25' r='2.25'/><circle cx='12' cy='11.75' r='1.75'/><rect x='3.25' y='10' width='5' height='10.5' rx='2.5'/><rect x='15.75' y='10' width='5' height='10.5' rx='2.5'/><rect x='10' y='15.75' width='4' height='4.75' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.75' cy='5.25' r='2.25'/><circle cx='18.25' cy='5.25' r='2.25'/><circle cx='12' cy='11.75' r='1.75'/><rect x='3.25' y='10' width='5' height='10.5' rx='2.5'/><rect x='15.75' y='10' width='5' height='10.5' rx='2.5'/><rect x='10' y='15.75' width='4' height='4.75' rx='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
