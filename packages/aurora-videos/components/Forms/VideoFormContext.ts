import { createContext, useContext } from 'react';

export interface VideoFormContextValue {
  /**
   * Called when the editor removes the address of the video, with the values
   * of the form at that moment: the video's form goes back to the address
   * step.
   */
  onVideoUrlRemoved: (values: Record<string, unknown>) => void;
}

/**
 * Provided by the add and edit forms of the video types, around the default
 * form. Outside them, such as in a block, it is `null`.
 */
export const VideoFormContext = createContext<VideoFormContextValue | null>(
  null,
);

export function useVideoFormContext(): VideoFormContextValue | null {
  return useContext(VideoFormContext);
}
