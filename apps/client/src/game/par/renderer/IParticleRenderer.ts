// Gerado de `par/renderer/IParticleRenderer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { Particle } from "../particals/Particle";

export interface IParticleRenderer {
  renderParticles(param1: Particle[]): void;
  addParticle(param1: Particle): void;
  removeParticle(param1: Particle): void;
  reset(): void;
  dispose(): void;
}
export const IParticleRenderer = $interface("par.renderer.IParticleRenderer");
