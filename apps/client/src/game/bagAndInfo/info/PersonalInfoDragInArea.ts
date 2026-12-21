// Gerado de `bagAndInfo/info/PersonalInfoDragInArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../ddt/interfaces/IAcceptDrag";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { DragEffect } from "../cell/DragEffect";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { EquipType } from "../../ddt/data/EquipType";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { DragManager } from "../../ddt/manager/DragManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { BagInfo } from "../../ddt/data/BagInfo";

export class PersonalInfoDragInArea extends Sprite {
  declare temInfo: InventoryItemInfo;
  declare temEffect: DragEffect;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(0, 0, 450, 310);
    this.graphics.endFill();
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if ((_loc2_.BindType == 1 || _loc2_.BindType == 2 || _loc2_.BindType == 3) && _loc2_.IsBinds == false && _loc2_.TemplateID != EquipType.WISHBEAD_ATTACK && _loc2_.TemplateID != EquipType.WISHBEAD_DEFENSE && _loc2_.TemplateID != EquipType.WISHBEAD_AGILE) {
      _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.BindsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
      this.temInfo = _loc2_;
      this.temEffect = param1;
      DragManager.acceptDrag(this, DragEffect.NONE);
      return;
    }
    if (_loc2_) {
      param1.action = DragEffect.NONE;
      if (_loc2_.Place < 31) {
        DragManager.acceptDrag(this);
      }
      else if (PlayerManager.Instance.Self.canEquip(_loc2_)) {
        SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, _loc2_.Place, BagInfo.EQUIPBAG, PlayerManager.Instance.getDressEquipPlace(_loc2_), _loc2_.Count);
        DragManager.acceptDrag(this, DragEffect.MOVE);
      }
      else {
        DragManager.acceptDrag(this);
      }
    }
  }

  __onResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.ESC_CLICK:
        _loc2_.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.sendDefy();
    }
  }

  sendDefy(): void {
    if (this.temInfo) {
      this.temEffect.action = DragEffect.NONE;
      if (this.temInfo.Place < 31) {
        DragManager.acceptDrag(this);
      }
      else if (PlayerManager.Instance.Self.canEquip(this.temInfo)) {
        SocketManager.Instance.out.sendMoveGoods(BagInfo.EQUIPBAG, this.temInfo.Place, BagInfo.EQUIPBAG, PlayerManager.Instance.getDressEquipPlace(this.temInfo));
        DragManager.acceptDrag(this, DragEffect.MOVE);
      }
      else {
        DragManager.acceptDrag(this);
      }
    }
  }

}
$class(PersonalInfoDragInArea, "bagAndInfo.info.PersonalInfoDragInArea", {
  implements: [IAcceptDrag],
  fields(this: PersonalInfoDragInArea) {
    this.temInfo ??= null;
    this.temEffect ??= null;
  },
});
