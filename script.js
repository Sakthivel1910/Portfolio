/**
 * SAKTHIVEL — Deep Space Zero-Gravity Portfolio
 * Stars, Asteroids, Spaceships & Borderless Floating Media Engine
 */

'use strict';

// =============================================================================
// 1. GAMES CATALOG DATA (4 UNITY GAMES — BORDERLESS IN SPACE)
// =============================================================================
const GAMES_DATA = [
  {
    id: 1,
    num: "GAME 01",
    year: "2026",
    title: "Last Light",
    icon: "assets/games/Last%20Light%20Icon.png",
    spec1: "Unity 6 • C# Scripting",
    spec2: "First-Person Psychological Horror • Play Store Release",
    trailer: "assets/games/LastLight_PlayStore_Trailer.mp4",
    playStorePending: true,
    photoSlots: 3,
    screens: [],
    desc: "First-person 3D psychological horror game developed in Unity. Features dynamic volumetric flashlight illumination, interactive room electrical switch boxes, immersive spatial audio, and intelligent ghost AI behavior. Currently in progress for Google Play Store release."
  },
  {
    id: 2,
    num: "GAME 02",
    year: "2024",
    title: "Rush Runner",
    spec1: "Unity 2D • C# Scripting",
    spec2: "Mobile Endless Runner",
    playUrl: "https://play.unity.com/en/games/02ab2b67-f684-46e3-a1f5-f95cad5e8527/rush-runner",
    screens: [
      "assets/games/rush_runner_main.png",
      "assets/games/rush_runner_1.png",
      "assets/games/rush_runner_2.png",
      "assets/games/rush_runner_3.png"
    ],
    desc: "A fast-paced 2D endless runner where players navigate through obstacles while aiming for high scores. Features smooth controls, increasing difficulty, and engaging visuals built with Unity and C#, focused on responsive gameplay and performance optimization."
  },
  {
    id: 3,
    num: "GAME 03",
    year: "2023",
    title: "Crazy Ball",
    spec1: "Unity 3D • C# Scripting",
    spec2: "Isometric Action Survival • Includes Slicer Mode",
    playUrl: "https://play.unity.com/en/games/7035b21b-9bae-41e2-840a-0f85b9f73be0/games",
    screens: [
      "assets/games/crazy_ball_main.png",
      "assets/games/crazy_ball_1.png",
      "assets/games/crazy_ball_2.png",
      "assets/games/crazy_ball_3.png",
      "assets/games/slicer_main.png"
    ],
    desc: "Developed a 3D isometric ball game where players control a sphere, encountering enemies and surviving progressive waves of challenges with escalating difficulty curves and responsive arena combat mechanics. Also includes the fast-paced Slicer mode featuring real-time blade velocity tracking, dynamic 3D mesh splitting, hazard avoidance, and combo score multipliers."
  }
];

// =============================================================================
// 2. ALL 11 3D MODELS (EVERY MODEL FLOATING DIRECTLY IN SPACE, NO OUTER BOX)
// =============================================================================
const GPU_RENDER_BADGE = "NVIDIA GeForce GTX 1650";

const MODELS_DATA = [
  {
    id: 1,
    num: "MODEL 01",
    engine: "Cycles Engine • Community 3D Showcase",
    title: "G-Forge Developer Community 3D Emblem",
    period: "2023 to 2024",
    category: "Hard-Surface Modeling",
    imgSub: "Metallic Emblems & Core Emblem PBR",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/gforge_logo_video.mp4",
    image: "assets/blender/gforge_logo_profile.png",
    desc: "Hard-surface 3D identity and emblem modeled for the G-Forge Developer Community, featuring metallic bevels, brand geometry, and studio lighting presentation."
  },
  {
    id: 2,
    num: "MODEL 02",
    engine: "Cycles Engine • Studio Showcase",
    title: "Office Stapler 3D",
    period: "2023 to 2024",
    category: "Hard-Surface Modeling",
    imgSub: "Matte Plastic & Chrome Steel",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/stapler_turntable.mp4",
    image: "assets/blender/stapler_profile.png",
    desc: "High-precision hard-surface 3D stapler model with realistic spring mechanism, metallic inner channel, and studio presentation."
  },
  {
    id: 3,
    num: "MODEL 03",
    engine: "Cycles Engine • Studio Showcase",
    title: "Precision Ballpoint Pen 3D",
    period: "2023 to 2024",
    category: "Sub-D Metallic Shader",
    imgSub: "Brushed Metal & Grip Texture",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/pen_turntable.mp4",
    image: "assets/blender/pen_profile.png",
    desc: "Sub-division metallic ballpoint pen model featuring knurled grip detailing, realistic brushed metal shaders, and 360° presentation."
  },
  {
    id: 4,
    num: "MODEL 04",
    engine: "Cycles Engine • Architectural Showcase",
    title: "Zudio Commercial Retail Store 3D",
    period: "2023 to 2024",
    category: "Interior & Exterior Layout",
    imgSub: "Retail Lighting & Storefront Design",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/new_zudio_turntable.mp4",
    image: "assets/blender/zudio_profile.png",
    desc: "Architectural and interior 3D modeling of a Zudio commercial retail store, showcasing apparel display fixtures, branded storefront signage, and realistic retail lighting."
  },
  {
    id: 5,
    num: "MODEL 05",
    engine: "Cycles Engine • Studio Animation",
    title: "Realistic Studio Camera",
    period: "2023 to 2024",
    category: "Sub-D Hard-Surface",
    imgSub: "Optical Glass BSDF • Studio Lighting",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/camera_turntable.mp4",
    image: "assets/blender/camera_profile.png",
    desc: "Photorealistic sub-division hard-surface 3D camera modeling with optical glass refraction shaders, studio 3-point lighting, and 360° Cycles animation."
  },
  {
    id: 6,
    num: "MODEL 06",
    engine: "Cycles Engine • Product CAD Showcase",
    title: "9V HW Battery 3D Model",
    period: "2023 to 2024",
    category: "PBR Material Textures",
    imgSub: "Metallic Terminal Contacts & Wrap",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/product_hw_turntable.mp4",
    image: "assets/blender/hw_battery_profile.png",
    desc: "Detailed 3D model of a standard 9V HW battery, featuring realistic metallic snap terminals, intricate casing graphics, and smooth PBR textures optimized for product renders."
  },
  {
    id: 7,
    num: "MODEL 07",
    engine: "Cycles Engine • Product Showcase",
    title: "Liquid Hand Wash Dispenser",
    period: "2023 to 2024",
    category: "Translucent Plastic BSDF",
    imgSub: "Dispenser Pump & Fluid Refraction",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/handwash_video.mp4",
    image: "assets/blender/handwash_image.png",
    desc: "Realistic 3D Hand Wash pump dispenser model with translucent liquid plastic shading, dispenser nozzle detailing, and smooth product visualization."
  },
  {
    id: 8,
    num: "MODEL 08",
    engine: "Eevee Engine • Jewelry Showcase",
    title: "Gold Pendant & Chain",
    period: "2023 to 2024",
    category: "High-IOR Gold Shader",
    imgSub: "Micro-surface Engraving & Caustics",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/gold_chain_turntable.mp4",
    image: "assets/blender/gold_chain_profile.png",
    desc: "Intricate 3D gold pendant and faceted necklace chain model with high-specular metallic reflections, micro-surface engraving, and 360° presentation."
  },
  {
    id: 9,
    num: "MODEL 09",
    engine: "Cycles Engine • Industrial Rig Showcase",
    title: "Mechanical Gear & Rig Assembly",
    period: "2023 to 2024",
    category: "Precision Industrial Rig",
    imgSub: "High-Tolerance Interlocking Teeth",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/machinery_video.mp4",
    image: "assets/blender/machinery_image.png",
    desc: "Complex multi-stage mechanical gear assembly and articulated industrial rig model, designed with high-tolerance interlocking teeth and technical precision."
  },
  {
    id: 10,
    num: "MODEL 10",
    engine: "Cycles Engine • Cinematic Flythrough",
    title: "Night Architecture & Volumetric Lighting",
    period: "2023 to 2024",
    category: "Atmospheric Lighting",
    imgSub: "Exterior PBR Shaders & Dark Volumetrics",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/building_turntable.mp4",
    image: "assets/blender/building_profile.png",
    desc: "Exterior night architecture featuring dark volumetric atmospheric lighting alongside high-fidelity structural materials and architectural camera flythrough."
  },
  {
    id: 11,
    num: "MODEL 11",
    engine: "Cycles Engine • 360° Interior Showcase",
    title: "Realistic 3D Hostel Room",
    period: "2023 to 2024",
    category: "Cozy Ambient Lighting",
    imgSub: "Custom Props & Warm Palette",
    gpu: GPU_RENDER_BADGE,
    video: "assets/blender/room_turntable.mp4",
    image: "assets/blender/room_profile.png?v=2",
    desc: "Realistic 3D hostel room interior featuring custom furniture modeling, ambient warm lighting, props, and detailed 360° presentation. (Bonus quirk: a tiny bit of render noise snuck into the final pass—consider it extra cozy hostel grain!)"
  }
];

// =============================================================================
// 3. STILL-RENDER 3D MODELS (TITLE-ONLY + TOPOLOGY HOVER READY)
// =============================================================================
const IMAGE_ONLY_MODELS_DATA = [
  { id: "car", title: "Sports Car", period: "2023 to 2024", image: "assets/blender/car_profile.png", topologyImage: null },
  { id: "repellent", title: "Mosquito Repellent", period: "2023 to 2024", image: "assets/blender/repellent_profile.png", topologyImage: null },
  { id: "watercan", title: "Water Can", period: "2023 to 2024", image: "assets/blender/water_can_profile.png", topologyImage: null },
  { id: "idcard", title: "Student ID Card", period: "2023 to 2024", image: "assets/blender/id_card_profile.png", topologyImage: null },
  { id: "gear", title: "Industrial Gear Component", period: "2023 to 2024", image: "assets/blender/gear_component.png", topologyImage: null },
  { id: "weapon", title: "Tactical Combat Weapon", period: "2023 to 2024", image: "assets/blender/gun_profile.png", topologyImage: null },
  { id: "espresso", title: "Espresso Coffee Maker", period: "2023 to 2024", image: "assets/blender/Espresso%20Coffee%20Maker.png", topologyImage: null },
  { id: "clock", title: "Analog Desk Clock", period: "2023 to 2024", image: "assets/blender/Clock.png?v=2", topologyImage: null }
];

