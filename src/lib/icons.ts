export const ICON_NAMES = [
  "folder",
  "close",
  "heart-rate",
  "stethoscope",
  "flask",
  "brain",
  "ai-chat",
  "medical-bag",
  "time-circle",
  "arrow-up-right",
  "trend-up",
  "plus",
  "fire",
  "wind",
  "arrow-right",
  "notification",
  "user",
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export const ICON_LABELS: Record<IconName, string> = {
  folder: "Folder",
  close: "Close",
  "heart-rate": "Heart rate",
  stethoscope: "Stethoscope",
  flask: "Chemistry flask",
  brain: "Brain",
  "ai-chat": "Ai chat",
  "medical-bag": "Medical bag",
  "time-circle": "Time Circle",
  "arrow-up-right": "Arrow Up Right",
  "trend-up": "trend up",
  plus: "Plus",
  fire: "fire",
  wind: "Wind",
  "arrow-right": "Arrow Right",
  notification: "Notification",
  user: "user",
};

/** Native SVG pixel sizes from Figma. Do not override these on the img. */
export const ICON_ASSETS: Record<
  IconName,
  { src: string; width: number; height: number }
> = {
  folder: { src: "/icons/folder.svg", width: 20.697, height: 20.669 },
  close: { src: "/icons/close.svg", width: 24, height: 24 },
  "heart-rate": { src: "/icons/heart-rate.svg", width: 24, height: 24 },
  stethoscope: { src: "/icons/stethoscope.svg", width: 24, height: 24 },
  flask: { src: "/icons/flask.svg", width: 24, height: 24 },
  brain: { src: "/icons/brain.svg", width: 24, height: 24 },
  "ai-chat": { src: "/icons/ai-chat.svg", width: 24, height: 24 },
  "medical-bag": { src: "/icons/medical-bag.svg", width: 24, height: 24 },
  "time-circle": { src: "/icons/time-circle.svg", width: 24, height: 24 },
  "arrow-up-right": { src: "/icons/arrow-up-right.svg", width: 24, height: 24 },
  "trend-up": { src: "/icons/trend-up.svg", width: 24, height: 24 },
  plus: { src: "/icons/plus.svg", width: 24, height: 24 },
  fire: { src: "/icons/fire.svg", width: 24, height: 24 },
  wind: { src: "/icons/wind.svg", width: 24, height: 24 },
  "arrow-right": { src: "/icons/arrow-right.svg", width: 24, height: 24 },
  notification: { src: "/icons/notification.svg", width: 18.5, height: 21.5 },
  user: { src: "/icons/user.svg", width: 24, height: 24 },
};
