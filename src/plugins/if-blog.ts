import path from "path";
import { type MdastPluginDefinition, type PluginFactoryContext } from "satteri";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export function ifBlog(...plugins: MdastPluginDefinition[]) {
  return (ctx: PluginFactoryContext): MdastPluginDefinition[] => {
    const rel = path.relative(BLOG_DIR, ctx.fileURL!.pathname);
    if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return [];

    return plugins;
  };
}