// =============================================================================
// 4. 2D GAME WORKS PACK (32 PHOTOSHOP SPRITES)
// =============================================================================
const ASSETS_2D_BASE = "assets/blender/2D%20Game%20Assets/";
const ASSETS_2D_DATA = [
  { id: "building_1", file: "building _1.png", name: "Corner Shopfront 01", cat: "architecture", catLabel: "Architecture", res: "383 × 222", desc: "Low-rise stylized corner shop block designed for foreground or midground side-scrolling street blocks." },
  { id: "building_2", file: "Building_2.png", name: "Two-Story Brick Block", cat: "architecture", catLabel: "Architecture", res: "426 × 382", desc: "Two-story brick residential facade with paneled entrance and gridded upper windows." },
  { id: "building_3", file: "Building_3.png", name: "Apartment Block 03", cat: "architecture", catLabel: "Architecture", res: "323 × 405", desc: "Vertical city apartment module built for rhythmic street height variation." },
  { id: "building_4", file: "Building_4.png", name: "Narrow Tower 04", cat: "architecture", catLabel: "Architecture", res: "292 × 541", desc: "Slender multi-floor tower sprite adding skyline silhouette diversity along scrolling levels." },
  { id: "building_5", file: "Building_5.png", name: "Commercial Midrise 05", cat: "architecture", catLabel: "Architecture", res: "372 × 597", desc: "Tall urban commercial building asset for dense city district zones." },
  { id: "building_6", file: "Building_6.png", name: "Grand Corner Complex", cat: "architecture", catLabel: "Architecture", res: "838 × 741", desc: "Large-footprint architectural landmark sprite ideal for spawn hubs or delivery checkpoints." },
  { id: "building_7", file: "Building_7.png", name: "Skyscraper Facade 07", cat: "architecture", catLabel: "Architecture", res: "881 × 1086", desc: "High-rise city hero structure grounding deep urban gameplay backdrops." },
  { id: "house", file: "House.png", name: "Wooden Saloon House", cat: "architecture", catLabel: "Architecture", res: "449 × 399", desc: "Timber-paneled storefront house with swinging double doors and rooftop balustrade." },
  { id: "pizza_bike", file: "pizza bicke.png", name: "Pizza Delivery Scooter", cat: "vehicles", catLabel: "Vehicles", res: "648 × 456", desc: "Hero delivery scooter sprite with mounted cargo box, detailed wheels, and glossy highlights." },
  { id: "car_1", file: "Car_1.png", name: "City Sedan 01", cat: "vehicles", catLabel: "Vehicles", res: "624 × 242", desc: "Clean side-profile passenger vehicle for active traffic lanes and ambient street motion." },
  { id: "car_2", file: "Car_2.png", name: "City Sedan 02", cat: "vehicles", catLabel: "Vehicles", res: "624 × 242", desc: "Alternate paint-scheme sedan sprite for varied multi-lane traffic spawning." },
  { id: "car_3", file: "Car_3.png", name: "Compact Cruiser 03", cat: "vehicles", catLabel: "Vehicles", res: "624 × 175", desc: "Low-slung compact city car sprite tuned for fast-paced runner obstacle variety." },
  { id: "streetlight", file: "Streetlight.png", name: "Classic Street Lamp", cat: "props", catLabel: "Street Props", res: "1007 × 1238", desc: "Tall primary streetlamp post anchoring sidewalk rhythm and lighting zones." },
  { id: "streetlight_2", file: "StreetLight_2.png", name: "Compact Lamp Post", cat: "props", catLabel: "Street Props", res: "45 × 137", desc: "Secondary narrow footpath lantern for alleyways and background depth." },
  { id: "post_1", file: "Post_1.png", name: "Wooden Sign Post 01", cat: "props", catLabel: "Street Props", res: "70 × 207", desc: "Modular signpost prop for directional markers or hazard placement." },
  { id: "post_2", file: "Post_2.png", name: "Utility Post 02", cat: "props", catLabel: "Street Props", res: "107 × 163", desc: "Foreground street post prop framing intersections and crosswalk edges." },
  { id: "open_board", file: "Open Board.png", name: "Storefront Open Sign", cat: "props", catLabel: "Street Props", res: "111 × 70", desc: "Interactive A-frame sidewalk sign indicating active shopfronts or delivery drop-offs." },
  { id: "shop_board", file: "Shop Bord.png", name: "Hanging Shop Banner", cat: "props", catLabel: "Street Props", res: "129 × 145", desc: "Wall/curbside retail board sprite adding visual storytelling to buildings." },
  { id: "dustbin", file: "Dustbin.png", name: "Street Trash Bin", cat: "props", catLabel: "Street Props", res: "294 × 222", desc: "Sidewalk utility bin prop for urban realism and micro jump obstacles." },
  { id: "table", file: "Table.png", name: "Outdoor Cafe Table", cat: "props", catLabel: "Street Props", res: "329 × 240", desc: "Sidewalk dining prop placed beside restaurant and shop facades." },
  { id: "compont_1", file: "Compont_1.png", name: "Street Curb Component", cat: "props", catLabel: "Street Props", res: "86 × 47", desc: "Modular detail component for UI markers, crates, or roadside trim." },
  { id: "bg_1", file: "Background.png", name: "Sky Gradient Backdrop", cat: "env", catLabel: "Sky & Nature", res: "1890 × 1417", desc: "Full-screen layered blue sky gradient backdrop serving as the base camera canvas." },
  { id: "bg_2", file: "SecondBackground.png", name: "Parallax Skyline Layer", cat: "env", catLabel: "Sky & Nature", res: "1808 × 1335", desc: "Cyan urban silhouette backdrop designed for slow-moving depth parallax scrolling." },
  { id: "land", file: "Land.png", name: "Cracked Asphalt Road", cat: "env", catLabel: "Sky & Nature", res: "1207 × 150", desc: "Tileable cracked stone and roadbed platform strip supporting all ground props and vehicles." },
  { id: "cloud_1", file: "Cloud_1.png", name: "Sky Cloud Cluster 01", cat: "env", catLabel: "Sky & Nature", res: "425 × 165", desc: "Large floating cloud sprite for parallax upper-atmosphere drift." },
  { id: "cloud_2", file: "Cloud_2.png", name: "Sky Cloud Cluster 02", cat: "env", catLabel: "Sky & Nature", res: "354 × 172", desc: "Mid-sized soft cloud layer for balanced sky framing." },
  { id: "cloud_3", file: "Cloud_3.png", name: "Sky Cloud Cluster 03", cat: "env", catLabel: "Sky & Nature", res: "283 × 148", desc: "Compact drifting cloud puff for high-altitude layering." },
  { id: "cloud_4", file: "Cloud_4.png", name: "Sky Cloud Cluster 04", cat: "env", catLabel: "Sky & Nature", res: "285 × 124", desc: "Elongated atmospheric cloud sprite for horizon variation." },
  { id: "bush_1", file: "Bush_1.png", name: "Street Shrub 01", cat: "env", catLabel: "Sky & Nature", res: "121 × 118", desc: "Rounded green bush sprite softening building corners and sidewalks." },
  { id: "bush_2", file: "Bush_2.png", name: "Tall Foliage Clump 02", cat: "env", catLabel: "Sky & Nature", res: "107 × 163", desc: "Taller ornamental bush asset framing doorways and lamp bases." },
  { id: "tree_1", file: "dray tree_1.png", name: "Stylized Tree 01", cat: "env", catLabel: "Sky & Nature", res: "143 × 306", desc: "Stylized roadside tree silhouette anchoring midground environment depth." },
  { id: "tree_2", file: "dray tree_2.png", name: "Stylized Tree 02", cat: "env", catLabel: "Sky & Nature", res: "159 × 343", desc: "Secondary branched tree variant providing organic contrast between blocks." }
];

