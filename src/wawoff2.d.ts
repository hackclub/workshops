// wawoff2 ships no types. src/lib/og.ts uses it to unpack the Phantom Sans .woff2 files to .ttf.
declare module 'wawoff2' {
  const wawoff2: {
    decompress(font: Uint8Array): Promise<Uint8Array>;
    compress(font: Uint8Array): Promise<Uint8Array>;
  };
  export default wawoff2;
}
