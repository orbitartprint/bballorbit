export type ParquetTheme = "hardwood" | "matte-ash" | "gray-wood";

export const parquetColors = {
  "hardwood": {
    frame: "#dbbb84", base: "#ddbc82",
    boards: ["#d9b77d", "#e0bf86", "#dcbc85", "#e3c58d", "#d8b67e", "#dfc18c"],
    seam: "#80613b", grain: "#977145", highlight: "#ffeed0",
  },
  "matte-ash": {
    frame: "#d7bf9c", base: "#dbc3a0",
    boards: ["#d5bb97", "#dec7a4", "#d8c09e", "#e0caaa", "#d6bd9b", "#ddc5a5"],
    seam: "#7d6754", grain: "#967e65", highlight: "#fbeddb",
  },
  "gray-wood": {
    frame: "#e5e7eb", base: "#d7d8d2",
    boards: ["#d4d5ce", "#d9d9d2", "#d8d8d2", "#dddcd4", "#d2d3cf", "#dcdcd5"],
    seam: "#6f7670", grain: "#747a74", highlight: "#f8faf3",
  },
};

export const isParquetTheme = (theme: string): theme is ParquetTheme =>
  theme === "hardwood" || theme === "matte-ash" || theme === "gray-wood";
