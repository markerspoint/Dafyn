<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.25'/><path d='M12.00 7.25L13.43 6.94L15.01 7.08L16.61 7.74L18.05 8.92L19.15 10.58L19.78 12.62L19.80 14.88L19.13 17.19M16.11 14.38L15.67 15.77L14.75 17.07L13.38 18.12L11.64 18.78L9.65 18.91L7.58 18.43L5.61 17.31L3.94 15.58M7.89 14.38L6.90 13.29L6.23 11.85L6.01 10.14L6.31 8.30L7.19 6.51L8.65 4.96L10.60 3.81L12.93 3.23'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.00 7.25L13.43 6.94L15.01 7.08L16.61 7.74L18.05 8.92L19.15 10.58L19.78 12.62L19.80 14.88L19.13 17.19M16.11 14.38L15.67 15.77L14.75 17.07L13.38 18.12L11.64 18.78L9.65 18.91L7.58 18.43L5.61 17.31L3.94 15.58M7.89 14.38L6.90 13.29L6.23 11.85L6.01 10.14L6.31 8.30L7.19 6.51L8.65 4.96L10.60 3.81L12.93 3.23'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='12' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.25'/><path d='M12.00 7.25L13.43 6.94L15.01 7.08L16.61 7.74L18.05 8.92L19.15 10.58L19.78 12.62L19.80 14.88L19.13 17.19M16.11 14.38L15.67 15.77L14.75 17.07L13.38 18.12L11.64 18.78L9.65 18.91L7.58 18.43L5.61 17.31L3.94 15.58M7.89 14.38L6.90 13.29L6.23 11.85L6.01 10.14L6.31 8.30L7.19 6.51L8.65 4.96L10.60 3.81L12.93 3.23'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
