export const ASSET_PATH = `${import.meta.env.BASE_URL}assets/`

export const asset = (fileName: string) => `${ASSET_PATH}${fileName}`
