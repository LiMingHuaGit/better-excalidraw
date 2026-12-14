export type LoadCanvasMessage = {
  type: "BETTER_EXCALIDRAW_LOAD_CANVAS";
  token: string;
  fileName: string;
  content: string;
};

export type CaptureCanvasMessage = {
  type: "BETTER_EXCALIDRAW_CAPTURE_CANVAS";
  token: string;
};

export type SaveStatusMessage = {
  type: "BETTER_EXCALIDRAW_SET_SAVE_STATUS";
  visible: boolean;
  text?: string;
};

export type PingMessage = {
  type: "BETTER_EXCALIDRAW_PING";
};

export type OpenSidePanelMessage = {
  type: "BETTER_EXCALIDRAW_OPEN_SIDE_PANEL";
};

export type WorkspaceMessage =
  | LoadCanvasMessage
  | CaptureCanvasMessage
  | SaveStatusMessage
  | OpenSidePanelMessage
  | PingMessage;

export type MessageResponse =
  | { ok: true; token?: string; content?: string }
  | { ok: false; error: string };
