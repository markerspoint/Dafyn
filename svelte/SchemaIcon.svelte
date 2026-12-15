<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.69' y='3.5' width='6.61' height='4.96' rx='1.89'/><rect x='3.5' y='15.54' width='6.61' height='4.96' rx='1.89'/><rect x='13.89' y='15.54' width='6.61' height='4.96' rx='1.89'/><path d='M12 8.46v3.31M6.81 15.54v-1.65a2.12 2.12 0 0 1 2.12 -2.12h6.14A2.12 2.12 0 0 1 17.19 13.89v1.65'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.69' y='3.5' width='6.61' height='4.96' rx='1.89'/><rect x='3.5' y='15.54' width='6.61' height='4.96' rx='1.89'/><rect x='13.89' y='15.54' width='6.61' height='4.96' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.46v3.31M6.81 15.54v-1.65a2.12 2.12 0 0 1 2.12 -2.12h6.14A2.12 2.12 0 0 1 17.19 13.89v1.65'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.69' y='3.5' width='6.61' height='4.96' rx='1.89'/><rect x='3.5' y='15.54' width='6.61' height='4.96' rx='1.89'/><rect x='13.89' y='15.54' width='6.61' height='4.96' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.69' y='3.5' width='6.61' height='4.96' rx='1.89'/><rect x='3.5' y='15.54' width='6.61' height='4.96' rx='1.89'/><rect x='13.89' y='15.54' width='6.61' height='4.96' rx='1.89'/><path d='M12 8.46v3.31M6.81 15.54v-1.65a2.12 2.12 0 0 1 2.12 -2.12h6.14A2.12 2.12 0 0 1 17.19 13.89v1.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
