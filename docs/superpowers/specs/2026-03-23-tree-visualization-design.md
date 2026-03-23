# Tree Visualization Design

Date: 2026-03-23

## Overview
React-компонент для визуализации hierarchical tree structures with dynamic updates, multiple connections between nodes, and perpendicular connection lines with rounded corners.

## Context
Two products need this component:
- **QADD**: Calculator app with React, Antd, Redux Toolkit
- **Adhocracy Plus**: Django platform with React frontend
- Both projects use React 18+

## Requirements
- Display tree structure with nodes and connections
- Dynamic add/remove nodes without page reload
- Multiple connections between nodes
- Connection lines: perpendicular segments with rounded corners (4px radius)
- Drag & drop nodes to reposition
- Node types: simple (text only) and rich (text, status, icon, description)
- Inline text editing (QADD) or modal editing (Adhocracy Plus)
- Keyboard navigation support
- Selection state visual feedback
- Performance: smooth for 20-100 nodes

- Accessible via keyboard and screen reader

## Architecture

### Component Structure
```
SimpleTree/
├── Tree.tsx           # Main container component
├── TreeNode.tsx       # Individual node component
├── Connection.tsx     # Connection line component
├── Controls.tsx        # Toolbar with action buttons
├── Modal.tsx            # Modal for rich node editing
├── index.tsx           # Exports
├── styles.module.css  # CSS module styles
```

### Hooks
```
useNodePositions.ts  # Position calculation and caching
```
### Utils
```
positions.ts          # Position calculation algorithms
```
### Types
```
index.ts             # TypeScript interfaces
```

## Data Model

### TreeNode
```typescript
interface TreeNode {
  id: string;
  x: number;
  y: number;
  text: string;
  type: 'simple' | 'rich';
  status?: string;      // For rich nodes
  icon?: string;        // For rich nodes
  description?: string; // For rich nodes
}
```

### Connection
```typescript
interface Connection {
  id: string;
  from: string;  // Source node id
  to: string;        // Target node id
}
```

### Component Props
```typescript
interface SimpleTreeProps {
  nodes: TreeNode[];
  connections: Connection[];
  onNodeClick?: (node: TreeNode) => void;
  onNodeDoubleClick?: (node: TreeNode) => void;
  onNodeDrag?: (node: TreeNode, x: number, y: number) => void;
  onAddNode?: (parentId?: string) => void;
  onDeleteNode?: (nodeId: string) => void;
  onUpdateNode?: (node: TreeNode) => void;
  onAddConnection?: (fromId: string, toId: string) => void;
  onDeleteConnection?: (connectionId: string) => void;
}
```

## Component Details

### Tree.tsx
Main container component handling:
- Node and connection rendering
- Position management
- Event handling
- Selection state
- Connection mode
- Drag & drop
- Modal state (for rich nodes)

- Keyboard navigation
- Screen reader announcements

### TreeNode.tsx
Individual node component supporting:
- Simple and rich node types
- Selection state
- Hover state
- Drag handling
- Inline editing (simple nodes)
- Modal trigger (rich nodes)

- Icon and status display

### Connection.tsx
SVG-based connection component featuring:
- Path calculation for perpendicular lines
- Rounded corners (4px radius)
- Hover state
- Selection state
- Click to delete

- Path highlighting on hover

### Controls.tsx
Action toolbar with buttons for:
- Add node
- Delete node
- Enter connection mode
- Delete connection
- Cancel actions

- Button states based on selection and mode

### Modal.tsx
Modal dialog for rich node editing:
- Title, description, status fields
- Save/Cancel actions
- Overlay handling
- Focus management

- Keyboard shortcuts

## Interaction Design

### Selection
- Click node: Select node, show selection highlight
- Ctrl+Click: Multi-select nodes (for bulk operations)
- Double-click simple node: Enter inline edit mode
- Double-click rich node: Open modal
- Click connection: Select connection for deletion

- Click background: Deselect all
- Keyboard: Escape to exit modes, focus nodes
- Escape: Exit connection mode

- Enter: Exit connection mode
- Arrow keys: Navigate nodes

- Home/End: Jump to first/last node
- Ctrl+Home: Jump to root
- Tab: Move to next sibling
- Shift+Tab: Move between siblings
- Space: Toggle connection mode
- Ctrl:Arrow keys: Navigate connections
- Enter: Connect mode
- Click source node: Start connection
- Click target node: Complete connection
- Press Delete or Backspace to delete connection
- Escape: Cancel connection mode
- Press Enter: Confirm connection
- Drag & Drop
- Mouse down on node: Start drag
- Mouse move: Update node position
- Mouse up: End drag, save position
- Rich nodes: Disabled drag, open modal instead
- Keyboard shortcuts in modal:
  - Enter: Save changes
  - Escape: Cancel
  - Tab: Move between fields
  - Space: Quick focus

