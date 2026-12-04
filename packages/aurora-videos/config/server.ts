import type { ConfigType } from '@plone/registry';
import { clientEndpoints } from '../client';

export default function install(config: ConfigType) {
  config.registerUtility({
    name: '@simplesconsultoria/aurora-videos',
    type: 'clientEndpoints',
    method: () => clientEndpoints,
  });

  return config;
}
