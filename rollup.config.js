import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';

export default {
  input: 'src/index.js',
  output: [
    {
      file: 'dist/black-loader.cjs.js',
      format: 'cjs',
      sourcemap: true,
    },
    {
      file: 'dist/black-loader.esm.js',
      format: 'esm',
      sourcemap: true,
    },
  ],
  external: ['project-asset-loader'],
  plugins: [
    resolve({
      browser: true,
    }),
    commonjs(),
    terser(),
  ],
};