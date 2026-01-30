
import { SceneType, StorySegment } from './types';

export const STORY_SEGMENTS: StorySegment[] = [
  {
    id: SceneType.POINTS,
    title: "GL_POINTS",
    text: "We begin with the most fundamental output primitive: the Point. In computer graphics, a point is defined by its coordinates, P(x,y). While it represents a single position, it is rendered by illuminating a pixel on the screen.",
    voiceName: 'Kore'
  },
  {
    id: SceneType.LINES,
    title: "GL_LINES",
    text: "A Line is a straight path between two endpoints. It is the core primitive used in wireframe models. Using GL_LINES, OpenGL connects pairs of vertices. To the viewer, it appears smooth, but the hardware must determine which specific pixels to turn on.",
    voiceName: 'Puck'
  },
  {
    id: SceneType.STRIP,
    title: "GL_LINE_STRIP",
    text: "When we connect multiple line segments end-to-end, we create a Polyline Strip. Using GL_LINE_STRIP, each new vertex is automatically connected to the previous one. This is essential for rendering continuous paths.",
    voiceName: 'Charon'
  },
  {
    id: SceneType.LOOP,
    title: "GL_LINE_LOOP",
    text: "The Line Loop is a closed polyline where the last point is automatically connected to the first. It is an efficient way to define boundaries. Note that in OpenGL, a closed polyline defined this way cannot be filled like a surface.",
    voiceName: 'Kore'
  },
  {
    id: SceneType.POLYGON,
    title: "GL_POLYGON",
    text: "To create solid surfaces, we use the Polygon primitive. Unlike line loops, polygons are a set of segments that enclose an area which can be filled with color or patterns. This allows us to move from wireframes to solid 3D objects.",
    voiceName: 'Puck'
  },
  {
    id: SceneType.ATTRIBUTES,
    title: "Primitive Attributes",
    text: "Every output primitive has specific Attributes. For lines, this includes thickness—set by glLineWidth—as well as color and type. These attributes are vital for distinguishing data layers in engineering schematics.",
    voiceName: 'Charon'
  },
  {
    id: SceneType.DDA,
    title: "DDA Algorithm",
    text: "Now we address the Rasterization Problem. The DDA algorithm is an incremental approach that uses the slope-intercept equation. It steps in unit increments and rounds coordinates. However, this rounding can cause a stair-step appearance known as the jaggies.",
    voiceName: 'Kore'
  },
  {
    id: SceneType.BRESENHAM_LINE,
    title: "Bresenham’s Line Algorithm",
    text: "Bresenham’s Algorithm is a highly efficient alternative that uses only integer calculations. It relies on a Decision Parameter to determine which pixel is closer to the ideal line path. This avoids time-consuming math.",
    voiceName: 'Puck'
  },
  {
    id: SceneType.BRESENHAM_CIRCLE,
    title: "Bresenham’s Circle Algorithm",
    text: "For curved primitives like circles, efficiency is key. We utilize 8-way symmetry, calculating the math for only one 45 degree octant. The algorithm then mirrors those points to the other seven positions.",
    voiceName: 'Charon'
  },
  {
    id: SceneType.WAVEFORM,
    title: "Signal Waveform Visualization",
    text: "Finally, we see these principles in a practical application: a Signal Waveform. By using GL_LINE_STRIP and mathematical functions like sine, we transform geometric primitives into dynamic visualizations.",
    voiceName: 'Kore'
  },
  {
    id: SceneType.SUMMARY,
    title: "KNOWLEDGE_RECAP",
    text: "Our journey through the raster pipeline concludes. From the singular Point to complex Polygons, and the mathematical beauty of Bresenham's logic, we've seen how code becomes light. The digital world is built pixel by pixel.",
    voiceName: 'Puck'
  }
];
