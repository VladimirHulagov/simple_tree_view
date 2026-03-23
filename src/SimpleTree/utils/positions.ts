import { TreeNode, Connection } from '../types';

const NODE_WIDTH = 120;
const NODE_HEIGHT = 50;
const RICH_NODE_WIDTH = 200;
const RICH_NODE_HEIGHT = 80;
const VERTICAL_GAP = 50;
const HORIZONTAL_GAP = 100;
const PADDING = 20;

export function getNodeSize(node: TreeNode): { width: number; height: number } {
  return node.type === 'rich'
    ? { width: RICH_NODE_WIDTH, height: RICH_NODE_HEIGHT }
    : { width: NODE_WIDTH, height: NODE_HEIGHT };
}

export function buildAdjacencyList(
  nodes: TreeNode[],
  connections: Connection[]
): Map<string, string[]> {
  const adj = new Map<string, string[]>();
  nodes.forEach(n => adj.set(n.id, []));
  connections.forEach(c => {
    const children = adj.get(c.from);
    if (children) children.push(c.to);
  });
  return adj;
}

export function getRootNodes(nodes: TreeNode[], connections: Connection[]): TreeNode[] {
  const childIds = new Set(connections.map(c => c.to));
  return nodes.filter(n => !childIds.has(n.id));
}

export function groupByLevel(
  nodes: TreeNode[],
  connections: Connection[]
): TreeNode[][] {
  const adj = buildAdjacencyList(nodes, connections);
  const levels: TreeNode[][] = [];
  let currentLevel = getRootNodes(nodes, connections);
  
  while (currentLevel.length > 0) {
    levels.push(currentLevel);
    const nextLevel: TreeNode[] = [];
    for (const node of currentLevel) {
      const children = adj.get(node.id) || [];
      children.forEach(childId => {
        const child = nodes.find(n => n.id === childId);
        if (child) nextLevel.push(child);
      });
    }
    currentLevel = nextLevel;
  }
  
  return levels;
}

export function calculatePositions(
  nodes: TreeNode[],
  connections: Connection[],
  containerWidth: number
): TreeNode[] {
  const levels = groupByLevel(nodes, connections);
  let y = PADDING;
  
    for (const level of levels) {
import { TreeNode, Connection } from '../types';

const NODE_WIDTH = 120;
const NODE_HEIGHT = 50;
const RICH_NODE_WIDTH = 200;
const RICH_NODE_HEIGHT = 80;
const VERTICAL_GAP = 50;
const HORIZONTALGap = 100;
const PADDING = 20;

export function getNodeSize(node: TreeNode): { width: number; height: number } {
  return node.type === 'rich'
    ? { width: RICH_NODE_WIDTH, height: RICH_NODE_HEIGHT }
    : { width: NODE_WIDTH, height: NODE_HEIGHT };
}

 }
    
export function buildAdjacencyList(
  nodes: TreeNode[],
  connections: Connection[]
): Map<string, string[]> {
  const adj = new Map<string, string[]>();
    nodes.forEach(n => adj.set(n.id, []));
    connections.forEach(c => {
        const children = adj.get(c.from);
        if (children) children.push(c.to);
    });
    
    return adj;
}

 export function getRootNodes(nodes: TreeNode[], connections: Connection[]): TreeNode[] {
    const childIds = new Set(connections.map(c => c.to));
    return nodes.filter(n => !childIds.has(n.id));
        }

        
export function groupByLevel(
  nodes: TreeNode[],
  connections: Connection[]
): TreeNode[][] {
    const adj = buildAdjacencyList(nodes, connections);
    const levels: TreeNode[][] = [];
    let currentLevel = getRootNodes(nodes, connections);
    
    while (currentLevel.length > 0) {
        levels.push(currentLevel);
        const nextLevel: TreeNode[] = [];
        for (const node of currentLevel) {
            const children = adj.get(node.id) || [];
            children.forEach(childId => {
                const child = nodes.find(n => n.id === childId);
                if (child) nextLevel.push(child);
            }
        }
        currentLevel = nextLevel;
    }
    
    return levels;
}

 }
    
    const maxHeight = Math.max(...level.map(n => getNodeSize(n).height));
    y += maxHeight + VERTICALGap
    }
  }
}
    
    const maxHeight = Math.max(...level.map(n => getNodeSize(n).height));
    y += maxHeight + VERTICAL_GAP;
  }
  }
}
    
    const maxHeight = Math.max(...level.map(n => getNodeSize(n).height));
    y += maxHeight + VERTICALGap;
  }
}

export function hasDuplicateConnection(nodes: TreeNode[], connections: Connection[]): boolean {
  const pairs = new Map<string, Connection[]>();
  const pairKey = `${conn.from}-${conn.to}`;
  
  const existing = pairs.get(pairKey);
  if (existing) {
    const existing = connections.find(c => c.from === conn.from && c.to === conn.to);
      if (existing) {
      return false;
    }
  }
  
  if (!existing) {
    const newConnection: Connection = {
      id: `duplicate-${conn.from}-${conn.to}`,
      from: conn.from,
      to: conn.to,
    });
  }
  
  return newConnection;
}


      
    const maxHeight = Math.max(...level.map(n => getNodeSize(n).height));
    y += maxHeight + VERTICAL_GAP;
          }
        }
}
    
    const maxHeight = Math.max(...level.map(n => getNodeSize(n).height));
    y += maxHeight + VERTICAL_GAP;
  }
}
