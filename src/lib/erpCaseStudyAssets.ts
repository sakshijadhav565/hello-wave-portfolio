type AssetPointer = { url: string };

const assetModules = import.meta.glob<AssetPointer>(
  "../assets/erp-case-study/*.jpg.asset.json",
  { eager: true, import: "default" },
);

const assetUrls = Object.fromEntries(
  Object.entries(assetModules).map(([path, asset]) => [
    path.slice(path.lastIndexOf("/") + 1).replace(".asset.json", ""),
    asset.url,
  ]),
) as Record<string, string>;

export function getErpCaseStudyImage(filename: string): string {
  return assetUrls[filename] ?? "";
}