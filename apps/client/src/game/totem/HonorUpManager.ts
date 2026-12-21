// Gerado de `totem/HonorUpManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { HonorUpDataAnalyz } from "./data/HonorUpDataAnalyz";

export class HonorUpManager extends EventDispatcher {
  declare upCount: number;
  declare _dataList: any[];

  static readonly UP_COUNT_UPDATE: string = "up_count_update";
  static _instance: HonorUpManager = null;

  constructor() {
    super();
    $init(this);
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HONOR_UP_COUNT, $m(this, "updateUpCount"));
  }

  static get instance(): HonorUpManager {
    if (HonorUpManager._instance == null) {
      HonorUpManager._instance = new HonorUpManager();
    }
    return HonorUpManager._instance;
  }

  get dataList(): any[] {
    return this._dataList;
  }

  updateUpCount(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    if (this.upCount != -1 && this.upCount != _loc3_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.totem.honorUp.success", this.dataList[_loc3_ - 1].honor), 0, true);
    }
    this.upCount = _loc3_;
    this.dispatchEvent(new Event(HonorUpManager.UP_COUNT_UPDATE));
  }

  setup(param1: HonorUpDataAnalyz): void {
    this._dataList = param1.dataList;
  }

}
$class(HonorUpManager, "totem.HonorUpManager", {
  fields(this: HonorUpManager) {
    this.upCount = -1;
    this._dataList ??= null;
  },
  describe: "v:upCount:int;a:dataList:Array:readonly",
});
