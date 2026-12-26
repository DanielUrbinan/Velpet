async function loadModel (loader, path) {
  const url = new URL(path, document.baseURI)
  console.log('COMPRESSED LOADER ACTIVE')
  console.log('Requesting:', url.href + '.gz')

  // Fallback for browsers without gzip decompression support
  if (typeof DecompressionStream === 'undefined') {
    return loader.loadAsync(url.href)
  }

  let buffer

  try {
    const response = await fetch(url.href + '.gz')

    if (!response.ok) {
      throw new Error('HTTP ' + response.status)
    }

    const bytes = new Uint8Array(await response.arrayBuffer())

    // Check whether the file is still compressed
    if (bytes[0] === 31 && bytes[1] === 139) {
      const stream = new Response(bytes).body.pipeThrough(
        new DecompressionStream('gzip')
      )

      buffer = await new Response(stream).arrayBuffer()
    } else {
      // The server already decompressed the file
      buffer = bytes.buffer
    }

    // Validate the GLB file
    if (
      buffer.byteLength < 12 ||
      new DataView(buffer).getUint32(0, true) !== 0x46546c67
    ) {
      throw new Error('Invalid GLB file')
    }
  } catch (error) {
    console.warn('Loading original model instead', url.href, error)

    return loader.loadAsync(url.href)
  }

  return loader.parseAsync(buffer, new URL('.', url).href)
}

// Load all three models simultaneously
export function loadVelpetModels (loader, base) {
  return Promise.all([
    loadModel(loader, base + 'Models/dog/source/model.glb'),
    loadModel(loader, base + 'Models/german/source/model.glb'),
    loadModel(loader, base + 'Models/terrier/source/scene 14.glb')
  ])
}
