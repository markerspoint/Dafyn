<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.87' width='17' height='2.6' rx='1.3'/><rect x='3.5' y='10.47' width='2.36' height='2.6' rx='0.71'/><rect x='16.96' y='13.54' width='2.83' height='2.12' rx='0.71'/><path d='M7.04 10.47v9.68M12 10.47v9.68M7.04 20.15L12 15.33M7.04 15.33L12 10.47'/><path d='M9.4 7.87V3.86l9.44 4.01'/><path d='M18.38 10.47v3.07'/><path d='M18.38 15.66v1.89a1.89 1.89 0 1 1 -3.78 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.87' width='17' height='2.6' rx='1.3'/><rect x='3.5' y='10.47' width='2.36' height='2.6' rx='0.71'/><rect x='16.96' y='13.54' width='2.83' height='2.12' rx='0.71'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.04 10.47v9.68M12 10.47v9.68M7.04 20.15L12 15.33M7.04 15.33L12 10.47'/><path d='M9.4 7.87V3.86l9.44 4.01'/><path d='M18.38 10.47v3.07'/><path d='M18.38 15.66v1.89a1.89 1.89 0 1 1 -3.78 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='7.87' width='17' height='2.6' rx='1.3'/><rect x='3.5' y='10.47' width='2.36' height='2.6' rx='0.71'/><rect x='16.96' y='13.54' width='2.83' height='2.12' rx='0.71'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.87' width='17' height='2.6' rx='1.3'/><rect x='3.5' y='10.47' width='2.36' height='2.6' rx='0.71'/><rect x='16.96' y='13.54' width='2.83' height='2.12' rx='0.71'/><path d='M7.04 10.47v9.68M12 10.47v9.68M7.04 20.15L12 15.33M7.04 15.33L12 10.47'/><path d='M9.4 7.87V3.86l9.44 4.01'/><path d='M18.38 10.47v3.07'/><path d='M18.38 15.66v1.89a1.89 1.89 0 1 1 -3.78 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
