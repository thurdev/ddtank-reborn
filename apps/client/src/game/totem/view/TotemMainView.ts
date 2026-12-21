// Gerado de `totem/view/TotemMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TotemActivateProtectView } from "./TotemActivateProtectView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { TotemLeftView } from "./TotemLeftView";
import type { TotemRightView } from "./TotemRightView";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class TotemMainView extends Sprite {
  declare _leftView: TotemLeftView;
  declare _rightView: TotemRightView;
  declare _activateProtectView: TotemActivateProtectView;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._leftView = ComponentFactory.Instance.creatCustomObject("totemLeftView");
    this._rightView = ComponentFactory.Instance.creatCustomObject("totemRightView");
    this._activateProtectView = new TotemActivateProtectView();
    this.addChild(this._rightView);
    this.addChild(this._leftView);
    this.addChild(this._activateProtectView);
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.TOTEM, $m(this, "refresh"));
  }

  refresh(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = false;
    var _loc3_: PackageIn = param1.pkg;
    _loc3_.readInt();
    PlayerManager.Instance.Self.damageScores = _loc3_.readInt();
    var _loc4_: number = _loc3_.readInt();
    if (_loc4_ == PlayerManager.Instance.Self.totemId) {
      _loc2_ = false;
      SoundManager.instance.play("202");
    }
    else {
      SoundManager.instance.play("201");
      _loc2_ = true;
      PlayerManager.Instance.Self.totemId = _loc4_;
    }
    this._leftView.refreshView(_loc2_);
    this._rightView.refreshView();
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.TOTEM, $m(this, "refresh"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._leftView = null;
    this._rightView = null;
    this._activateProtectView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemMainView, "totem.view.TotemMainView", {
  implements: [Disposeable],
  fields(this: TotemMainView) {
    this._leftView ??= null;
    this._rightView ??= null;
    this._activateProtectView ??= null;
  },
});
