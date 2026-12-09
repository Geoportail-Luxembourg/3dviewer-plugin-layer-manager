const hostedVcm = (globalThis.process?.argv ?? []).some(
  (arg) => arg === '--vcm' || arg.startsWith('--vcm='),
);

export default hostedVcm
  ? {
      // Blocks the hosted app's copy of this plugin so the local build is used.
      proxy: {
        '^/plugins/@geoportallux/lux-3dviewer-plugin-layer-manager/': {
          bypass: () => false,
        },
      },
    }
  : {};
