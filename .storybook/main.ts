import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  // @carbon/ibm-products imports '@carbon/react/icons', whose entry file the published
  // @carbon/react package doesn't include. It is a re-export of @carbon/icons-react.
  viteFinal: (config) => {
    config.resolve ??= {};
    config.resolve.alias = { ...(config.resolve.alias as object), '@carbon/react/icons': '@carbon/icons-react' };
    return config;
  },
};
export default config;
