// Gerado de `com/pickgliss/utils/IListData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";

export interface IListData {
  get(param1: number): any;
  append(param1: any, param2?: number): void;
  appendAll(param1: any[], param2?: number): void;
  appendList(param1: IListData, param2?: number): void;
  replaceAt(param1: number, param2: any): any;
  removeAt(param1: number): any;
  remove(param1: any): any;
  removeRange(param1: number, param2: number): any[];
  indexOf(param1: any): number;
  contains(param1: any): boolean;
  first(): any;
  last(): any;
  pop(): any;
  shift(): any;
  size(): number;
  clear(): void;
  isEmpty(): boolean;
  toArray(): any[];
}
export const IListData = $interface("com.pickgliss.utils.IListData");
