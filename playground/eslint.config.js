import { sxzz } from '@sxzz/eslint-config'

export default [...(await sxzz({ oxfmt: false })), { rules: { 'baseline-js/use-baseline': 'off' } }]
