/** "My Shop" → "my-shop". A name with nothing npm accepts, such as "متجري", becomes "my-app". */
export function toPackageName(folderName: string): string {
  const name = folderName
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^[._-]+|[-]+$/g, "");
  return name || "my-app";
}
