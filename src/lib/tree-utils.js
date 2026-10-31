// src/lib/tree-utils.js
export function buildTree(items, { idKey = "id", parentKey = "parentId", childrenKey = "children" } = {}) {
  const map = new Map();
  const roots = [];
  for (const item of items || []) {
    map.set(item[idKey], { ...item, [childrenKey]: [] });
  }
  for (const item of items || []) {
    const node = map.get(item[idKey]);
    const parentId = item[parentKey];
    if (parentId != null && map.has(parentId)) {
      map.get(parentId)[childrenKey].push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

export function flattenTree(root, { childrenKey = "children", depth = 0 } = {}) {
  const out = [];
  function walk(node, d) {
    out.push({ ...node, depth: d });
    for (const child of node[childrenKey] || []) walk(child, d + 1);
  }
  if (Array.isArray(root)) root.forEach((n) => walk(n, depth));
  else if (root) walk(root, depth);
  return out;
}

export function findInTree(root, predicate, { childrenKey = "children" } = {}) {
  if (!root) return null;
  if (Array.isArray(root)) {
    for (const node of root) {
      const found = findInTree(node, predicate, { childrenKey });
      if (found) return found;
    }
    return null;
  }
  if (predicate(root)) return root;
  for (const child of root[childrenKey] || []) {
    const found = findInTree(child, predicate, { childrenKey });
    if (found) return found;
  }
  return null;
}
