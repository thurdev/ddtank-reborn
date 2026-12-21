// Gerado de `equipretrieve/RetrieveModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { BagInfo } from "../ddt/data/BagInfo";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { StoreCell } from "../store/StoreCell";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";

export class RetrieveModel {
  declare _CellsInfoArr: any[];
  declare _resultCell: any;
  declare isFull: boolean;
  declare _equipmentBag: BagInfo;

  static readonly EmailX: number = 776;
  static readonly EmailY: number = 572;
  static _instance: RetrieveModel = null;

  constructor() {
    $init(this);
  }

  static get Instance(): RetrieveModel {
    if (RetrieveModel._instance == null) {
      RetrieveModel._instance = new RetrieveModel();
    }
    return RetrieveModel._instance;
  }

  start(param1: SelfInfo): void {
    this._CellsInfoArr = new Array();
    this._CellsInfoArr = [null, null, null, null, null];
    this._equipmentBag = param1.Bag;
  }

  get equipmentBag(): BagInfo {
    return this._equipmentBag;
  }

  setSaveCells(param1: StoreCell, param2: number): void {
    param2 |= 0;
    if (this._CellsInfoArr[param2] == null) {
      this._CellsInfoArr[param2] = new Object();
    }
    this._CellsInfoArr[param2].info = param1.info;
    this._CellsInfoArr[param2].oldx = param1.x;
    this._CellsInfoArr[param2].oldy = param1.y;
  }

  setSaveInfo(param1: InventoryItemInfo, param2: number): void {
    param2 |= 0;
    this._CellsInfoArr[param2].info = param1;
  }

  setSavePlaceType(param1: InventoryItemInfo, param2: number): void {
    param2 |= 0;
    if (param1.BagType == BagInfo.EQUIPBAG || param1.BagType == BagInfo.PROPBAG) {
      this._CellsInfoArr[param2].Place = param1.Place;
      this._CellsInfoArr[param2].BagType = param1.BagType;
    }
  }

  getSaveCells(param1: number): any {
    param1 |= 0;
    if (this._CellsInfoArr[param1].info) {
      this._CellsInfoArr[param1].info.Count = 1;
    }
    return this._CellsInfoArr[param1];
  }

  setresultCell(param1: any): void {
    if (this._resultCell == null) {
      this._resultCell = new Object();
    }
    this._resultCell.point = param1.point;
    this._resultCell.place = int(param1.place);
    this._resultCell.bagType = int(param1.bagType);
    this._resultCell.cell = param1.cell;
  }

  getresultCell(): any {
    return this._resultCell;
  }

  replay(): void {
    this._CellsInfoArr = new Array();
    this._resultCell = new Object();
  }

}
$class(RetrieveModel, "equipretrieve.RetrieveModel", {
  fields(this: RetrieveModel) {
    this._CellsInfoArr ??= null;
    this._resultCell ??= null;
    this.isFull = false;
    this._equipmentBag ??= null;
  },
  describe: "v:isFull:Boolean;a:equipmentBag:ddt.data::BagInfo:readonly",
});
