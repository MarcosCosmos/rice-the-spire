import packageLock from "../../package-lock.json" with { type: "json" };
type PackageName = keyof typeof packageLock.packages;
const targets = Object.keys(packageLock.packages[""].dependencies);

const commonImports = Object.fromEntries(
  targets.flatMap((name) => {
    const path = ("node_modules/" + name) as PackageName;
    const details = packageLock.packages[path] as { version: string };
    const version = details.version;
    return [
      [name, `https://esm.sh/${name}@${version}`],
      [`${name}/`, `https://esm.sh/${name}@${version}/`],
    ];
  }),
);

export const prodImports = {
  ...commonImports,
  "@rice-the-spire": "./assets/rice-the-spire.js",
  zebar:
    "https://esm.sh/gh/MarcosCosmos/zebar@wayland-port/packages/client-api?1",
  "zebar/":
    "https://esm.sh/gh/MarcosCosmos/zebar@wayland-port/packages/client-api/?1",
};

export const devImports = {
  ...commonImports,
  "@rice-the-spire": "http://127.0.0.1:5173/src/index.ts",
  "@rice-the-spire/widgets/": "http://127.0.0.1:5173/src/zebar/widgets/?1",
  "zebar/":
    "https://esm.sh/gh/MarcosCosmos/zebar@wayland-port/packages/client-api/?1",
};

export const externalsRegex = new RegExp(
  `(${targets.map((x) => `^${x}`).join("|")}|^@rice-the-spire)(/.*)?`,
);

export const transformHtml = (
  html: string,
  imports: Record<string, string>,
  widget?: string,
) => {
  const fullImports = {
    imports,
  };
  const json = JSON.stringify(fullImports, null, 2);
  if (widget) {
    html = html.replace("{widget}", widget);
  }

  return html.replace(
    "<!-- import map -->",
    `<script type="importmap">
${json}
    </script>
`,
  );
};
