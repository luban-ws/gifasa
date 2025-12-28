import React, { Component } from 'react';
import CircularProgressbar from 'react-circular-progressbar';
import gifshot from 'gifshot';
import styles from './styles.module.scss';

interface State {
  activeDropZone: boolean;
  captureProgress: number | null;
  saving: boolean;
}

export default class Index extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      activeDropZone: false,
      captureProgress: null,
      saving: false,
    };
    console.log('Home component initialized');
  }

  componentDidMount() {
    console.log('Home component mounted');
  }

  ondragover = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const { activeDropZone } = this.state;
    // Check if dragging files (not text or other content)
    if (
      e.dataTransfer.types.includes('Files') &&
      e.dataTransfer.items.length === 1
    ) {
      if (!activeDropZone) {
        this.setState({ activeDropZone: true });
      }
    }
    return false;
  };

  ondrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const { activeDropZone, saving } = this.state;
    if (activeDropZone) {
      this.setState({ activeDropZone: false });
    }

    // Check if electronAPI is available (from preload script)
    if (!window.electronAPI) {
      console.error(
        'electronAPI is not available. Make sure preload script is loaded.'
      );
      alert(
        'electronAPI is not available. Please check the console for details.'
      );
      return;
    }

    // Check if files were dropped
    if (!e.dataTransfer.files || e.dataTransfer.files.length === 0) {
      console.error('No files dropped');
      return;
    }

    const file = e.dataTransfer.files[0];
    const filePath = (file as any).path; // Electron adds .path property to File objects

    if (!filePath) {
      console.error('File path is not available. File:', file);
      alert('Cannot get file path. Please try again.');
      return;
    }

    console.log('Dropped file path:', filePath);
    const pathParts = window.electronAPI.pathSplit(filePath);
    const outputPath = window.electronAPI.pathJoin(...pathParts.slice(0, -1));

    console.log('Processing video file:', filePath);

    window.electronAPI
      .getVideoDimensions(filePath)
      .then(({ width, height }: { width: number; height: number }) => {
        return window
          .electronAPI!.getVideoDuration(filePath)
          .then((videoDuration: number) => {
            gifshot.createGIF(
              {
                gifWidth: width,
                gifHeight: height,
                video: filePath,
                numFrames:
                  (Math.round(videoDuration) * 1000) / 100 -
                  Math.round(videoDuration) * 2,
                progressCallback: (captureProgress: number) => {
                  this.setState({ captureProgress });
                  if (captureProgress === 1) {
                    this.setState({ captureProgress: null });
                  }
                  if (!saving) {
                    this.setState({ saving: true });
                  }
                },
              },
              (obj: any) => {
                if (!obj.error) {
                  let outputFileName = '';
                  const gifPath = `${filePath}.gif`;
                  if (window.electronAPI!.fileExists(gifPath)) {
                    const fileName = window.electronAPI!.pathBasename(filePath);
                    outputFileName = `${fileName}-${Math.floor(
                      Math.random() * 899999 + 100000
                    )}`;
                  } else {
                    outputFileName = window.electronAPI!.pathBasename(filePath);
                  }
                  window.electronAPI!.saveGifFile(
                    obj.image,
                    outputPath,
                    outputFileName,
                    () => {
                      this.setState({ saving: false });
                    }
                  );
                }
              }
            );
            return true;
          })
          .catch((error: Error) => {
            console.log(error);
          });
        return true;
      })
      .catch((error: Error) => {
        console.log(error);
      });
  };

  ondragleave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const { activeDropZone } = this.state;
    if (activeDropZone) {
      this.setState({ activeDropZone: false });
    }
    return false;
  };

  render() {
    const { activeDropZone, captureProgress, saving } = this.state;
    return (
      <div
        onDragEnter={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onDragOver={this.ondragover}
        onDrop={this.ondrop}
        onDragLeave={this.ondragleave}
        className={`${styles.container}`}
        style={{
          border: activeDropZone ? '5px solid #2f7cf6' : 'none',
          WebkitAppRegion: 'no-drag' as any, // Make drop zone non-draggable so drag events work
        }}
      >
        {captureProgress !== null && captureProgress !== undefined && (
          <div className={styles.progressbarWrapper}>
            <CircularProgressbar
              percentage={Math.max(
                0,
                Math.min(100, Math.round(captureProgress * 100 * 10) / 10)
              )}
              text={`${Math.round(captureProgress * 100 * 10) / 10}%`}
              strokeWidth={2.5}
              styles={{
                text: {
                  fill: '#2f7cf6',
                  dominantBaseline: 'middle' as const,
                  textAnchor: 'middle' as const,
                  fontSize: 18,
                },
                path: {
                  stroke: '#2f7cf6',
                },
                trail: {
                  stroke: 'transparent',
                },
              }}
            />
          </div>
        )}
        {saving && !captureProgress && (
          <p className={styles.centerText}>Saving...</p>
        )}
        {!saving && (
          <p className={styles.centerText}>Drop a Video to Convert to GIF</p>
        )}
      </div>
    );
  }
}
