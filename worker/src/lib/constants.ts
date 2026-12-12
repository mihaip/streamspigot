export const APP_NAME = "Stream Spigot";

// NNW strips inline color and forces its theme accent color on links and descendants.
// Override the default macOS/iOS theme variables on username links only. CanvasText
// follows light/dark mode; the direct color declaration is a fallback for other readers.
export const USER_LINK_STYLE =
    "color:CanvasText;--accent-color:CanvasText;--secondary-accent-color:CanvasText";