- Arrow keys: Navigate fields

- Modal overlay: Click to close
- Keyboard: Full support in modal (Enter to confirm, Escape to cancel)
- Rich nodes: Additional keyboard shortcuts
  - Ctrl+S: Save changes
  - Ctrl+Enter: Confirm save

  - Delete: Delete selected node/connection

- Connection Mode
  - Click "Connect" button: Enter connection mode
- Click source node (highlighted)
- Click target node (highlighted)
- Connection line drawn between nodes
- Press Enter or Create connection
- Press Delete or Delete connection
- Press Escape to cancel
- Background click: Exit connection mode

- Delete Connection Mode
  - Click connection to select it
- Press Delete to delete
- Press Escape to cancel
- Background click: Deselect connection
- Click "Connect" button again to re-enter connection mode
- Click different connection to delete a different one

- Right-click: Delete menu with options
- Press Delete: Delete connection
- Press Escape to cancel

## Visual Design
### Nodes
- **Simple nodes**: Bordered box with text, 120x50px
- **Rich nodes**: Box with header, status icon, description, 200x80px
- **Selected state**: Blue border (2px), light blue background
- **Hover state**: Gray background, light shadow

- **Dragging state**: Slightly transparent, shadow

### Connections
- **Default**: 2px solid gray line
- **Hover**: Blue highlight
- **Selected**: Blue, thicker line
- **Rounded corners**: 4px radius on perpendicular segments
- **Endpoints**: Small circles on node attachment points
### Layout
- **Structure**: Top-down tree layout
- **Root position**: Top-left of container
- **Child spacing**: Vertical gap of 50px
- **Sibling spacing**: Horizontal gap of 100px
- **Automatic positioning**: Algorithm calculates positions based on tree structure
- **Viewport adaptation**: Fits within container with scroll

### Colors
```css
:root {
  --node-bg: #ffffff;
  --node-border: #e0e0e0;
  --node-text: #333333;
  --node-selected: #1890ff;
  --connection-color: #666666;
  --connection-hover: #1890ff;
}
```

## Styling Approach
CSS modules for component styles:
- BEM (Block Element Modifier) syntax
- Variables for theming
- Scoped selectors for state variations
- Mobile-responsive adjustments
- Dark mode support via CSS variables
- Accessibility: High contrast mode, focus indicators
- Keyboard navigation support
- Screen reader announcements

- No default color dependencies
- Customizable via CSS variables
- Minimal runtime overhead
- Good performance with React's virtual DOM

- Easy integration with existing projects

- No build step required for QADD
- Simple import for adhocracy Plus

- CSS file copy or import
- Supports theming through CSS variables

- Follows existing patterns in each project

- For QADD: Inline styles
- For adhocracy Plus: Override CSS variables for custom styling
- Example: `--node-bg: #f5f5f5` for dark theme

- Dark mode: `--node-bg: #2d2d2d2; --node-text: #e0e0e0`

 for dark theme in adhocracy-plus
- Integration via React Context
- State managed in wrapper component
- Use existing Redux store
- Pass actions as props
- For QADD: Local state with useState
- No external state management
- Performance: Optimized for small trees
- Rich nodes: Modal with form for rich content editing
- Performance: Virtualization needed for 100+ nodes
- Current implementation: All nodes rendered
- Future: Consider virtualization (react-window) for 100+ nodes
- Subagents execute independent tasks in parallel

- Large tasks: single subagent per chunk
- Very large trees: Break into multiple subagents for different sections

- Minimap: dedicated subagent
- Details panel: dedicated subagent
- Search: dedicated subagent
- Zoom/pan: dedicated subagent (future enhancement)

- Keyboard navigation: dedicated subagent
- Accessibility: dedicated subagent
- Virtualization: dedicated subagent (for performance)
- Export/import: dedicated subagent
- Collaborative editing: dedicated subagent
- Undo/redo: dedicated subagent
- Theme: dedicated subagent
- Testing: subagents for different test scenarios
- Unit tests: main agent for fast feedback
- Integration tests: main agent for integration verification
- Accessibility tests: main agent for accessibility
- Performance tests: main agent for performance benchmarking
- Regression tests: main agent for regression prevention
- E2E tests: main agent for end-to-end testing
