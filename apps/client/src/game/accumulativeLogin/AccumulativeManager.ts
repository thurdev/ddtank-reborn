// Gerado de `accumulativeLogin/AccumulativeManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { Event } from "@ddt/flash/events/Event";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { HallIconType } from "../hallIcon/HallIconType";
import { AccumulativeLoginView } from "./view/AccumulativeLoginView";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { AccumulativeLoginAnalyer } from "./AccumulativeLoginAnalyer";

export class AccumulativeManager extends EventDispatcher {
  declare dataDic: Dictionary;

  static readonly ACCUMULATIVE_AWARD_REFRESH: string = "accumulativeLoginAwardRefresh";
  static _instance: AccumulativeManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): AccumulativeManager {
    if (AccumulativeManager._instance == null) {
      AccumulativeManager._instance = new AccumulativeManager();
    }
    return AccumulativeManager._instance;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ACCUMULATIVELOGIN_AWARD, $m(this, "__awardHandler"));
  }

  __awardHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: SelfInfo = PlayerManager.Instance.Self;
    _loc3_.accumulativeLoginDays = _loc2_.readInt();
    _loc3_.accumulativeAwardDays = _loc2_.readInt();
    this.dispatchEvent(new Event(AccumulativeManager.ACCUMULATIVE_AWARD_REFRESH));
  }

  addAct(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.ACCUMULATIVE_LOGIN, true);
  }

  removeAct(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.ACCUMULATIVE_LOGIN, false);
  }

  loadTempleteDataComplete(param1: AccumulativeLoginAnalyer): void {
    this.dataDic = param1.accumulativeloginDataDic;
  }

  showFrame(): void {
    var _loc1_: AccumulativeLoginView = null;
    _loc1_ = null;
    _loc1_ = new AccumulativeLoginView();
    _loc1_.init();
    _loc1_.x = -227;
    HallIconManager.instance.showCommonFrame(_loc1_, "wonderfulActivityManager.btnTxt15");
  }

}
$class(AccumulativeManager, "accumulativeLogin.AccumulativeManager", {
  fields(this: AccumulativeManager) {
    this.dataDic ??= null;
  },
  describe: "v:dataDic:flash.utils::Dictionary",
});
