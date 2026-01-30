
# Pixel Journey: The Rasterization Story

An interactive, educational storytelling platform that visualizes the fundamental primitives and algorithms of Computer Graphics.

## 🚀 Getting Started

### Prerequisites
- Modern Browser with **Web Audio API** and **IndexedDB** support.
- Microphone access (required for Admin Voice Calibration).

### Configuration
1. **Admin Access**:
   - Locate the discrete `Admin_Access` button at the bottom-right of the landing page.
   - Enter the system password: `maarifa`.
2. **Voice Calibration**:
   - Once logged in, click `Config_Voices`.
   - Record narrations for each segment of the computer graphics journey.
   - Click `DEPLOY_PROFILE` to persist your recordings to the local database.
3. **Experience the Journey**:
   - As a standard user (viewer), click `INITIALIZE RENDER` to watch the narrated animations.

## 📂 File Structure Explained

- `/components`: Contains all visual scene logic (SVG/Canvas/Framer Motion).
  - `SceneLineLoop.tsx`: Demonstrates closed polyline assembly.
  - `SceneRasterGrid.tsx`: Visualizes DDA and Bresenham rasterization logic.
  - `SceneSummary.tsx`: A high-tech recap of all learned concepts.
- `/services`:
  - `databaseService.ts`: Uses **IndexedDB** to store binary sound profiles.
  - `sfxService.ts`: Procedural audio generation for UI feedback.
  - `audioService.ts`: Low-level binary audio decoding.
- `constants.tsx`: Narrative script and segment IDs.
- `types.ts`: Central TypeScript definitions for the system.

## 🛠 Future Configurations
- **Shader Integration**: Replace static SVG primitives with WebGL/GLSL shaders for high-performance pixel-level control.
- **Global Sync**: Replace local IndexedDB with a cloud-based storage (e.g., Firebase) to allow shared admin profiles across different devices.
- **Multi-lingual Script**: Expand `constants.tsx` to support `recordings_en`, `recordings_fr`, etc.

## 👥 Team Work Division (7 Members)

To scale this project, we recommend splitting responsibilities as follows:

| Role | Responsibility |
| :--- | :--- |
| **1. Lead Architect** | Integration, App-level state, and cross-component communication. |
| **2. UI/UX Engineer** | Landing page design, Admin Panel styling, and Framer Motion transitions. |
| **3. Graphics Specialist** | Implementation of SVG/Canvas primitives (DDA, Bresenham, Circle components). |
| **4. Audio Engineer** | Web Audio API management, recording logic, and procedural SFX development. |
| **5. Data Specialist** | IndexedDB management, persistence logic, and database schema versioning. |
| **6. Narrative & Content** | Technical script writing, educational accuracy, and tutorial sequence design. |
| **7. QA & Performance** | Cross-browser testing, accessibility (ARIA), and animation frame-rate optimization. |

---
*Built with ❤️ for Computer Graphics education.*