// =============================================================================
// 5. DYNAMIC DEEP SPACE ENVIRONMENT (FLOATING BLINKING STARS & DRIFTING SMOKE)
// =============================================================================
function initSpaceUniverseCanvas() {
  const canvas = document.getElementById('space-universe-canvas');
  if (!canvas) return;

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance'
  }) || canvas.getContext('experimental-webgl');

  // Lightweight Canvas 2D fallback if WebGL is unavailable
  if (!gl) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.1 + 0.3,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -(Math.random() * 0.00008 + 0.00003),
      phase: Math.random() * Math.PI * 2
    }));
    let frame = 0;
    const drawFallback = () => {
      frame++;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.fillStyle = '#020409';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.x = (s.x + s.vx + 1) % 1;
        s.y = (s.y + s.vy + 1) % 1;
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.03 + s.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(drawFallback);
    };
    requestAnimationFrame(drawFallback);
    return;
  }

  const vertSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fragSrc = `
    precision highp float;
    varying vec2 v_uv;

    uniform vec2 u_res;
    uniform float u_time;
    uniform float u_scroll;
    uniform vec2 u_mouse;

    vec2 hash22(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.xx + p3.yz) * p3.zy);
    }

    float hash21(vec2 p) {
      p = fract(p * vec2(234.34, 435.345));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    float noise2(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 5; i++) {
        v += a * noise2(p);
        p = rot * p * 2.03 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }

    // Floating, gently drifting & blinking starfield layer
    vec3 starLayer(vec2 uv, float scale, float density, float t, float speedScale) {
      vec2 gv = fract(uv * scale) - 0.5;
      vec2 id = floor(uv * scale);
      vec3 col = vec3(0.0);

      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec2 offs = vec2(float(x), float(y));
          vec2 n = hash22(id + offs);
          if (n.x > density) {
            // Subtle organic floating wobble per star + continuous drift
            vec2 floatOffset = vec2(
              sin(t * (0.28 + n.y * 0.35) + n.x * 24.0),
              cos(t * (0.24 + n.x * 0.32) + n.y * 19.0)
            ) * 0.085 * speedScale;

            vec2 pos = offs + (n - 0.5) * 0.72 + floatOffset - gv;
            float d = length(pos);

            float size = mix(0.012, 0.056, pow(fract(n.y * 19.3), 2.0));
            float core = smoothstep(size, 0.0, d);
            float halo = exp(-d * 22.0) * 0.36 + exp(-d * 8.5) * 0.08;

            // Smooth individual blinking / twinkling curve
            float blinkSpeed = 1.15 + fract(n.x * 31.7) * 2.8;
            float blink = 0.24 + 0.76 * pow(0.5 + 0.5 * sin(t * blinkSpeed + n.y * 50.0), 1.7);

            // Natural jewel-like star color temperatures (ice cyan, pure white, soft gold)
            float temp = fract(n.x * 43.1);
            vec3 tint = temp < 0.40
              ? vec3(0.68, 0.92, 1.0)
              : (temp < 0.80 ? vec3(0.96, 0.98, 1.0) : vec3(1.0, 0.91, 0.75));

            col += tint * (core + halo) * blink;
          }
        }
      }
      return col;
    }

    void main() {
      vec2 asp = vec2(u_res.x / max(1.0, u_res.y), 1.0);
      vec2 p = (v_uv - 0.5) * asp;
      float t = u_time;

      // Rich deep cosmic void base
      vec3 col = vec3(0.006, 0.012, 0.028);

      // 1. Luminous Multi-Layer Drifting Cosmic Smoke & Aurora Nebula
      vec2 smokeCoord1 = p * 1.45 + vec2(t * 0.015, -t * 0.010 + u_scroll * 0.22) - u_mouse * 0.025;
      vec2 warp1 = vec2(
        fbm(smokeCoord1 + vec2(0.0, t * 0.014)),
        fbm(smokeCoord1 + vec2(4.2, -t * 0.011))
      );
      float smoke1 = fbm(smokeCoord1 + warp1 * 1.85);

      vec2 smokeCoord2 = p * 2.15 + vec2(-t * 0.020, t * 0.008 + u_scroll * 0.34) - u_mouse * 0.04;
      float smoke2 = fbm(smokeCoord2 - warp1 * 1.35);

      vec2 smokeCoord3 = p * 1.15 + vec2(t * 0.009, t * 0.012 + u_scroll * 0.16) - u_mouse * 0.015;
      float smoke3 = fbm(smokeCoord3 + vec2(warp1.y, -warp1.x) * 1.4);

      float wisp1 = smoothstep(0.28, 0.82, smoke1);
      float wisp2 = smoothstep(0.34, 0.84, smoke2);
      float wisp3 = smoothstep(0.36, 0.85, smoke3);

      // Luminous electric cyan, galactic violet, subtle magenta-rose & deep sapphire smoke
      vec3 cyanSmoke = vec3(0.04, 0.26, 0.42) * wisp1 * 1.15;
      vec3 violetSmoke = vec3(0.18, 0.10, 0.44) * wisp2 * 1.05;
      vec3 auroraRose = vec3(0.22, 0.07, 0.26) * pow(wisp3, 1.5) * 0.85;
      vec3 mistCore = vec3(0.12, 0.34, 0.46) * (wisp1 * wisp2) * 1.25;
      col += cyanSmoke + violetSmoke + auroraRose + mistCore;

      // 2. Multi-Depth Floating & Blinking Stars (always moving even when idle)
      vec2 drift1 = vec2(t * 0.0018, t * 0.0011 + u_scroll * 0.06) - u_mouse * 0.010;
      vec2 drift2 = vec2(-t * 0.0026, t * 0.0017 + u_scroll * 0.11) - u_mouse * 0.022;
      vec2 drift3 = vec2(t * 0.0038, -t * 0.0021 + u_scroll * 0.18) - u_mouse * 0.036;
      vec2 drift4 = vec2(t * 0.0052, t * 0.0028 + u_scroll * 0.25) - u_mouse * 0.050;

      col += starLayer(p + drift1, 56.0, 0.88, t, 0.55) * 0.62;
      col += starLayer(p + drift2, 34.0, 0.84, t, 0.85) * 0.90;
      col += starLayer(p + drift3, 21.0, 0.81, t, 1.05) * 1.12;
      col += starLayer(p + drift4, 11.5, 0.85, t, 1.25) * 1.25;

      // Gentle vignette & filmic tone curve
      float vig = 1.0 - dot(v_uv - 0.5, v_uv - 0.5) * 0.32;
      col *= vig;
      col = col / (1.0 + col * 0.22);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error('Program link error:', gl.getProgramInfoLog(prog));
    return;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uScroll = gl.getUniformLocation(prog, 'u_scroll');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  const pointer = { nx: 0, ny: 0, sx: 0, sy: 0 };
  let w = 0, h = 0;

  function resize() {
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    w = Math.round(window.innerWidth * dpr);
    h = Math.round(window.innerHeight * dpr);
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', (e) => {
    pointer.nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
    pointer.ny = 0.5 - (e.clientY / Math.max(1, window.innerHeight));
  }, { passive: true });

  resize();
  const startMs = performance.now();

  function tick(now) {
    if (!document.hidden && w > 0 && h > 0) {
      pointer.sx += (pointer.nx - pointer.sx) * 0.06;
      pointer.sy += (pointer.ny - pointer.sy) * 0.06;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTime, (now - startMs) * 0.001);
      gl.uniform1f(uScroll, scrollProgress);
      gl.uniform2f(uMouse, pointer.sx, pointer.sy);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

// =============================================================================
// 7. LIGHTBOX & TOAST UTILITIES
// =============================================================================
function showToast(msg, durationMs = 2000, clientX = null, clientY = null) {
  const toast = document.getElementById('studio-toast');
  if (!toast) return;
  if (typeof clientX === 'number' && typeof clientY === 'number') {
    const cx = Math.min(window.innerWidth - 130, Math.max(115, clientX));
    const cy = Math.min(window.innerHeight - 16, Math.max(46, clientY - 8));
    toast.style.setProperty('--toast-x', `${Math.round(cx)}px`);
    toast.style.setProperty('--toast-y', `${Math.round(cy)}px`);
  } else {
    toast.style.setProperty('--toast-x', '50%');
    toast.style.setProperty('--toast-y', '58px');
  }
  toast.textContent = msg;
  toast.classList.add('is-shown');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-shown'), durationMs);
}

function attachSyncedWireframeHover(wrap, mainVid, wireVid, badge, scanBeam) {
  if (!wrap || !mainVid || !wireVid) return;
  let rafId = null;

  const startLockedLoop = () => {
    if (rafId) cancelAnimationFrame(rafId);
    const lockTick = () => {
      if (wrap.dataset.wireActive !== 'true') return;
      if (mainVid.duration > 0 && wireVid.duration > 0 && !wireVid.seeking) {
        const expected = (mainVid.currentTime / mainVid.duration) * wireVid.duration;
        const diff = expected - wireVid.currentTime;
        if (Math.abs(diff) > 0.08) {
          try { wireVid.currentTime = expected; } catch (_) {}
        } else if (Math.abs(diff) > 0.025) {
          wireVid.playbackRate = diff > 0 ? 1.04 : 0.96;
        } else if (wireVid.playbackRate !== 1) {
          wireVid.playbackRate = 1;
        }
      }
      rafId = requestAnimationFrame(lockTick);
    };
    rafId = requestAnimationFrame(lockTick);
  };

  wrap.addEventListener('mouseenter', () => {
    wrap.dataset.wireActive = 'true';
    wireVid.classList.add('is-wire-visible');
    wireVid.classList.remove('wire-scan-wipe');
    void wireVid.offsetWidth;
    wireVid.classList.add('wire-scan-wipe');
    if (scanBeam) {
      scanBeam.classList.remove('is-scanning');
      void scanBeam.offsetWidth;
      scanBeam.classList.add('is-scanning');
    }
    if (badge) {
      badge.classList.add('is-wire-active');
      const label = badge.querySelector('span');
      if (label) label.textContent = 'Wireframe 30%';
    }

    mainVid.pause();
    const frozenRatio = (isFinite(mainVid.duration) && mainVid.duration > 0)
      ? (mainVid.currentTime / mainVid.duration)
      : 0;

    const alignAndPlayBoth = () => {
      if (wrap.dataset.wireActive !== 'true') return;
      const target = (isFinite(wireVid.duration) && wireVid.duration > 0)
        ? frozenRatio * wireVid.duration
        : mainVid.currentTime;
      const launchTogether = () => {
        if (wrap.dataset.wireActive !== 'true') return;
        wireVid.playbackRate = 1;
        mainVid.play().catch(() => {});
        wireVid.play().catch(() => {});
        startLockedLoop();
      };
      if (Math.abs(wireVid.currentTime - target) < 0.03) {
        launchTogether();
      } else {
        wireVid.addEventListener('seeked', launchTogether, { once: true });
        try { wireVid.currentTime = target; } catch (_) { launchTogether(); }
      }
    };

    if (wireVid.readyState >= 1) {
      alignAndPlayBoth();
    } else {
      wireVid.addEventListener('loadedmetadata', alignAndPlayBoth, { once: true });
      wireVid.load();
    }
  });

  wrap.addEventListener('mouseleave', () => {
    wrap.dataset.wireActive = 'false';
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    wireVid.pause();
    wireVid.playbackRate = 1;
    wireVid.classList.remove('is-wire-visible', 'wire-scan-wipe');
    if (scanBeam) scanBeam.classList.remove('is-scanning');
    if (mainVid.paused) mainVid.play().catch(() => {});
    if (badge) {
      badge.classList.remove('is-wire-active');
      const label = badge.querySelector('span');
      if (label) label.textContent = 'Hover: Wireframe';
    }
  });
}

function fitLightboxMedia(el, natW, natH) {
  if (!el || !natW || !natH) return;
  const maxW = window.innerWidth * 0.94;
  const maxH = window.innerHeight * 0.92 - 44;
  const scale = Math.min(maxW / natW, maxH / natH);
  el.style.width = `${Math.round(natW * scale)}px`;
  el.style.height = `${Math.round(natH * scale)}px`;
}

function openMediaLightbox({ src, wireSrc = null, sound = false, type = 'image', title = 'Preview' }) {
  const modal = document.getElementById('media-lightbox');
  const titleEl = document.getElementById('lightbox-title');
  const bodyEl = document.getElementById('lightbox-body');
  if (!modal || !bodyEl || modal.classList.contains('is-open')) return;
  if (titleEl) titleEl.textContent = title;
  if (type === 'video') {
    const mutedAttr = sound ? '' : 'muted';
    const wireHtml = wireSrc
      ? `<video id="lb-wire-vid" src="${wireSrc}" loop muted playsinline preload="auto"
           class="reel-viewport-wireframe absolute inset-0 w-full h-full object-contain pointer-events-none"></video>
         <div id="lb-scan-beam" class="wire-scan-beam"></div>
         <span id="lb-wire-badge" class="wireframe-hover-pill hud-pill">
           <i data-lucide="grid" class="w-3 h-3"></i>
           <span>Hover: Wireframe</span>
         </span>`
      : '';
    bodyEl.innerHTML = `
      <div id="lb-video-wrap" class="relative bg-black flex items-center justify-center">
        <video id="lb-main-vid" src="${src}" autoplay loop ${mutedAttr} disablePictureInPicture disableRemotePlayback playsinline class="block"></video>
        ${wireHtml}
        <div class="comic-video-controls" id="comic-video-controls">
          <button type="button" id="comic-vc-play" class="comic-vc-btn" title="Play / Pause" aria-label="Play or Pause">
            <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
          </button>
          <div id="comic-vc-seek" class="comic-vc-seek" title="Seek">
            <div id="comic-vc-seek-fill" class="comic-vc-seek-fill"></div>
          </div>
          <span id="comic-vc-time" class="comic-vc-time">0:00 / 0:00</span>
          <button type="button" id="comic-vc-mute" class="comic-vc-btn" title="Mute / Unmute" aria-label="Mute or Unmute">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
        </div>
      </div>`;
    const lbMain = document.getElementById('lb-main-vid');
    if (lbMain) {
      // Initial 16:9 fallback while metadata loads, then snap to exact video ratio
      fitLightboxMedia(lbMain, 16, 9);
      lbMain.addEventListener('loadedmetadata', () => {
        if (lbMain.videoWidth && lbMain.videoHeight) {
          fitLightboxMedia(lbMain, lbMain.videoWidth, lbMain.videoHeight);
        }
      }, { once: true });
      if (sound) {
        lbMain.muted = false;
        lbMain.volume = 1.0;
        lbMain.play().catch(() => {});
      }

      // Wire custom comic video controls (keeps bullet cursor everywhere!)
      const playBtn = document.getElementById('comic-vc-play');
      const seekBar = document.getElementById('comic-vc-seek');
      const seekFill = document.getElementById('comic-vc-seek-fill');
      const timeEl = document.getElementById('comic-vc-time');
      const muteBtn = document.getElementById('comic-vc-mute');

      const fmtTime = (sec) => {
        if (!isFinite(sec) || sec < 0) return '0:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
      };

      const syncPlayIcon = () => {
        if (!playBtn) return;
        playBtn.innerHTML = lbMain.paused
          ? '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
      };

      const syncMuteIcon = () => {
        if (!muteBtn) return;
        muteBtn.innerHTML = lbMain.muted
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
      };

      const syncTimeUI = () => {
        const dur = lbMain.duration || 0;
        const cur = lbMain.currentTime || 0;
        if (seekFill) seekFill.style.width = dur > 0 ? `${Math.min(100, (cur / dur) * 100).toFixed(1)}%` : '0%';
        if (timeEl) timeEl.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
      };

      if (playBtn) {
        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (lbMain.paused) lbMain.play().catch(() => {});
          else lbMain.pause();
          syncPlayIcon();
        });
      }
      lbMain.addEventListener('play', syncPlayIcon);
      lbMain.addEventListener('pause', syncPlayIcon);
      lbMain.addEventListener('timeupdate', syncTimeUI);
      lbMain.addEventListener('loadedmetadata', syncTimeUI);

      if (seekBar) {
        let seeking = false;
        const seekAt = (clientX) => {
          const r = seekBar.getBoundingClientRect();
          const ratio = Math.min(1, Math.max(0, (clientX - r.left) / Math.max(1, r.width)));
          if (isFinite(lbMain.duration) && lbMain.duration > 0) {
            lbMain.currentTime = ratio * lbMain.duration;
            syncTimeUI();
          }
        };
        seekBar.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          seeking = true;
          seekAt(e.clientX);
        });
        window.addEventListener('pointermove', (e) => { if (seeking) seekAt(e.clientX); }, { passive: true });
        window.addEventListener('pointerup', () => { seeking = false; }, { passive: true });
      }

      if (muteBtn) {
        syncMuteIcon();
        muteBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          lbMain.muted = !lbMain.muted;
          syncMuteIcon();
        });
      }

      syncPlayIcon();
      syncTimeUI();
    }
    if (wireSrc) {
      const lbWrap = document.getElementById('lb-video-wrap');
      const lbWire = document.getElementById('lb-wire-vid');
      const lbBadge = document.getElementById('lb-wire-badge');
      const lbBeam = document.getElementById('lb-scan-beam');
      attachSyncedWireframeHover(lbWrap, lbMain, lbWire, lbBadge, lbBeam);
      if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
    }
  } else {
    bodyEl.innerHTML = `<img id="lb-main-img" src="${src}" alt="${title}" class="block" />`;
    const lbImg = document.getElementById('lb-main-img');
    if (lbImg) {
      const applyImgFit = () => fitLightboxMedia(lbImg, lbImg.naturalWidth, lbImg.naturalHeight);
      if (lbImg.complete && lbImg.naturalWidth) applyImgFit();
      else lbImg.addEventListener('load', applyImgFit, { once: true });
    }
  }
  modal.classList.add('is-open');
}

function closeMediaLightbox() {
  const modal = document.getElementById('media-lightbox');
  const bodyEl = document.getElementById('lightbox-body');
  if (!modal) return;
  modal.classList.remove('is-open');
  if (bodyEl) bodyEl.innerHTML = '';
}

function bindLightboxControls() {
  const modal = document.getElementById('media-lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  if (closeBtn) closeBtn.addEventListener('click', closeMediaLightbox);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeMediaLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMediaLightbox();
  });

  document.addEventListener('click', (e) => {
    const vidTrigger = e.target.closest('[data-lightbox-video]');
    if (vidTrigger) {
      openMediaLightbox({
        src: vidTrigger.getAttribute('data-lightbox-video'),
        wireSrc: vidTrigger.getAttribute('data-lightbox-wire') || null,
        sound: vidTrigger.getAttribute('data-lightbox-sound') === 'true',
        type: 'video',
        title: vidTrigger.getAttribute('data-lightbox-title') || '3D Showcase Reel'
      });
      return;
    }
    const imgTrigger = e.target.closest('[data-lightbox-img]');
    if (imgTrigger) {
      openMediaLightbox({
        src: imgTrigger.getAttribute('data-lightbox-img'),
        type: 'image',
        title: imgTrigger.getAttribute('data-lightbox-title') || '3D Render Preview'
      });
    }
  });
}

// =============================================================================
// 8. HERO AVATAR & CONTACT COPY
// =============================================================================
function initHeroAndContact() {
  const email = 'sakthivelramamoorthy3@gmail.com';
  const copyAddress = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast(`Copied: ${email}`)).catch(() => showToast(email));
    } else {
      showToast(email);
    }
  };

  const copyBtn = document.getElementById('btn-cta-copy');
  if (copyBtn) copyBtn.addEventListener('click', copyAddress);

  const emailModal = document.getElementById('email-picker-modal');
  const emailClose = document.getElementById('email-modal-close');
  const emailCopy = document.getElementById('email-modal-copy');
  const emailQuickForm = document.getElementById('email-quick-form');
  const emailQuickSubject = document.getElementById('email-quick-subject');
  const emailQuickBody = document.getElementById('email-quick-body');
  const emailQuickCopy = document.getElementById('email-quick-copy');

  function openEmailModal() {
    if (!emailModal) return;
    emailModal.classList.add('is-open');
    emailModal.setAttribute('aria-hidden', 'false');
    if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  }

  function closeEmailModal() {
    if (!emailModal) return;
    emailModal.classList.remove('is-open');
    emailModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openEmailModal();
    });
  });

  if (emailQuickForm) {
    emailQuickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const subject = (emailQuickSubject?.value || '').trim();
      const body = (emailQuickBody?.value || '').trim();
      const params = new URLSearchParams({ view: 'cm', to: email });
      if (subject) params.set('su', subject);
      if (body) params.set('body', body);
      window.open(`https://mail.google.com/mail/?${params.toString()}`, '_blank', 'noopener,noreferrer');
      closeEmailModal();
    });
  }

  if (emailQuickCopy) {
    emailQuickCopy.addEventListener('click', () => {
      const subject = (emailQuickSubject?.value || '').trim();
      const body = (emailQuickBody?.value || '').trim();
      const formatted = [
        `To: ${email}`,
        subject ? `Subject: ${subject}` : null,
        body ? `\n${body}` : null
      ].filter(Boolean).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(formatted).then(() => showToast('Message & email copied!')).catch(() => showToast('Copied!'));
      } else {
        showToast('Copied!');
      }
    });
  }

  if (emailClose) emailClose.addEventListener('click', closeEmailModal);
  if (emailCopy) emailCopy.addEventListener('click', copyAddress);
  if (emailModal) {
    emailModal.addEventListener('click', (e) => {
      if (e.target === emailModal) closeEmailModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEmailModal();
  });
}

