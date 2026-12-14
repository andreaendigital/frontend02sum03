// jestSetupEnv.js
// ORDEN IMPORTANTE: TextEncoder primero, luego todo lo demás.

// 1. TextEncoder / TextDecoder (requeridos por undici y MSW)
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// 2. ReadableStream / TransformStream / WritableStream (requeridos por MSW v2)
const { ReadableStream, TransformStream, WritableStream } = require('stream/web');
global.ReadableStream  = ReadableStream;
global.TransformStream = TransformStream;
global.WritableStream  = WritableStream;

// 3. Fetch API completa via undici
const { fetch, Request, Response, Headers, FormData } = require('undici');
global.fetch    = fetch;
global.Request  = Request;
global.Response = Response;
global.Headers  = Headers;
global.FormData = FormData;

// 4. BroadcastChannel si no está definido (jsdom puede no tenerlo)
if (typeof global.BroadcastChannel === 'undefined') {
  global.BroadcastChannel = class BroadcastChannel {
    constructor() {}
    postMessage() {}
    close() {}
    addEventListener() {}
    removeEventListener() {}
  };
}
