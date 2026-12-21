// Gerado de `ddt/manager/VipLevelUpManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { InventoryItemInfo } from "../data/goods/InventoryItemInfo";
import { ItemManager } from "./ItemManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../constants/CacheConsts";
import { FrameShowAction } from "../action/FrameShowAction";
import type { VipLevelUpAwardsView } from "../view/bossbox/VipLevelUpAwardsView";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class VipLevelUpManager extends EventDispatcher {
  declare awardsFrame: VipLevelUpAwardsView;

  static _instance: VipLevelUpManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): VipLevelUpManager {
    if (VipLevelUpManager._instance == null) {
      VipLevelUpManager._instance = new VipLevelUpManager();
    }
    return VipLevelUpManager._instance;
  }

  initVIPLevelUpEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.VIP_LEVELUP, $m(this, "__vipLevelUp"));
  }

  __vipLevelUp(param1: CrazyTankSocketEvent): void {
    var _loc6_: InventoryItemInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: string = _loc2_.readUTF();
    var _loc4_: number = int(_loc2_.readByte());
    var _loc5_: any[] = [];
    while (_loc2_.bytesAvailable) {
      _loc6_ = new InventoryItemInfo();
      _loc6_.TemplateID = _loc2_.readInt();
      _loc6_ = ItemManager.fill(_loc6_);
      _loc6_.Count = _loc2_.readInt();
      _loc6_.IsBinds = _loc2_.readBoolean();
      _loc6_.ValidDate = _loc2_.readInt();
      _loc6_.StrengthenLevel = _loc2_.readInt();
      _loc6_.AttackCompose = _loc2_.readInt();
      _loc6_.DefendCompose = _loc2_.readInt();
      _loc6_.AgilityCompose = _loc2_.readInt();
      _loc6_.LuckCompose = _loc2_.readInt();
      _loc5_.push(_loc6_);
    }
    this.awardsFrame = ComponentFactory.Instance.creat("vip.vipLevelUpawardFrame");
    this.awardsFrame.vipLevelUpGoodsList = _loc5_;
    if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
      CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new FrameShowAction(this.awardsFrame));
    }
    else {
      this.awardsFrame.show();
    }
  }

}
$class(VipLevelUpManager, "ddt.manager.VipLevelUpManager", {
  fields(this: VipLevelUpManager) {
    this.awardsFrame ??= null;
  },
});