// =============================================================================
// 9. FEATURED GAMES (BORDERLESS IN SPACE)
// =============================================================================
function renderGamesSection() {
  const container = document.getElementById('games-showcase-list');
  if (!container) return;

  container.innerHTML = GAMES_DATA.map((game, idx) => {
    const floatCls = idx % 2 === 0 ? 'space-float' : 'space-float-slow';
    const mediaHtml = game.trailer
      ? `<div>
           <div class="game-media-stage ${floatCls} space-media-lift cursor-pointer group" data-cursor="WATCH" data-lightbox-video="${game.trailer}" data-lightbox-sound="true" data-lightbox-title="${game.title} — Official Trailer">
             <video id="game-trailer-vid-${game.id}" src="${game.trailer}" muted loop playsinline preload="auto" class="w-full h-full object-cover game-trailer-video"></video>
             <span class="absolute top-3 left-3 hud-pill">Official Trailer</span>
             <span class="absolute bottom-3 right-3 hud-pill opacity-0 group-hover:opacity-100 transition-opacity"><i data-lucide="volume-2" class="w-3 h-3"></i>Expand &bull; Sound</span>
           </div>
           ${game.photoSlots ? `
             <div class="game-thumbs-row">
               ${Array.from({ length: game.photoSlots }, (_, i) => `
                 <div class="game-slot-empty" title="Horror game screenshot slot ${i + 1}">Slot 0${i + 1}</div>`).join('')}
             </div>` : ''}
         </div>`
      : `<div>
           <div class="game-media-stage ${floatCls} space-media-lift cursor-pointer" data-cursor="EXPAND" data-game-stage="${game.id}" data-lightbox-img="${game.screens[0]}" data-lightbox-title="${game.title}">
             <img id="game-main-img-${game.id}" src="${game.screens[0]}" alt="${game.title}" loading="lazy" decoding="async" />
             <span class="absolute top-3 left-3 hud-pill">Gameplay</span>
             <span class="absolute bottom-3 right-3 hud-pill"><i data-lucide="maximize-2" class="w-3 h-3"></i>Expand</span>
           </div>
           ${game.screens.length > 1 ? `
             <div class="game-thumbs-row">
               ${game.screens.map((src, i) => `
                 <button type="button" class="game-thumb-btn ${i === 0 ? 'is-active' : ''}" data-game-thumb="${game.id}" data-src="${src}" title="View screenshot ${i + 1}">
                   <img src="${src}" alt="${game.title} screen ${i + 1}" loading="lazy" decoding="async" />
                 </button>`).join('')}
             </div>` : ''}
         </div>`;

    const actionHtml = game.playUrl
      ? `<a href="${game.playUrl}" target="_blank" rel="noopener noreferrer" class="space-btn-primary" data-cursor="PLAY">
           <i data-lucide="play" class="w-4 h-4 fill-current"></i>
           <span>Play Live Build</span>
         </a>`
      : (game.playStorePending
          ? `<span class="space-btn-ghost cursor-default" title="Google Play Store link coming soon">
               <i data-lucide="smartphone" class="w-4 h-4"></i>
               <span>Google Play Store &bull; Coming Soon</span>
             </span>`
          : `<span class="hud-pill">Prototype Build In Progress</span>`);

    return `
      <div class="game-space-row reveal-block" id="game-card-${game.id}">
        ${mediaHtml}
        <div class="game-info-col flex flex-col justify-center gap-5 relative">
          ${game.icon ? `<img src="${game.icon}" alt="${game.title} Icon" class="game-app-icon" loading="lazy" decoding="async" />` : ''}
          <div>
            <div class="flex flex-wrap items-center gap-2.5 mb-3">
              <span class="hud-pill">${game.num}</span>
              ${game.year ? `<span class="hud-pill">${game.year}</span>` : ''}
              <span class="font-mono text-xs text-slate-400">${game.spec1}</span>
            </div>
            <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">${game.title}</h3>
            <div class="font-mono text-xs text-cyan-300 mb-3">${game.spec2}</div>
            <p class="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">${game.desc}</p>
          </div>
          <div class="flex flex-wrap items-center gap-3">${actionHtml}</div>
        </div>
      </div>`;
  }).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-game-thumb]');
    if (!btn) return;
    const gameId = btn.getAttribute('data-game-thumb');
    const src = btn.getAttribute('data-src');
    const mainImg = document.getElementById(`game-main-img-${gameId}`);
    const stage = container.querySelector(`[data-game-stage="${gameId}"]`);
    if (mainImg && src) mainImg.src = src;
    if (stage && src) stage.setAttribute('data-lightbox-img', src);
    container.querySelectorAll(`[data-game-thumb="${gameId}"]`).forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  });

  // Start Horror Game trailer from t=0 only when user scrolls into the Games segment
  const trailerVideos = container.querySelectorAll('.game-trailer-video');
  if ('IntersectionObserver' in window && trailerVideos.length) {
    const trailerObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const vid = entry.target;
        if (entry.isIntersecting) {
          if (vid.dataset.started !== 'true') {
            vid.dataset.started = 'true';
            try { vid.currentTime = 0.25; } catch (_) {}
          }
          if (vid.readyState === 0) vid.load();
          vid.play().catch(() => {});
        } else if (!vid.paused) {
          vid.pause();
        }
      });
    }, { threshold: 0.35 });
    trailerVideos.forEach(v => trailerObs.observe(v));
  }
}

