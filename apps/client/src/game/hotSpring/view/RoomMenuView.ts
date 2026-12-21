// Gerado de `hotSpring/view/RoomMenuView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { HotSpringRoomController } from "../controller/HotSpringRoomController";
import type { HotSpringRoomModel } from "../model/HotSpringRoomModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class RoomMenuView extends Sprite {
  declare _controller: HotSpringRoomController;
  declare _model: HotSpringRoomModel;
  declare _menuIsOpen: boolean;
  declare _BG: Bitmap;
  declare _closeBtn: SimpleBitmapButton;
  declare _switchIMG: ScaleFrameImage;
  declare _returnBtn: SimpleBitmapButton;
  declare _continuBtn: SimpleBitmapButton;
  declare _continu: Function;

  constructor(param1: HotSpringRoomController, param2: HotSpringRoomModel, continu: Function) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this._continu = continu;
    this.initialize();
  }

  initialize(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.hotSpring.menuBG");
    this.addChild(this._BG);
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("asset.hotSpring.switchBtn");
    this.addChild(this._closeBtn);
    this._switchIMG = ComponentFactory.Instance.creatComponentByStylename("asset.hotSpring.switchIMG");
    this._switchIMG.setFrame(1);
    this._closeBtn.addChild(this._switchIMG);
    this._continuBtn = ComponentFactory.Instance.creatComponentByStylename("asset.hotSpring.continuBtn");
    this.addChild(this._continuBtn);
    this._returnBtn = ComponentFactory.Instance.creatComponentByStylename("asset.hotSpring.returnBtn");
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

  __continu(evt: MouseEvent): void {
    this._continu();
  }

  backRoomList(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    StateManager.setState(StateType.HOT_SPRING_ROOM_LIST);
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
    if (this._menuIsOpen) {
      this.x += 20;
      if (this.x >= StageReferance.stageWidth - this.width + (this.width - 34)) {
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "menuShowOrHide"));
        this.x = StageReferance.stageWidth - this.width + (this.width - 34);
        this._menuIsOpen = false;
      }
    }
    else {
      this.x -= 20;
      if (this.x <= StageReferance.stageWidth - this.width) {
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "menuShowOrHide"));
        this.x = StageReferance.stageWidth - this.width;
        this._menuIsOpen = true;
      }
    }
  }

  dispose(): void {
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._closeBtn) {
      ObjectUtils.disposeObject(this._closeBtn);
    }
    this._closeBtn = null;
    if (this._switchIMG) {
      ObjectUtils.disposeObject(this._switchIMG);
    }
    this._switchIMG = null;
    if (this._returnBtn) {
      ObjectUtils.disposeObject(this._returnBtn);
    }
    this._returnBtn = null;
    if (this._continuBtn) {
      ObjectUtils.disposeObject(this._continuBtn);
    }
    this._continuBtn = null;
    this._controller = null;
    this._model = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomMenuView, "hotSpring.view.RoomMenuView", {
  implements: [Disposeable],
  fields(this: RoomMenuView) {
    this._controller ??= null;
    this._model ??= null;
    this._menuIsOpen = true;
    this._BG ??= null;
    this._closeBtn ??= null;
    this._switchIMG ??= null;
    this._returnBtn ??= null;
    this._continuBtn ??= null;
    this._continu ??= null;
  },
});
