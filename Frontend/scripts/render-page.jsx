import React from "react";
import { PassThrough } from "node:stream";
import { text } from "node:stream/consumers";
import { renderToPipeableStream } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App from "../src/App.jsx";

export async function renderPage(path) {
  const context = {};
  const output = new PassThrough();
  const stream = renderToPipeableStream(
    <HelmetProvider context={context}><App initialPath={path} /></HelmetProvider>,
    {
      onAllReady() { stream.pipe(output); },
      onError(error) { output.destroy(error); },
    },
  );
  const body = await text(output);
  const { title, meta, link, script } = context.helmet;
  return { body, head: [title, meta, link, script].map(tag => tag.toString()).join("\n") };
}
