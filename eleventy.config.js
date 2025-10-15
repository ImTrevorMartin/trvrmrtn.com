import { HtmlBasePlugin } from "@11ty/eleventy";
import { InputPathToUrlTransformPlugin } from "@11ty/eleventy";

export default function (config) {
  config.addPlugin(InputPathToUrlTransformPlugin);
  config.addPlugin(HtmlBasePlugin);

  config.addPassthroughCopy("css");
};
