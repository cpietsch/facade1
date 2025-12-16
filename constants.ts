import { DetailingCategory } from './types';

export const DETAILING_CATEGORIES: DetailingCategory[] = [
  {
    id: 'material',
    label: 'Main Facade Material',
    options: [
      {
        id: 'mat_white_render',
        label: 'White Silicone Render',
        promptText: 'Apply a smooth, pristine white silicone render to the main facade walls for a clean, modernist look.'
      },
      {
        id: 'mat_brick_red',
        label: 'Red Stock Brick',
        promptText: 'Re-clad the main walls in traditional red stock brickwork with light mortar joints.'
      },
      {
        id: 'mat_timber',
        label: 'Vertical Timber Cedar',
        promptText: 'Clad the facade in vertical western red cedar timber battens, leaving gaps for shadow lines.'
      },
      {
        id: 'mat_concrete',
        label: 'Exposed Concrete',
        promptText: 'Finish the facade in raw, board-marked exposed concrete.'
      }
    ]
  },
  {
    id: 'windows',
    label: 'Windows',
    options: [
      {
        id: 'win_modern',
        label: 'Modernize (Recessed + Grey Aluminium)',
        promptText: 'Recess the windows 15cm deep to show the thickness of the new insulation. Add sharp aluminium sills in Anthracite Grey (RAL 7016).'
      },
      {
        id: 'win_preserve',
        label: 'Strictly Preserve Existing',
        promptText: 'Strictly preserve the existing window frames, glass, and curtains. Do not paint over them or alter their shape.'
      },
      {
        id: 'win_industrial',
        label: 'Industrial Box Frame',
        promptText: 'Add a protruding metal box frame (20cm depth) around the windows in black steel to create a shadow box effect.'
      },
      {
        id: 'win_minimal',
        label: 'Frameless / Minimalist',
        promptText: 'Create a frameless look where the render wraps into the window reveal (jamb) with no visible frame.'
      }
    ]
  },
  {
    id: 'roof',
    label: 'Roof & Eaves',
    options: [
      {
        id: 'roof_standard',
        label: 'Standard Eaves Extension',
        promptText: 'Extend the roof eaves by 20cm to cover the new wall thickness. Add a new black PVC gutter system.'
      },
      {
        id: 'roof_capping',
        label: 'Zinc Parapet Capping',
        promptText: 'Add a zinc capping (coping) to the top of the parapet wall to finish the insulation edge cleanly.'
      },
      {
        id: 'roof_invisible',
        label: 'Invisible Termination',
        promptText: 'Keep the existing roof overhang exactly as is. Terminate the new insulation just below the existing soffit.'
      }
    ]
  },
  {
    id: 'greenery',
    label: 'Greenery & Nature',
    options: [
      {
        id: 'green_climbers',
        label: 'Climbing Plants',
        promptText: 'Add climbing ivy or wisteria growing up the side of the facade.'
      },
      {
        id: 'green_planters',
        label: 'Window Boxes',
        promptText: 'Add lush green planter boxes to every window sill.'
      }
    ]
  },
  {
    id: 'plinth',
    label: 'Plinth / Base',
    options: [
      {
        id: 'plinth_brick',
        label: 'Blue Engineering Brick (60cm)',
        promptText: 'Create a 60cm high plinth at the bottom of the wall using dark blue engineering brick to act as a splash course.'
      },
      {
        id: 'plinth_render',
        label: 'Smooth Grey Cement',
        promptText: 'Add a 40cm band of smooth grey cement render at the street level to ground the building.'
      },
      {
        id: 'plinth_stone',
        label: 'Preserve Existing Stone',
        promptText: 'Keep the existing bluestone base of the building untouched; only insulate the walls above the stone line.'
      }
    ]
  },
  {
    id: 'fixtures',
    label: 'Fixtures & Lighting',
    options: [
      {
        id: 'fix_clean',
        label: 'Clean & Paint Downpipes',
        promptText: 'Keep the existing rainwater downpipes but paint them to match the new facade color.'
      },
      {
        id: 'fix_lighting',
        label: 'Add Wall Sconces',
        promptText: 'Add modern up-down wall lights (sconces) on either side of the entrance door.'
      }
    ]
  }
];

export const MODEL_NAME = 'gemini-2.5-flash-image';