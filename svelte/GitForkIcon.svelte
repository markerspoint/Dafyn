<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.53' cy='5.48' r='2.61'/><circle cx='17.47' cy='5.48' r='2.61'/><circle cx='12' cy='18.52' r='2.61'/><path d='M6.53 8.09v0.53a3.12 3.12 0 0 0 3.12 3.12h4.69a3.12 3.12 0 0 0 3.12 -3.12v-0.53M12 11.74v4.18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='5.93' r='2.43'/><circle cx='17.1' cy='5.93' r='2.43'/><circle cx='12' cy='18.07' r='2.43'/><path d='M6.9 8.36v0.49a2.91 2.91 0 0 0 2.91 2.91h4.37a2.91 2.91 0 0 0 2.91 -2.91v-0.49M12 11.76v3.89' fill='none'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.53' cy='5.48' r='2.61'/><circle cx='17.47' cy='5.48' r='2.61'/><circle cx='12' cy='18.52' r='2.61'/><path d='M6.53 8.09v0.53a3.12 3.12 0 0 0 3.12 3.12h4.69a3.12 3.12 0 0 0 3.12 -3.12v-0.53M12 11.74v4.18' fill='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.53' cy='5.48' r='2.61'/><circle cx='17.47' cy='5.48' r='2.61'/><circle cx='12' cy='18.52' r='2.61'/><path d='M6.53 8.09v0.53a3.12 3.12 0 0 0 3.12 3.12h4.69a3.12 3.12 0 0 0 3.12 -3.12v-0.53M12 11.74v4.18'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.9' cy='5.93' r='2.43'/><circle cx='17.1' cy='5.93' r='2.43'/><circle cx='12' cy='18.07' r='2.43'/><path d='M6.9 8.36v0.49a2.91 2.91 0 0 0 2.91 2.91h4.37a2.91 2.91 0 0 0 2.91 -2.91v-0.49M12 11.76v3.89' fill='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
