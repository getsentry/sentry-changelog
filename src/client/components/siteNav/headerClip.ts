let holds = 0;

/**
 * Keeps the bar where it is through scroll events the reader didn't cause.
 * Call the returned function to let go.
 */
export function holdHeaderClip(): () => void {
  holds += 1;
  let released = false;
  return () => {
    if (!released) {
      released = true;
      holds -= 1;
    }
  };
}

export const headerClipHeld = () => holds > 0;
