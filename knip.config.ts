import type { KnipConfig } from 'knip'

const config: KnipConfig = {
  ignore: [
    'src/components/ui/**',
    'src/components/data-table/**',
    'src/types/**',
    'src/**/data/schema.ts',
    'src/lib/api/**',
    'src/i18n/**',
    'build/**',
    'coverage/**'
  ],
  vitest: {
    entry: ['src/test/test-utils.tsx']
  },
  ignoreBinaries: ['open']
}

export default config