// Gerado de `newTitle/NewTitleManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $keys, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { NewTitleDataAnalyz } from "./analyzer/NewTitleDataAnalyz";
import type { NewTitleModel } from "./model/NewTitleModel";

export class NewTitleManager extends EventDispatcher {
  declare ShowTitle: boolean;
  declare _titleInfo: Dictionary;
  declare _titleArray: any[];

  static FIRST_TITLEID: number = 602;
  static loadComplete: boolean = false;
  static useFirst: boolean = true;
  static _instance: NewTitleManager = null;

  constructor(target: IEventDispatcher = null) {
    super();
    $init(this);
  }

  static get instance(): NewTitleManager {
    if (!NewTitleManager._instance) {
      NewTitleManager._instance = new NewTitleManager();
    }
    return NewTitleManager._instance;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.NewTitle, $m(this, "__onGetHideTitleFlag"));
  }

  __onGetHideTitleFlag(event: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = event.pkg;
    NewTitleManager.instance.ShowTitle = !_loc2_.readBoolean();
  }

  newTitleDataSetup(analyzer: NewTitleDataAnalyz): void {
    var _loc2_: any = undefined;
    this._titleInfo = analyzer.list;
    this._titleArray = [];
    var _loc3_: any = this._titleInfo;
    for (_loc2_ of $keys(this._titleInfo)) {
      this._titleArray.push(this._titleInfo.get(_loc2_));
    }
    this._titleArray.sortOn("Order", 16);
  }

  getTitleByName(name: string): NewTitleModel {
    var _loc3_: number = 0;
    var _loc2_: NewTitleModel = null;
    _loc3_ = 0;
    while (_loc3_ < this._titleArray.length) {
      if (this._titleArray[_loc3_].Name == name) {
        _loc2_ = this._titleArray[_loc3_];
        break;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  getTitleInfoByID(id: number): NewTitleModel {
    id |= 0;
    return this._titleInfo.get(id);
  }

  get titleInfo(): Dictionary {
    return this._titleInfo;
  }

  get titleArray(): any[] {
    return this._titleArray;
  }

}
$class(NewTitleManager, "newTitle.NewTitleManager", {
  fields(this: NewTitleManager) {
    this.ShowTitle = true;
    this._titleInfo ??= null;
    this._titleArray ??= null;
  },
  describe: "v:ShowTitle:Boolean;a:titleInfo:flash.utils::Dictionary:readonly;a:titleArray:Array:readonly",
});
