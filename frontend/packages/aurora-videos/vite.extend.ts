/**
 * Pre-bundles `@simplesconsultoria/videos-core` in development so Vite serves
 * it without reloading when a video block or widget mounts.
 */
export default function extendViteConfig(config: any) {
  return {
    ...config,
    optimizeDeps: {
      ...config.optimizeDeps,
      include: [
        ...(config.optimizeDeps?.include ?? []),
        '@simplesconsultoria/aurora-videos > @simplesconsultoria/videos-core',
      ],
    },
  };
}
