<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.75' cy='4.96' r='1.46' fill='currentColor'/><circle cx='16.9' cy='7.1' r='1.33' fill='currentColor'/><circle cx='19.04' cy='12.25' r='1.21' fill='currentColor'/><circle cx='16.9' cy='17.4' r='1.08' fill='currentColor'/><circle cx='11.75' cy='19.54' r='0.95' fill='currentColor'/><circle cx='6.6' cy='17.4' r='0.83' fill='currentColor'/><circle cx='4.46' cy='12.25' r='0.7' fill='currentColor'/><circle cx='6.6' cy='7.1' r='0.57' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.75' cy='4.96' r='1.46'/><circle cx='16.9' cy='7.1' r='1.33'/><circle cx='19.04' cy='12.25' r='1.21'/><circle cx='16.9' cy='17.4' r='1.08'/><circle cx='11.75' cy='19.54' r='0.95'/><circle cx='6.6' cy='17.4' r='0.83'/><circle cx='4.46' cy='12.25' r='0.7'/><circle cx='6.6' cy='7.1' r='0.57'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='11.75' cy='4.96' r='1.46'/><circle cx='16.9' cy='7.1' r='1.33'/><circle cx='19.04' cy='12.25' r='1.21'/><circle cx='16.9' cy='17.4' r='1.08'/><circle cx='11.75' cy='19.54' r='0.95'/><circle cx='6.6' cy='17.4' r='0.83'/><circle cx='4.46' cy='12.25' r='0.7'/><circle cx='6.6' cy='7.1' r='0.57'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.75' cy='4.96' r='1.46' fill='currentColor'/><circle cx='16.9' cy='7.1' r='1.33' fill='currentColor'/><circle cx='19.04' cy='12.25' r='1.21' fill='currentColor'/><circle cx='16.9' cy='17.4' r='1.08' fill='currentColor'/><circle cx='11.75' cy='19.54' r='0.95' fill='currentColor'/><circle cx='6.6' cy='17.4' r='0.83' fill='currentColor'/><circle cx='4.46' cy='12.25' r='0.7' fill='currentColor'/><circle cx='6.6' cy='7.1' r='0.57' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
