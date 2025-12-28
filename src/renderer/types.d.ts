declare module 'base64image-to-file' {
  export default function base64ImageToFile(
    base64: string,
    outputPath: string,
    fileName: string,
    callback: () => void
  ): void;
}

declare module 'get-video-dimensions' {
  export default function getDimensions(
    filePath: string
  ): Promise<{ width: number; height: number }>;
}

declare module 'gifshot' {
  interface GifshotOptions {
    gifWidth: number;
    gifHeight: number;
    video: string;
    numFrames: number;
    progressCallback?: (progress: number) => void;
  }

  interface GifshotResult {
    error?: boolean;
    image?: string;
  }

  export function createGIF(
    options: GifshotOptions,
    callback: (result: GifshotResult) => void
  ): void;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.module.scss' {
  const content: { [className: string]: string };
  export default content;
}

declare module 'redux-logger' {
  import { Middleware } from 'redux';
  export function createLogger(options?: any): Middleware;
}

declare module 'connected-react-router' {
  import { Component, ReactNode } from 'react';
  import { History } from 'history';

  export interface ConnectedRouterProps {
    history: History;
    children?: ReactNode;
  }

  export class ConnectedRouter extends Component<ConnectedRouterProps> {}
}

// Electron API exposed by preload script
interface ElectronAPI {
  getVideoDimensions: (
    filePath: string
  ) => Promise<{ width: number; height: number }>;
  getVideoDuration: (filePath: string) => Promise<number>;
  saveGifFile: (
    base64Image: string,
    outputPath: string,
    fileName: string,
    callback: () => void
  ) => void;
  fileExists: (filePath: string) => boolean;
  pathJoin: (...paths: string[]) => string;
  pathDirname: (filePath: string) => string;
  pathBasename: (filePath: string) => string;
  pathSplit: (filePath: string) => string[];
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
    __ENV__?: {
      NODE_ENV: string;
      HOT: boolean;
      PORT: number;
    };
  }
}
