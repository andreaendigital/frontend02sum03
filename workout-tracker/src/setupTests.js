// setupTests.js - Configuración global de Jest

// Node 20 tiene fetch nativo en globalThis pero jsdom puede no propagarlo.
// Lo asignamos explícitamente si falta.
if (typeof global.fetch === 'undefined' && typeof globalThis.fetch !== 'undefined') {
  global.fetch    = globalThis.fetch;
  global.Request  = globalThis.Request;
  global.Response = globalThis.Response;
  global.Headers  = globalThis.Headers;
}

// Polyfill TextEncoder / TextDecoder si jsdom no los expone
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}

// ReadableStream necesario por MSW
if (typeof global.ReadableStream === 'undefined') {
  const { ReadableStream } = require('stream/web');
  global.ReadableStream = ReadableStream;
}

// Matchers extendidos de jest-dom
require('@testing-library/jest-dom');