// =============================================================================
// 10. ALL 11 3D MODELS (DIRECTLY IN SPACE, NO OUTER BOXES!)
// =============================================================================
function renderModelsSection() {
  const container = document.getElementById('models-reel-list');
  if (!container) return;

  container.innerHTML = MODELS_DATA.map((m, idx) => {
    const imgFloat = idx % 2 === 0 ? 'space-float' : 'space-float-slow';
    const vidFloat = idx % 2 === 0 ? 'space-float-slow' : 'space-float';
    const hasWire = Boolean(m.wireVideo);
    const wireLayerHtml = m.wireVideo
      ? `<video id="m-wire-el-${m.id}" class="reel-viewport-wireframe pointer-events-none" src="${m.wireVideo}"
           muted loop playsinline preload="metadata"></video>
         <div id="m-wire-beam-${m.id}" class="wire-scan-beam"></div>
         <span id="m-wire-badge-${m.id}" class="wireframe-hover-pill hud-pill">
           <i data-lucide="grid" class="w-3 h-3"></i>
           <span>Hover: Wireframe</span>
         </span>`
      : '';

    return `
      <div class="model-space-entry reveal-block" id="model-stage-${m.id}">
        <div class="model-space-header">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="hud-pill">${m.num}</span>
            <span class="font-mono text-xs text-slate-300">${m.engine}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span class="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-cyan-200">${m.period}</span>
            <span class="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300">${m.category}</span>
          </div>
        </div>

        <div class="model-space-grid">
          <div class="flex flex-col gap-3.5">
            <div class="model-detail-frame ${imgFloat} space-media-lift" data-cursor="ZOOM" data-lightbox-img="${m.image}" data-lightbox-title="${m.title} — Detail View">
              <img id="m-img-el-${m.id}" src="${m.image}" alt="${m.title}" loading="lazy" decoding="async" />
              <span class="absolute top-3 left-3 hud-pill">Detail View</span>
              <span class="absolute bottom-3 left-3 right-3 px-2.5 py-1 rounded-lg bg-[#020409]/85 border border-cyan-400/25 font-mono text-[10px] text-cyan-200 truncate">
                ${m.imgSub}
              </span>
            </div>
            <div>
              <h3 class="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5">${m.title}</h3>
              <p class="text-xs sm:text-sm text-slate-300 font-mono leading-relaxed">${m.desc}</p>
            </div>
          </div>

          <div id="m-vid-wrap-${m.id}" class="model-video-frame ${vidFloat} space-media-lift group" data-cursor="WATCH" data-lightbox-video="${m.video}" ${m.wireVideo ? `data-lightbox-wire="${m.wireVideo}"` : ''} data-lightbox-title="${m.title} — Showcase Reel" ${hasWire ? `data-wire-hover="${m.id}"` : ''}>
            <video id="m-vid-el-${m.id}" class="reel-viewport-video" src="${m.video}" poster="${m.image}"
              muted loop playsinline preload="metadata"></video>
            ${wireLayerHtml}
            <span class="absolute top-3 left-3 hud-pill z-10">
              <span class="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse"></span>
              <span>${m.gpu}</span>
            </span>
            <span class="absolute bottom-3 right-3 hud-pill opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <i data-lucide="maximize-2" class="w-3 h-3"></i>
              <span>Expand</span>
            </span>
          </div>
        </div>
      </div>`;
  }).join('');

  // Seek-locked 30% Wireframe Overlay switcher with crisp scanline reveal transition
  container.querySelectorAll('[data-wire-hover]').forEach((wrap) => {
    const id = wrap.getAttribute('data-wire-hover');
    const mainVid = document.getElementById(`m-vid-el-${id}`);
    const wireVid = document.getElementById(`m-wire-el-${id}`);
    const badge = document.getElementById(`m-wire-badge-${id}`);
    const beam = document.getElementById(`m-wire-beam-${id}`);
    attachSyncedWireframeHover(wrap, mainVid, wireVid, badge, beam);
  });

  const reelVideos = document.querySelectorAll('.reel-viewport-video');
  if ('IntersectionObserver' in window) {
    const vidObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const mainVid = entry.target;
        const id = mainVid.id.replace('m-vid-el-', '');
        const wrap = document.getElementById(`m-vid-wrap-${id}`);
        const wireVid = document.getElementById(`m-wire-el-${id}`);
        const activeVid = (wrap && wrap.dataset.wireActive === 'true' && wireVid) ? wireVid : mainVid;
        if (entry.isIntersecting) {
          if (activeVid.readyState === 0) activeVid.load();
          if (activeVid.paused) activeVid.play().catch(() => {});
        } else {
          if (!mainVid.paused) mainVid.pause();
          if (wireVid && !wireVid.paused) wireVid.pause();
        }
      });
    }, { rootMargin: '350px 0px' });
    reelVideos.forEach(v => vidObserver.observe(v));
  } else {
    reelVideos.forEach(v => v.play().catch(() => {}));
  }
}

// =============================================================================
// 11. 3D STILL RENDERS (BORDERLESS IN SPACE) + 23-IMAGE SCANLINE SLIDER
// =============================================================================
let slider3DIndex = 0;
let slider3DTimer = null;
let slider3DActiveLayer = 'a';
let is3DSliderHoverPaused = false;

function populateImageModelsGrid() {
  const grid = document.getElementById('img-models-grid');
  if (!grid) return;

  grid.innerHTML = IMAGE_ONLY_MODELS_DATA.map((item, idx) => {
    const floatCls = idx % 2 === 0 ? 'space-float' : 'space-float-slow';
    const topoOverlay = item.topologyImage
      ? `<img src="${item.topologyImage}" alt="${item.title} Topology" loading="lazy" decoding="async"
           class="topology-overlay absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none z-10" />
         <span class="absolute top-3 right-3 hud-pill z-20">Hover: Topology View</span>`
      : '';

    const mediaHtml = item.isPlaceholder
      ? `<div class="placeholder-stage">
           <i data-lucide="clock" class="w-8 h-8 text-cyan-300 mb-2"></i>
           <span class="font-mono text-xs text-cyan-300 uppercase tracking-wider">[Reserved Render Slot]</span>
         </div>`
      : `<img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" class="primary-render" />
         ${topoOverlay}
         <span class="absolute bottom-3 right-3 hud-pill opacity-0 group-hover:opacity-100 transition-opacity z-20">
           <i data-lucide="maximize-2" class="w-3 h-3"></i>
           <span>Inspect</span>
         </span>`;

    const triggerAttr = item.isPlaceholder
      ? ''
      : `data-cursor="ZOOM" data-lightbox-img="${item.image}" data-lightbox-title="${item.title}"`;

    return `
      <div class="still-space-item group reveal-block" data-topology-ready="true">
        <div class="still-media-wrap ${floatCls} space-media-lift" ${triggerAttr}>
          ${mediaHtml}
          <span class="absolute top-3 left-3 hud-pill z-20">${item.period}</span>
        </div>
        <h3 class="still-card-title">${item.title}</h3>
      </div>`;
  }).join('');
}

function getAll3DSliderItems() {
  const sliderExcludeIds = new Set(['watercan', 'idcard', 'gear']);
  const stillItems = IMAGE_ONLY_MODELS_DATA
    .filter(m => !m.isPlaceholder && m.image && !sliderExcludeIds.has(m.id))
    .map(m => ({ title: m.title, image: m.image, topologyImage: null }));

  const turntableStills = MODELS_DATA
    .filter(m => m.image && m.id !== 9)
    .map(m => ({ title: m.title, image: m.image, topologyImage: null }));

  const extraSliderStills = [
    { title: "Precision Fountain Pen Set", image: "assets/blender/Pen_Set_1.png" },
    { title: "Zudio Storefront Exterior Render", image: "assets/blender/Zudio.png" },
    { title: "HW 9V Battery Alternate Angle", image: "assets/blender/hw_battery_img_2.png" },
    { title: "Studio Cinema Camera Angle 1", image: "assets/blender/Camera.png" },
    { title: "Studio Cinema Camera Angle 2", image: "assets/blender/Camera%20(1).png" }
  ];
  return [...stillItems, ...turntableStills, ...extraSliderStills];
}

function render3DSliderFrame(idx = 0, direction = 1) {
  const list = getAll3DSliderItems();
  if (!list.length) return;
  const prevIdx = slider3DIndex;
  slider3DIndex = ((idx % list.length) + list.length) % list.length;
  const item = list[slider3DIndex];

  const imgA = document.getElementById('slider-3d-img');
  const imgB = document.getElementById('slider-3d-img-buffer');
  const scanline = document.getElementById('slider-3d-scanline');
  const topoEl = document.getElementById('slider-3d-topology-img');

  if (imgA && imgB) {
    const firstInit = !imgB.getAttribute('src') && prevIdx === slider3DIndex;
    if (firstInit) {
      imgA.src = item.image;
      imgA.alt = item.title;
      imgA.style.opacity = '1';
      imgA.style.clipPath = 'inset(0 0 0 0)';
      imgA.style.zIndex = '2';
      imgB.style.opacity = '0';
      imgB.style.zIndex = '1';
      slider3DActiveLayer = 'a';
    } else {
      const incoming = slider3DActiveLayer === 'a' ? imgB : imgA;
      const outgoing = slider3DActiveLayer === 'a' ? imgA : imgB;
      const forward = direction >= 0;

      incoming.style.transition = 'none';
      incoming.style.opacity = '1';
      incoming.style.zIndex = '3';
      outgoing.style.transition = 'none';
      outgoing.style.opacity = '1';
      outgoing.style.zIndex = '2';
      outgoing.style.clipPath = 'inset(0 0 0 0)';
      incoming.style.clipPath = forward ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)';
      incoming.src = item.image;
      incoming.alt = item.title;

      const startWipe = () => {
        if (scanline) {
          scanline.style.transition = 'none';
          scanline.classList.remove('hidden');
          scanline.style.left = forward ? '0%' : '100%';
          scanline.style.opacity = '1';
          scanline.offsetHeight;
          scanline.style.transition = 'left 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease 0.45s';
          scanline.style.left = forward ? '100%' : '0%';
          scanline.style.opacity = '0';
        }
        incoming.offsetHeight;
        incoming.style.transition = 'clip-path 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
        incoming.style.clipPath = 'inset(0 0 0 0)';
        slider3DActiveLayer = slider3DActiveLayer === 'a' ? 'b' : 'a';
      };

      if (typeof incoming.decode === 'function') {
        incoming.decode().then(startWipe).catch(startWipe);
      } else {
        requestAnimationFrame(startWipe);
      }
    }
  }

  if (topoEl) {
    if (item.topologyImage) {
      topoEl.src = item.topologyImage;
      topoEl.classList.remove('hidden');
    } else {
      topoEl.src = '';
      topoEl.classList.add('hidden');
    }
  }
}

function init3DSlider() {
  render3DSliderFrame(0, 1);
  if (slider3DTimer) clearInterval(slider3DTimer);
  slider3DTimer = setInterval(() => {
    if (is3DSliderHoverPaused) return;
    const sec = document.getElementById('slider-3d-showcase');
    if (!sec) return;
    const r = sec.getBoundingClientRect();
    if (r.bottom < -300 || r.top > window.innerHeight + 300) return;
    render3DSliderFrame(slider3DIndex + 1, 1);
  }, 2000);

  const prevBtn = document.getElementById('btn-3d-slider-prev');
  const nextBtn = document.getElementById('btn-3d-slider-next');
  const stageEl = document.getElementById('slider-3d-stage');

  if (prevBtn) prevBtn.addEventListener('click', () => render3DSliderFrame(slider3DIndex - 1, -1));
  if (nextBtn) nextBtn.addEventListener('click', () => render3DSliderFrame(slider3DIndex + 1, 1));
  if (stageEl) {
    stageEl.addEventListener('mouseenter', () => { is3DSliderHoverPaused = true; });
    stageEl.addEventListener('mouseleave', () => { is3DSliderHoverPaused = false; });
  }
}

// =============================================================================
// 12. 2D GAME WORKS INSPECTOR, DIORAMA & 32-SPRITE LIBRARY
// =============================================================================
let selected2DAssetId = "pizza_bike";
let current2DFilter = "all";
let is2DModalOpen = false;
let is2DHoverPaused = false;
let loop2DTimer = null;

function getFiltered2DAssets() {
  return current2DFilter === 'all'
    ? ASSETS_2D_DATA
    : ASSETS_2D_DATA.filter(a => a.cat === current2DFilter);
}

