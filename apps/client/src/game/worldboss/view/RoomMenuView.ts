// Gerado de `worldboss/view/RoomMenuView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class RoomMenuView extends Sprite {
  declare _menuIsOpen: boolean;
  declare _BG: Bitmap;
  declare _closeBtn: SimpleBitmapButton;
  declare _switchIMG: ScaleFrameImage;
  declare _returnBtn: SimpleBitmapButton;
  declare _continuBtn: SimpleBitmapButton;
  declare _continu: Function;

  constructor() {
    super();
    $init(this);
    this.initialize();
  }

  initialize(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.worldBossRoom.menuBG");
    this.addChild(this._BG);
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("asset.worldBossRoom.switchBtn");
    this.addChild(this._closeBtn);
    this._switchIMG = ComponentFactory.Instance.creatComponentByStylename("asset.worldBossRoom.switchIMG");
    this._switchIMG.setFrame(1);
    this._closeBtn.addChild(this._switchIMG);
    if (PathManager.hotSpringContinue) {
      this._continuBtn = ComponentFactory.Instance.creatComponentByStylename("asset.hotSpring.continuBtn");
      this.addChild(this._continuBtn);
    }
    this._returnBtn = ComponentFactory.Instance.creatComponentByStylename("asset.worldBossRoom.returnBtn");
    this.addChild(this._returnBtn);
    this.setEvent();
  }

  setEvent(): void {
    if (this._continuBtn) {
      this._continuBtn.addEventListener(MouseEvent.CLICK, $m(this, "__continu"));
    }
    this._returnBtn.addEventListener(MouseEvent.CLICK, $m(this, "backRoomList"));
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "switchMenu"));
  }

  __continu(param1: MouseEvent): void {
    this._continu();
  }

  backRoomList(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("worldboss.room.leaveroom"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameResponse"));
  }

  __frameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameResponse"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SocketManager.Instance.out.sendLeaveBossRoom();
        SoundManager.instance.play("008");
        this.dispatchEvent(new Event(Event.CLOSE));
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        _loc2_.dispose();
    }
  }

  switchMenu(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._menuIsOpen) {
      this._switchIMG.setFrame(2);
    }
    else {
      this._switchIMG.setFrame(1);
    }
    this.addEventListener(Event.ENTER_FRAME, $m(this, "menuShowOrHide"));
  }

  menuShowOrHide(param1: Event): void {
    var _loc2_: number = 0;
    _loc2_ = 34;
    if (this._menuIsOpen) {
      this.x += 20;
      if (this.x >= StageReferance.stageWidth - _loc2_) {
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "menuShowOrHide"));
        this.x = StageReferance.stageWidth - _loc2_;
        this._menuIsOpen = false;
      }
    }
    else {
      this.x -= 20;
      if (this.x <= StageReferance.stageWidth - this.width) {
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "menuShowOrHide"));
        this.x = StageReferance.stageWidth - this.width + 5;
        this._menuIsOpen = true;
      }
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._continuBtn) {
      ObjectUtils.disposeObject(this._continuBtn);
    }
    this._continuBtn = null;
    this._BG = null;
    this._closeBtn = null;
    this._switchIMG = null;
    this._returnBtn = null;
  }

}
$class(RoomMenuView, "worldboss.view.RoomMenuView", {
  implements: [Disposeable],
  fields(this: RoomMenuView) {
    this._menuIsOpen = true;
    this._BG ??= null;
    this._closeBtn ??= null;
    this._switchIMG ??= null;
    this._returnBtn ??= null;
    this._continuBtn ??= null;
    this._continu ??= null;
  },
});
