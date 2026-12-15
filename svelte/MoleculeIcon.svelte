<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.47' cy='11.73' r='3.39'/><circle cx='5.74' cy='5.47' r='2.61'/><circle cx='18.26' cy='6.26' r='2.61'/><circle cx='13.57' cy='18.52' r='2.61'/><path d='M9.19 9.23L7.5 7.39M14.11 9.61L16.23 7.9M12.48 14.97L12.79 16.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.51' cy='11.75' r='3.16'/><circle cx='6.17' cy='5.92' r='2.43'/><circle cx='17.83' cy='6.65' r='2.43'/><circle cx='13.46' cy='18.07' r='2.43'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.38 9.42L7.81 7.71M13.97 9.77L15.94 8.18M12.45 14.77L12.74 15.75' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='11.47' cy='11.73' r='3.39'/><circle cx='5.74' cy='5.47' r='2.61'/><circle cx='18.26' cy='6.26' r='2.61'/><circle cx='13.57' cy='18.52' r='2.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.47' cy='11.73' r='3.39'/><circle cx='5.74' cy='5.47' r='2.61'/><circle cx='18.26' cy='6.26' r='2.61'/><circle cx='13.57' cy='18.52' r='2.61'/><path d='M9.19 9.23L7.5 7.39M14.11 9.61L16.23 7.9M12.48 14.97L12.79 16.03'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11.51' cy='11.75' r='3.16'/><circle cx='6.17' cy='5.92' r='2.43'/><circle cx='17.83' cy='6.65' r='2.43'/><circle cx='13.46' cy='18.07' r='2.43'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.38 9.42L7.81 7.71M13.97 9.77L15.94 8.18M12.45 14.77L12.74 15.75' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
