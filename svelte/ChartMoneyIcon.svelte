<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.39' y='15.65' width='4.18' height='5.22' rx='1.57'/><rect x='10.18' y='12' width='4.18' height='8.87' rx='1.57'/><rect x='16.95' y='7.31' width='4.18' height='13.56' rx='1.57'/><circle cx='6.53' cy='6.78' r='3.65'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.98' y='15.4' width='3.89' height='4.86' rx='1.46'/><rect x='10.3' y='12' width='3.89' height='8.26' rx='1.46'/><rect x='16.61' y='7.63' width='3.89' height='12.63' rx='1.46'/><circle cx='6.9' cy='7.14' r='3.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.39' y='15.65' width='4.18' height='5.22' rx='1.57'/><rect x='10.18' y='12' width='4.18' height='8.87' rx='1.57'/><rect x='16.95' y='7.31' width='4.18' height='13.56' rx='1.57'/><circle cx='6.53' cy='6.78' r='3.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.39' y='15.65' width='4.18' height='5.22' rx='1.57'/><rect x='10.18' y='12' width='4.18' height='8.87' rx='1.57'/><rect x='16.95' y='7.31' width='4.18' height='13.56' rx='1.57'/><circle cx='6.53' cy='6.78' r='3.65'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.98' y='15.4' width='3.89' height='4.86' rx='1.46'/><rect x='10.3' y='12' width='3.89' height='8.26' rx='1.46'/><rect x='16.61' y='7.63' width='3.89' height='12.63' rx='1.46'/><circle cx='6.9' cy='7.14' r='3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
