import * as THREE from "three";

export const colors = { cyan: "#39d5ff", signal: "#ff7438", ice: "#eaf4fc" };

/** Module-level materials are shared by every mesh and live as long as the page. */
export const materials = {
  board: new THREE.MeshStandardMaterial({ color: "#0c2230", roughness: 0.55, metalness: 0.35 }),
  module: new THREE.MeshStandardMaterial({ color: "#12343f", roughness: 0.5, metalness: 0.3 }),
  black: new THREE.MeshStandardMaterial({ color: "#0b0e13", roughness: 0.4, metalness: 0.5 }),
  metal: new THREE.MeshStandardMaterial({ color: "#b9c6d3", roughness: 0.25, metalness: 0.95 }),
  gold: new THREE.MeshStandardMaterial({ color: "#d9a441", roughness: 0.3, metalness: 0.9 }),
  ceramic: new THREE.MeshStandardMaterial({ color: "#9a7b55", roughness: 0.6, metalness: 0.2 }),
  trace: new THREE.MeshBasicMaterial({ color: "#1d6f8c" }),
  silk: new THREE.MeshBasicMaterial({ color: "#708397" }),
  cyan: new THREE.MeshBasicMaterial({ color: colors.cyan, toneMapped: false }),
  signal: new THREE.MeshBasicMaterial({ color: colors.signal, toneMapped: false }),
};