function select2DAsset(assetId) {
  const item = ASSETS_2D_DATA.find(a => a.id === assetId);
  if (!item) return;
  selected2DAssetId = item.id;
  const srcUrl = ASSETS_2D_BASE + encodeURIComponent(item.file);

  const imgEl = document.getElementById('inspector-2d-img');
  const catEl = document.getElementById('inspector-2d-cat');
  const fileEl = document.getElementById('inspector-2d-file');
  const resEl = document.getElementById('inspector-2d-res');
  const nameEl = document.getElementById('inspector-2d-name');
  const descEl = document.getElementById('inspector-2d-desc');

  if (imgEl) {
    imgEl.style.opacity = '0.25';
    imgEl.src = srcUrl;
    imgEl.alt = item.name;
    requestAnimationFrame(() => { imgEl.style.opacity = '1'; });
  }
  if (catEl) catEl.textContent = item.catLabel;
  if (fileEl) fileEl.textContent = `File: ${item.file} • Photoshop PNG`;
  if (resEl) resEl.textContent = `${item.res} px`;
  if (nameEl) nameEl.textContent = item.name;
  if (descEl) descEl.textContent = item.desc;

  document.querySelectorAll('.sprite-card-2d').forEach(btn => {
    btn.classList.toggle('is-selected', btn.getAttribute('data-asset-id') === selected2DAssetId);
  });

  if (is2DModalOpen) sync2DModalContent(item);
}

function sync2DModalContent(item) {
  if (!item) return;
  const srcUrl = ASSETS_2D_BASE + encodeURIComponent(item.file);
  const mImg = document.getElementById('modal-2d-img');
  const mTitle = document.getElementById('modal-2d-title');
  const mDesc = document.getElementById('modal-2d-desc');
  const mCat = document.getElementById('modal-2d-cat');
  const mRes = document.getElementById('modal-2d-res');
  const mFile = document.getElementById('modal-2d-file');

  if (mImg) { mImg.src = srcUrl; mImg.alt = item.name; }
  if (mTitle) mTitle.textContent = item.name;
  if (mDesc) mDesc.textContent = `${item.desc} Created in Adobe Photoshop.`;
  if (mCat) mCat.textContent = item.catLabel;
  if (mRes) mRes.textContent = `${item.res} px`;
  if (mFile) mFile.textContent = `File: ${item.file}`;
}

function open2DInspectModal(assetId = selected2DAssetId) {
  const item = ASSETS_2D_DATA.find(a => a.id === assetId) || ASSETS_2D_DATA[0];
  if (!item) return;
  is2DModalOpen = true;
  select2DAsset(item.id);
  sync2DModalContent(item);
  const modal = document.getElementById('sprite-inspect-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function close2DInspectModal() {
  is2DModalOpen = false;
  const modal = document.getElementById('sprite-inspect-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function step2DAsset(delta = 1) {
  const list = getFiltered2DAssets();
  if (!list.length) return;
  const idx = list.findIndex(a => a.id === selected2DAssetId);
  const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
  select2DAsset(list[nextIdx].id);
}

function populate2DAssetGrid(filterCat = 'all') {
  const grid = document.getElementById('sprite-2d-grid');
  if (!grid) return;
  current2DFilter = filterCat;
  const filtered = getFiltered2DAssets();

  grid.innerHTML = filtered.map(item => {
    const srcUrl = ASSETS_2D_BASE + encodeURIComponent(item.file);
    const isSel = item.id === selected2DAssetId;
    return `
      <button type="button" data-asset-id="${item.id}" class="sprite-card-2d ${isSel ? 'is-selected' : ''} group">
        <div class="cad-sprite-grid-bg w-full aspect-square rounded-lg border border-white/10 flex items-center justify-center p-2 mb-2 overflow-hidden">
          <img src="${srcUrl}" alt="${item.name}" loading="lazy" decoding="async"
            class="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div class="space-y-0.5 font-mono w-full">
          <div class="text-[11px] font-bold text-white truncate group-hover:text-cyan-300 transition-colors">${item.name}</div>
          <div class="flex items-center justify-between text-[9px] text-slate-400">
            <span>${item.catLabel}</span>
            <span>${item.res}</span>
          </div>
        </div>
      </button>`;
  }).join('');

  grid.querySelectorAll('.sprite-card-2d').forEach(card => {
    card.addEventListener('click', () => {
      open2DInspectModal(card.getAttribute('data-asset-id'));
    });
  });
}

function init2DAssetsSection() {
  populate2DAssetGrid('all');
  select2DAsset('pizza_bike');

  document.querySelectorAll('.btn-filter-2d').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-filter-2d').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      populate2DAssetGrid(btn.getAttribute('data-cat-2d') || 'all');
    });
  });

  const stage = document.getElementById('inspector-2d-stage');
  if (stage) {
    stage.addEventListener('click', () => open2DInspectModal(selected2DAssetId));
    stage.addEventListener('mouseenter', () => { is2DHoverPaused = true; });
    stage.addEventListener('mouseleave', () => { is2DHoverPaused = false; });
  }

  const closeBtn = document.getElementById('modal-2d-close');
  const prevBtn = document.getElementById('modal-2d-prev');
  const nextBtn = document.getElementById('modal-2d-next');
  const modal = document.getElementById('sprite-inspect-modal');

  if (closeBtn) closeBtn.addEventListener('click', close2DInspectModal);
  if (prevBtn) prevBtn.addEventListener('click', () => step2DAsset(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => step2DAsset(1));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close2DInspectModal();
    });
  }

  const motionBtn = document.getElementById('diorama-motion-btn');
  const dioramaStage = document.getElementById('diorama-2d-stage');
  if (motionBtn && dioramaStage) {
    motionBtn.addEventListener('click', () => {
      const animated = dioramaStage.classList.toggle('diorama-animated');
      motionBtn.textContent = animated ? 'Motion: ON' : 'Motion: OFF';
    });
  }

  if (loop2DTimer) clearInterval(loop2DTimer);
  loop2DTimer = setInterval(() => {
    if (is2DModalOpen || is2DHoverPaused) return;
    const sec = document.getElementById('assets-2d-section');
    if (!sec) return;
    const r = sec.getBoundingClientRect();
    if (r.bottom < -250 || r.top > window.innerHeight + 250) return;
    step2DAsset(1);
  }, 2200);
}

// =============================================================================
// 13. SCROLL TELEMETRY, FLOATING DOCK & REVEALS
// =============================================================================
function initScrollNavigationAndReveals() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const dockLinks = document.querySelectorAll('.dock-link[data-nav-target]');
  const sections = document.querySelectorAll('section[id]');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;

    let currentId = 'hero-section';
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= 180) currentId = sec.id;
    });

    dockLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('data-nav-target') === currentId);
    });
  }

  let rafPending = false;
  window.addEventListener('scroll', () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      updateProgress();
    });
  }, { passive: true });
  updateProgress();

  const revealEls = document.querySelectorAll('.reveal-block');
  if ('IntersectionObserver' in window) {
    const revObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '90px 0px' });
    revealEls.forEach(el => revObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      close2DInspectModal();
      closeMediaLightbox();
    } else if (is2DModalOpen && e.key === 'ArrowLeft') {
      step2DAsset(-1);
    } else if (is2DModalOpen && e.key === 'ArrowRight') {
      step2DAsset(1);
    }
  });
}

function initIndividualTextFloat() {
  const selectors = [
    '.hero-headline',
    '.hero-open-space p',
    '.section-header > div',
    '.section-header p',
    '.model-space-entry h3',
    '.model-space-entry p',
    '#games-section h3',
    '#games-section p',
    '#experience-section h3',
    '#experience-section p',
    '#skills-contact-section h2',
    '#skills-contact-section h3',
    '#skills-contact-section p'
  ];
  const nodes = document.querySelectorAll(selectors.join(','));
  nodes.forEach((el, idx) => {
    el.classList.add('text-float-item');
    const delay = -((idx * 1.47) % 8.0);
    const dur = 6.8 + (idx % 5) * 0.65;
    el.style.setProperty('--float-delay', `${delay.toFixed(2)}s`);
    el.style.setProperty('--float-dur', `${dur.toFixed(2)}s`);
  });
}

