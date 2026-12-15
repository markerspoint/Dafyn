<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.96' cy='12' r='1.57'/><circle cx='12' cy='10.43' r='1.79'/><circle cx='18.04' cy='12' r='1.57'/><circle cx='8.87' cy='5.73' r='1.57'/><circle cx='15.13' cy='5.73' r='1.57'/><path d='M3.5 19.83v-2.46a2.46 2.46 0 0 1 4.92 0 2.46 2.46 0 0 1 3.58 -2.19 2.46 2.46 0 0 1 3.58 2.19 2.46 2.46 0 0 1 4.92 0v2.46'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.96' cy='12' r='1.57'/><circle cx='12' cy='10.43' r='1.79'/><circle cx='18.04' cy='12' r='1.57'/><circle cx='8.87' cy='5.73' r='1.57'/><circle cx='15.13' cy='5.73' r='1.57'/><path d='M3.5 19.83v-2.46a2.46 2.46 0 0 1 4.92 0 2.46 2.46 0 0 1 3.58 -2.19 2.46 2.46 0 0 1 3.58 2.19 2.46 2.46 0 0 1 4.92 0v2.46z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.96' cy='12' r='1.57'/><circle cx='12' cy='10.43' r='1.79'/><circle cx='18.04' cy='12' r='1.57'/><circle cx='8.87' cy='5.73' r='1.57'/><circle cx='15.13' cy='5.73' r='1.57'/><path d='M3.5 19.83v-2.46a2.46 2.46 0 0 1 4.92 0 2.46 2.46 0 0 1 3.58 -2.19 2.46 2.46 0 0 1 3.58 2.19 2.46 2.46 0 0 1 4.92 0v2.46z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.96' cy='12' r='1.57'/><circle cx='12' cy='10.43' r='1.79'/><circle cx='18.04' cy='12' r='1.57'/><circle cx='8.87' cy='5.73' r='1.57'/><circle cx='15.13' cy='5.73' r='1.57'/><path d='M3.5 19.83v-2.46a2.46 2.46 0 0 1 4.92 0 2.46 2.46 0 0 1 3.58 -2.19 2.46 2.46 0 0 1 3.58 2.19 2.46 2.46 0 0 1 4.92 0v2.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
