<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.9' y='3.13' width='14.19' height='5.57' rx='2.28'/><rect x='4.9' y='15.3' width='14.19' height='5.57' rx='2.28'/><path d='M2.88 12h18.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><rect x='3.5' y='11.29' width='17' height='1.42' rx='0.71'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.9' y='3.13' width='14.19' height='5.57' rx='2.28'/><rect x='4.9' y='15.3' width='14.19' height='5.57' rx='2.28'/><rect x='2.88' y='11.24' width='18.25' height='1.52' rx='0.76'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.9' y='3.13' width='14.19' height='5.57' rx='2.28'/><rect x='4.9' y='15.3' width='14.19' height='5.57' rx='2.28'/><path d='M2.88 12h18.25'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><rect x='3.5' y='11.29' width='17' height='1.42' rx='0.71'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
