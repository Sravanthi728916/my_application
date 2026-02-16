# Home Planner

## Overview
A mobile app that helps users design Vastu-compliant house floor plans. Users can upload a photo of their plot, enter dimensions and preferences, and receive multiple layout options with 2D/3D views and cost estimates.

## Architecture
- **Frontend**: Expo React Native with Expo Router (file-based routing)
- **Backend**: Express server on port 5000 (currently minimal, landing page only)
- **State Management**: React Context (`PlanProvider`) for plan generation state
- **Floor Plan Engine**: `lib/vastu-engine.ts` - generates Vastu-compliant layouts

## Key Files
- `app/index.tsx` - Home screen with photo upload
- `app/requirements.tsx` - Plot input form (size, direction, BHK, floors)
- `app/results.tsx` - Generated plans list
- `app/plan-detail.tsx` - Individual plan with 2D/3D toggle, cost breakdown
- `app/compare.tsx` - Side-by-side plan comparison
- `lib/vastu-engine.ts` - Plan generation engine with Vastu rules
- `lib/plan-context.tsx` - React context for plan state
- `components/FloorPlanView.tsx` - SVG 2D floor plan renderer
- `components/ThreeDView.tsx` - Isometric 3D view renderer
- `components/PlanCard.tsx` - Plan summary card component

## Design
- Color palette: Deep teal primary (#0D4F4F), gold accent (#D4A953), warm background (#F5F1EB)
- Font: Inter (Google Font)
- Clean, warm aesthetic inspired by architectural/real estate apps

## Recent Changes
- Initial build: All screens and components created
- Vastu engine with 1BHK (3 plans), 2BHK (4 plans), 3BHK (4 plans)
- SVG-based 2D and isometric 3D floor plan rendering
- Cost estimation based on Rs. 1800/sq.ft average