function initDynamicComicBackdrop() {
  const canvas = document.getElementById('comic-dynamic-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1;
  const isMobileBg = window.innerWidth < 768;
  const pointer = { nx: 0, ny: 0, sx: 0, sy: 0 };

  // Borderless Valentine hearts, comic stars, flat joysticks & scopes (zero boxes/outlines)
  const kinds = ['heart', 'star', 'heart', 'joystick', 'star', 'scope'];
  const items = Array.from({ length: isMobileBg ? 14 : 30 }, (_, i) => {
    const kind = kinds[i % kinds.length];
    return {
      kind,
      x: Math.random(),
      y: Math.random(),
      size: kind === 'star' ? (10 + Math.random() * 14) : (13 + Math.random() * 17),
      vy: -(0.00018 + Math.random() * 0.00028),
      vx: (Math.random() - 0.5) * 0.00014,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.006,
      phase: Math.random() * Math.PI * 2,
      depth: 0.35 + Math.random() * 0.65,
      color: i % 4 === 0
        ? 'rgba(250, 204, 21, 0.38)'
        : (i % 2 === 0 ? 'rgba(225, 29, 72, 0.20)' : 'rgba(236, 72, 153, 0.22)')
    };
  });

  // Soft passing comic wind gusts sweeping horizontally across the scene
  const windGusts = Array.from({ length: 10 }, (_, i) => ({
    x: Math.random(),
    y: 0.08 + (i / 10) * 0.84,
    len: 90 + Math.random() * 140,
    speed: 0.0022 + Math.random() * 0.0024,
    amp: 6 + Math.random() * 8,
    phase: Math.random() * Math.PI * 2,
    color: i % 2 === 0 ? 'rgba(225, 29, 72, 0.14)' : 'rgba(236, 72, 153, 0.16)'
  }));

  // Soft animated halftone pop-art bursts drifting gently in background
  const bursts = [
    { x: 0.16, y: 0.24, r: 95, vx: 0.00005, vy: 0.00003, color: 'rgba(236, 72, 153, 0.08)' },
    { x: 0.84, y: 0.32, r: 120, vx: -0.00004, vy: 0.00004, color: 'rgba(225, 29, 72, 0.07)' },
    { x: 0.52, y: 0.78, r: 110, vx: 0.00003, vy: -0.00004, color: 'rgba(250, 204, 21, 0.11)' }
  ];

  function resize() {
    dpr = window.innerWidth < 768 ? 1 : Math.min(2, window.devicePixelRatio || 1);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', (e) => {
    pointer.nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
    pointer.ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
  }, { passive: true });

  resize();
  let frame = 0;

  function drawHeart(x, y, s, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const t = s * 0.5;
    ctx.moveTo(0, t * 0.38);
    ctx.bezierCurveTo(-t * 0.55, -t * 0.35, -t * 1.15, t * 0.25, 0, t * 1.12);
    ctx.bezierCurveTo(t * 1.15, t * 0.25, t * 0.55, -t * 0.35, 0, t * 0.38);
    ctx.fill();
    ctx.restore();
  }

  function drawComicStar(x, y, s, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const outer = s;
    const inner = s * 0.26;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? outer : inner;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawJoystick(x, y, s, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot * 0.35);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    // Flat arcade base
    ctx.beginPath();
    ctx.roundRect(-s * 0.65, s * 0.15, s * 1.3, s * 0.42, s * 0.14);
    ctx.fill();
    // Stick stem
    ctx.fillRect(-s * 0.1, -s * 0.42, s * 0.2, s * 0.6);
    // Ball top
    ctx.beginPath();
    ctx.arc(0, -s * 0.52, s * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawScope(x, y, s, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot * 0.4);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.82, 0); ctx.lineTo(-s * 0.28, 0);
    ctx.moveTo(s * 0.28, 0); ctx.lineTo(s * 0.82, 0);
    ctx.moveTo(0, -s * 0.82); ctx.lineTo(0, -s * 0.28);
    ctx.moveTo(0, s * 0.28); ctx.lineTo(0, s * 0.82);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWindStreak(g) {
    const gx = g.x * w - pointer.sx * 16;
    const gy = g.y * h - pointer.sy * 12;
    const grad = ctx.createLinearGradient(gx - g.len, gy, gx, gy);
    grad.addColorStop(0, 'rgba(255, 241, 245, 0)');
    grad.addColorStop(0.55, g.color);
    grad.addColorStop(1, 'rgba(255, 241, 245, 0)');

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(gx - g.len, gy + Math.sin(frame * 0.03 + g.phase) * g.amp);
    ctx.quadraticCurveTo(
      gx - g.len * 0.45, gy - Math.cos(frame * 0.025 + g.phase) * g.amp,
      gx, gy + Math.sin(frame * 0.03 + g.phase + 1.2) * (g.amp * 0.6)
    );
    ctx.stroke();
    ctx.restore();
  }

  let lastBgDraw = 0;
  function tick(now) {
    if (isMobileBg && now && (now - lastBgDraw < 33)) {
      requestAnimationFrame(tick);
      return;
    }
    lastBgDraw = now || 0;
    if (!document.hidden && w > 0 && h > 0) {
      frame++;
      pointer.sx += (pointer.nx - pointer.sx) * 0.06;
      pointer.sy += (pointer.ny - pointer.sy) * 0.06;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const scrollShift = (window.scrollY * 0.08) % h;

      // 1. Soft drifting halftone glow bursts
      for (const b of bursts) {
        b.x = (b.x + b.vx + 1) % 1;
        b.y = (b.y + b.vy + 1) % 1;
        const bx = b.x * w - pointer.sx * 18;
        const by = b.y * h - pointer.sy * 14;
        const pulse = 1 + 0.12 * Math.sin(frame * 0.02 + b.r);
        const g = ctx.createRadialGradient(bx, by, 4, bx, by, b.r * pulse);
        g.addColorStop(0, b.color);
        g.addColorStop(1, 'rgba(255, 241, 245, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, b.r * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Passing comic wind streaks
      for (const wg of windGusts) {
        wg.x += wg.speed;
        if (wg.x > 1.25) wg.x = -0.15;
        drawWindStreak(wg);
      }

      // 3. Borderless drifting & pulsing hearts, stars, joysticks & scopes
      for (const it of items) {
        it.x = (it.x + it.vx + 1) % 1;
        it.y = (it.y + it.vy + 1) % 1;
        it.rot += it.vrot;

        const ix = it.x * w + pointer.sx * 24 * it.depth;
        const iy = ((it.y * h - scrollShift * it.depth) % h + h) % h + pointer.sy * 18 * it.depth;
        const alpha = 0.65 + 0.35 * Math.sin(frame * 0.03 + it.phase);

        if (it.kind === 'star') drawComicStar(ix, iy, it.size, it.rot, it.color, alpha);
        else if (it.kind === 'joystick') drawJoystick(ix, iy, it.size, it.rot, it.color, alpha);
        else if (it.kind === 'scope') drawScope(ix, iy, it.size, it.rot, it.color, alpha);
        else drawHeart(ix, iy, it.size, it.rot * 0.35, it.color, alpha);
      }
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function initCatDockMenu() {
  const catBtn = document.getElementById('comic-cat-nav-toggle');
  const dock = document.getElementById('floating-pill-dock');
  if (!catBtn || !dock) return;

  let isTransitioning = false;

  const setOpenState = (open) => {
    dock.classList.toggle('is-nav-open', open);
    dock.setAttribute('aria-hidden', open ? 'false' : 'true');
    catBtn.classList.toggle('is-open', open);
    catBtn.classList.toggle('is-modern-joy', !open);
    catBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const bubble = catBtn.querySelector('.comic-cat-bubble');
    if (bubble) bubble.textContent = open ? 'CLOSE' : 'MENU';
  };

  const clearAnimClasses = () => {
    catBtn.classList.remove(
      'is-btn-pressing',
      'is-gear-shifting',
      'is-dropping-down',
      'is-rising-up',
      'is-old-tilted-rise'
    );
  };

  setOpenState(false);

  const runCloseSequence = () => {
    if (isTransitioning || !dock.classList.contains('is-nav-open')) return;
    isTransitioning = true;
    clearAnimClasses();
    void catBtn.offsetWidth;

    // 1. Old joystick shifts gear first
    catBtn.classList.add('is-gear-shifting');
    setTimeout(() => {
      // 2. Old joystick + menu bar squash & drop below screen bottom together
      catBtn.classList.remove('is-gear-shifting');
      dock.classList.remove('is-nav-open');
      dock.setAttribute('aria-hidden', 'true');
      catBtn.classList.add('is-dropping-down');

      setTimeout(() => {
        // 3. Strictly after menu bar & old joystick finish dropping completely off-screen, New Gamepad springs up
        catBtn.classList.remove('is-dropping-down');
        setOpenState(false);
        void catBtn.offsetWidth;
        catBtn.classList.add('is-rising-up');
        setTimeout(() => {
          catBtn.classList.remove('is-rising-up');
          isTransitioning = false;
        }, 420);
      }, 390);
    }, 320);
  };

  catBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isTransitioning) return;
    const isCurrentlyOpen = dock.classList.contains('is-nav-open');

    if (!isCurrentlyOpen) {
      isTransitioning = true;
      clearAnimClasses();
      void catBtn.offsetWidth;

      // 1. New Gamepad plays button click
      catBtn.classList.add('is-btn-pressing');
      setTimeout(() => {
        // 2. New Gamepad squashes & drops down below screen bottom
        catBtn.classList.remove('is-btn-pressing');
        catBtn.classList.add('is-dropping-down');

        setTimeout(() => {
          // 3. Main board & Old Joystick (with tilted lever) spring up from bottom
          catBtn.classList.remove('is-dropping-down');
          setOpenState(true);
          void catBtn.offsetWidth;
          catBtn.classList.add('is-rising-up', 'is-old-tilted-rise');
          setTimeout(() => {
            catBtn.classList.remove('is-rising-up', 'is-old-tilted-rise');
            isTransitioning = false;
          }, 440);
        }, 300);
      }, 320);
    } else {
      runCloseSequence();
    }
  });

  dock.querySelectorAll('.dock-link').forEach((link) => {
    link.addEventListener('click', () => runCloseSequence());
  });

  document.addEventListener('click', (e) => {
    if (dock.classList.contains('is-nav-open') && !dock.contains(e.target) && !catBtn.contains(e.target)) {
      runCloseSequence();
    }
  });
}

function spawnComicAimBurst(cx, cy) {
  const burst = document.createElement('div');
  burst.className = 'comic-aim-burst';
  burst.style.left = `${cx}px`;
  burst.style.top = `${cy}px`;
  burst.innerHTML = `
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="15" stroke="#e11d48" stroke-width="3" stroke-dasharray="6 4"/>
      <circle cx="24" cy="24" r="6" fill="#facc15" stroke="#111827" stroke-width="2.2"/>
      <line x1="24" y1="2" x2="24" y2="11" stroke="#111827" stroke-width="3" stroke-linecap="round"/>
      <line x1="24" y1="37" x2="24" y2="46" stroke="#111827" stroke-width="3" stroke-linecap="round"/>
      <line x1="2" y1="24" x2="11" y2="24" stroke="#111827" stroke-width="3" stroke-linecap="round"/>
      <line x1="37" y1="24" x2="46" y2="24" stroke="#111827" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 440);
}

function initComicBulletCursor() {
  // Show comic aim burst emote on touch (Android/mobile) and click (PC)
  let lastTouchBurstAt = 0;
  function triggerTouchBurst(cx, cy) {
    const now = Date.now();
    if (now - lastTouchBurstAt < 80) return;
    lastTouchBurstAt = now;
    spawnComicAimBurst(cx, cy);
  }

  window.addEventListener('touchstart', (e) => {
    const t = e.touches && e.touches[0];
    if (t) triggerTouchBurst(t.clientX, t.clientY);
  }, { passive: true });

  if (window.PointerEvent) {
    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        triggerTouchBurst(e.clientX, e.clientY);
      }
    }, { passive: true });
  }

  window.addEventListener('click', (e) => {
    if (Date.now() - lastTouchBurstAt < 500) return;
    spawnComicAimBurst(e.clientX, e.clientY);
  }, { passive: true });

  const cursorEl = document.getElementById('comic-bullet-cursor');
  const trailCanvas = document.getElementById('comic-bullet-trail');
  if (!cursorEl) return;
  if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

  document.body.classList.add('has-bullet-cursor');
  let x = -100, y = -100;

  // Smooth continuous slipstream ribbon anchored strictly to the rear brass end of the bullet
  const ctx = trailCanvas ? trailCanvas.getContext('2d') : null;
  let cw = 0, ch = 0, cdpr = 1;
  const trailPts = [];

  function resizeTrail() {
    if (!trailCanvas) return;
    cdpr = Math.min(2, window.devicePixelRatio || 1);
    cw = window.innerWidth;
    ch = window.innerHeight;
    trailCanvas.width = Math.round(cw * cdpr);
    trailCanvas.height = Math.round(ch * cdpr);
  }
  window.addEventListener('resize', resizeTrail, { passive: true });
  resizeTrail();

  // Rear brass edge of the 34x34 bullet SVG rotated -135deg (tip at x,y; outer brass end at +21,+21)
  const TAIL_OFF_X = 21;
  const TAIL_OFF_Y = 21;
  let hasMoved = false;

  function updateBulletPos(cx, cy) {
    x = cx;
    y = cy;
    hasMoved = true;
    cursorEl.style.transform = `translate3d(${x - 5}px, ${y - 5}px, 0)`;
    if (!cursorEl.classList.contains('is-visible')) {
      cursorEl.classList.add('is-visible');
    }

    const tx = x + TAIL_OFF_X;
    const ty = y + TAIL_OFF_Y;
    const last = trailPts[trailPts.length - 1];
    if (!last || Math.hypot(tx - last.x, ty - last.y) > 1.5) {
      trailPts.push({ x: tx, y: ty, life: 1.0 });
      if (trailPts.length > 28) trailPts.shift();
    }
  }

  window.addEventListener('mousemove', (e) => {
    updateBulletPos(e.clientX, e.clientY);
  }, { passive: true });

  if (window.PointerEvent) {
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'touch') {
        updateBulletPos(e.clientX, e.clientY);
      }
    }, { passive: true });
  }

  let trailDirty = false;
  function tickTrail() {
    if (ctx && cw > 0 && ch > 0 && (trailPts.length > 0 || trailDirty)) {
      ctx.setTransform(cdpr, 0, 0, cdpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      trailDirty = trailPts.length > 0;

      for (let i = trailPts.length - 1; i >= 0; i--) {
        trailPts[i].life -= 0.05;
        if (trailPts[i].life <= 0) trailPts.splice(i, 1);
      }

      if (hasMoved && trailPts.length >= 3) {
        // Single continuous filled tapered ribbon polygon (zero joint dots!)
        const leftPts = [];
        const rightPts = [];
        const n = trailPts.length;

        for (let i = 0; i < n; i++) {
          const p = trailPts[i];
          const prev = trailPts[Math.max(0, i - 1)];
          const next = trailPts[Math.min(n - 1, i + 1)];
          let dx = next.x - prev.x;
          let dy = next.y - prev.y;
          const len = Math.hypot(dx, dy) || 1;
          dx /= len;
          dy /= len;
          const nx = -dy;
          const ny = dx;
          const t = i / (n - 1);
          const halfW = (t * t) * 4.2 * p.life;
          leftPts.push({ x: p.x + nx * halfW, y: p.y + ny * halfW });
          rightPts.push({ x: p.x - nx * halfW, y: p.y - ny * halfW });
        }

        const tail = trailPts[0];
        const head = trailPts[n - 1];
        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(225, 29, 72, 0)');
        grad.addColorStop(0.55, `rgba(225, 29, 72, ${(head.life * 0.42).toFixed(3)})`);
        grad.addColorStop(1, `rgba(250, 204, 21, ${(head.life * 0.65).toFixed(3)})`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(leftPts[0].x, leftPts[0].y);
        for (let i = 1; i < n - 1; i++) {
          const xc = (leftPts[i].x + leftPts[i + 1].x) * 0.5;
          const yc = (leftPts[i].y + leftPts[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(leftPts[i].x, leftPts[i].y, xc, yc);
        }
        ctx.lineTo(leftPts[n - 1].x, leftPts[n - 1].y);
        ctx.lineTo(rightPts[n - 1].x, rightPts[n - 1].y);
        for (let i = n - 2; i >= 1; i--) {
          const xc = (rightPts[i].x + rightPts[i - 1].x) * 0.5;
          const yc = (rightPts[i].y + rightPts[i - 1].y) * 0.5;
          ctx.quadraticCurveTo(rightPts[i].x, rightPts[i].y, xc, yc);
        }
        ctx.lineTo(rightPts[0].x, rightPts[0].y);
        ctx.closePath();
        ctx.fill();
      }
    }
    requestAnimationFrame(tickTrail);
  }
  if (ctx) requestAnimationFrame(tickTrail);

  document.addEventListener('mouseleave', () => {
    cursorEl.classList.remove('is-visible');
  });

  window.addEventListener('mousedown', () => {
    cursorEl.classList.add('is-clicking');
  }, { passive: true });

  window.addEventListener('mouseup', () => {
    cursorEl.classList.remove('is-clicking');
  }, { passive: true });
}

function initComicTrainScrollbar() {
  const bar = document.getElementById('comic-train-scrollbar');
  const track = document.getElementById('comic-train-track');
  const thumb = document.getElementById('comic-train-thumb');
  const gearbox = document.getElementById('comic-train-gearbox');
  const gearboxBottom = document.getElementById('comic-train-gearbox-bottom');
  const spiralBase = document.getElementById('comic-spiral-base');
  const spiralFill = document.getElementById('comic-spiral-fill');
  if (!bar || !track || !thumb) return;

  // Populate Left-Side Twin-Wire Notebook Spiral (Base Metallic + Red Scroll-Fill Overlay)
  if (spiralBase && !spiralBase.children.length) {
    const ringCount = 26;
    const makeTwinRings = (wireColor) => Array.from({ length: ringCount }, () => `
      <svg class="comic-spiral-ring" viewBox="0 0 34 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="23" y="5" width="6.5" height="12" rx="2.5" fill="#111827"/>
        <path d="M1 8.5 C7 5.5, 19 5.5, 25.5 8.5" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M1 8.5 C7 5.5, 19 5.5, 25.5 8.5" stroke="${wireColor}" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M1 14 C7 11, 19 11, 25.5 14" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M1 14 C7 11, 19 11, 25.5 14" stroke="${wireColor}" stroke-width="1.2" stroke-linecap="round"/>
      </svg>`).join('');
    spiralBase.innerHTML = makeTwinRings('#ffffff');
    if (spiralFill) spiralFill.innerHTML = makeTwinRings('#e11d48');
  }

  let isDragging = false;
  let dragStartClientY = 0;
  let dragStartThumbY = 0;
  let currentThumbY = 0;
  let moveTimer = null;
  let rafScheduled = false;

  // Auto-cruise gear state (0 = off, 1 = forward/down, -1 = reverse/up)
  let cruiseDir = 0;
  let cruiseRaf = 0;
  let lastCruiseTime = 0;
  let cruiseY = 0;

  let trackH = window.innerHeight;
  let thumbH = thumb.offsetHeight || 1140;
  let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

  function measure() {
    trackH = track.clientHeight || window.innerHeight;
    thumbH = thumb.offsetHeight || 1140;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function getRange() {
    const startY = -(thumbH - 122);
    const endY = trackH - thumbH;
    return { startY, endY, span: Math.max(1, endY - startY) };
  }

  function setGearState(dir) {
    cruiseDir = dir;
    if (gearbox) {
      const fwd = dir === 1;
      gearbox.classList.toggle('is-active', fwd);
      gearbox.setAttribute('aria-pressed', fwd ? 'true' : 'false');
    }
    if (gearboxBottom) {
      const rev = dir === -1;
      gearboxBottom.classList.toggle('is-active', rev);
      gearboxBottom.setAttribute('aria-pressed', rev ? 'true' : 'false');
    }
    if (cruiseRaf) {
      cancelAnimationFrame(cruiseRaf);
      cruiseRaf = 0;
    }
    if (dir !== 0) {
      measure();
      cruiseY = window.scrollY;
      thumb.classList.add('is-moving');
      lastCruiseTime = performance.now();
      const stepCruise = (now) => {
        if (cruiseDir === 0) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastCruiseTime) / 1000));
        lastCruiseTime = now;
        cruiseY = Math.min(maxScroll, Math.max(0, cruiseY + cruiseDir * 165 * dt));
        window.scrollTo({ top: Math.round(cruiseY), behavior: 'instant' });
        syncTrainPosition();
        if ((cruiseDir === 1 && cruiseY >= maxScroll - 1) || (cruiseDir === -1 && cruiseY <= 1)) {
          setGearState(0);
          thumb.classList.remove('is-moving');
          return;
        }
        cruiseRaf = requestAnimationFrame(stepCruise);
      };
      cruiseRaf = requestAnimationFrame(stepCruise);
    } else {
      if (!isDragging) thumb.classList.remove('is-moving');
    }
  }

  if (gearbox) {
    gearbox.addEventListener('click', (e) => {
      e.stopPropagation();
      measure();
      if (cruiseDir !== 1 && window.scrollY >= maxScroll - 2) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      setGearState(cruiseDir === 1 ? 0 : 1);
    });
  }

  if (gearboxBottom) {
    gearboxBottom.addEventListener('click', (e) => {
      e.stopPropagation();
      measure();
      if (cruiseDir !== -1 && window.scrollY <= 2) {
        window.scrollTo({ top: maxScroll, behavior: 'instant' });
      }
      setGearState(cruiseDir === -1 ? 0 : -1);
    });
  }

  function triggerChug() {
    if (!thumb.classList.contains('is-moving')) thumb.classList.add('is-moving');
    clearTimeout(moveTimer);
    moveTimer = setTimeout(() => {
      if (!isDragging && cruiseDir === 0) thumb.classList.remove('is-moving');
    }, 220);
  }

  function syncTrainPosition() {
    rafScheduled = false;
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const { startY, span } = getRange();
    currentThumbY = startY + ratio * span;
    thumb.style.transform = `translate3d(0, ${currentThumbY.toFixed(1)}px, 0)`;
    if (spiralFill) {
      spiralFill.style.setProperty('--spiral-clip', `${((1 - ratio) * 100).toFixed(2)}%`);
    }
  }

  function scheduleSync() {
    if (rafScheduled) return;
    rafScheduled = true;
    requestAnimationFrame(syncTrainPosition);
  }

  thumb.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (cruiseDir !== 0) setGearState(0);
    measure();
    isDragging = true;
    dragStartClientY = e.clientY;
    dragStartThumbY = currentThumbY;
    thumb.classList.add('is-dragging', 'is-moving');
  });

  track.addEventListener('pointerdown', (e) => {
    if (e.target === thumb || thumb.contains(e.target)) return;
    e.preventDefault();
    if (cruiseDir !== 0) setGearState(0);
    measure();
    isDragging = true;
    const { startY, endY, span } = getRange();
    const ratio = Math.min(1, Math.max(0, e.clientY / Math.max(1, trackH)));
    const targetY = startY + ratio * span;
    dragStartClientY = e.clientY;
    dragStartThumbY = Math.min(endY, Math.max(startY, targetY));
    thumb.classList.add('is-dragging', 'is-moving');
    window.scrollTo({ top: ratio * maxScroll, behavior: 'instant' });
    syncTrainPosition();
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const { startY, endY, span } = getRange();
    const nextY = Math.min(endY, Math.max(startY, dragStartThumbY + (e.clientY - dragStartClientY)));
    const ratio = (nextY - startY) / span;
    window.scrollTo({ top: ratio * maxScroll, behavior: 'instant' });
    scheduleSync();
    triggerChug();
  }, { passive: true });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    thumb.classList.remove('is-dragging');
    triggerChug();
  }
  window.addEventListener('pointerup', endDrag, { passive: true });
  window.addEventListener('pointercancel', endDrag, { passive: true });

  window.addEventListener('wheel', () => {
    if (cruiseDir !== 0) setGearState(0);
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (cruiseDir === 0) return;
    if (gearbox && gearbox.contains(e.target)) return;
    if (gearboxBottom && gearboxBottom.contains(e.target)) return;
    setGearState(0);
  }, { passive: true });

  window.addEventListener('scroll', () => {
    scheduleSync();
    triggerChug();
  }, { passive: true });

  window.addEventListener('resize', () => {
    measure();
    scheduleSync();
  }, { passive: true });

  window.addEventListener('load', () => {
    measure();
    scheduleSync();
  }, { passive: true });

  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      measure();
      scheduleSync();
    }).observe(document.body);
  }

  measure();
  syncTrainPosition();
}

function initNamePianoEffect() {
  const targets = document.querySelectorAll('.hero-headline, .section-title');
  targets.forEach((heading) => {
    const text = (heading.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    heading.innerHTML = text
      .split(' ')
      .map((word) => {
        const letters = word
          .split('')
          .map((ch) => `<span class="name-key">${ch}</span>`)
          .join('');
        return `<span style="display:inline-block;white-space:nowrap;">${letters}</span>`;
      })
      .join('<span class="name-space" aria-hidden="true"></span>');
  });
}

function initFullscreenShortcut() {
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;

    if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  });
}

function initMediaContentProtection() {
  const protectedSelector = 'video, img, #media-lightbox, .model-reel-frame, .model-detail-frame, .game-media-stage, .slider-3d-viewport, #inspector-2d-stage, #diorama-2d-stage, #img-models-grid, .sprite-card-2d';
  document.addEventListener('contextmenu', (e) => {
    if (e.target && e.target.closest && e.target.closest(protectedSelector)) {
      e.preventDefault();
      showToast('Content is protected', 500, e.clientX, e.clientY);
    }
  });
  document.addEventListener('dragstart', (e) => {
    if (e.target && (e.target.tagName === 'VIDEO' || e.target.tagName === 'IMG')) {
      e.preventDefault();
    }
  });
}

// =============================================================================
// 14. BOOTSTRAP APPLICATION
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initDynamicComicBackdrop();
  initCatDockMenu();
  initComicBulletCursor();
  initComicTrainScrollbar();
  initNamePianoEffect();
  initFullscreenShortcut();
  initMediaContentProtection();
  initHeroAndContact();
  renderGamesSection();
  renderModelsSection();
  populateImageModelsGrid();
  init3DSlider();
  init2DAssetsSection();
  bindLightboxControls();
  initScrollNavigationAndReveals();
  initIndividualTextFloat();

  if (window.lucide && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }

  window.__app_initialized = true;
  window.getAll3DSliderItems = getAll3DSliderItems;
});
