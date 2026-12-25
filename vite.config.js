import vituum from 'vituum'
import posthtml from '@vituum/vite-plugin-posthtml'

export default ({ mode }) => ({
  base: mode === 'production' ? '/elra-folio/' : '/',
  plugins: [
    vituum(),
    posthtml({
      root: './src'
    })
  ]
})
