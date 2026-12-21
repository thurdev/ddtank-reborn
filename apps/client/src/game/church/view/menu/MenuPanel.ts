// Gerado de `church/view/menu/MenuPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MenuItem } from "./MenuItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ChurchManager } from "../../../ddt/manager/ChurchManager";
import { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { Point } from "@ddt/flash/geom/Point";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Event } from "@ddt/flash/events/Event";

export class MenuPanel extends Sprite {
  declare _info: PlayerInfo;
  declare _kickGuest: MenuItem;
  declare _blackGuest: MenuItem;
  declare _bg: Scale9CornerImage;

  static readonly STARTPOS: number = 10;
  static readonly STARTPOS_OFSET: number = 18;
  static readonly GUEST_X: number = 9;
  static readonly THIS_X_OFSET: number = 95;
  static readonly THIS_Y_OFSET: number = 55;

  constructor() {
    var _loc1_: number = NaN;
    _loc1_ = NaN;
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creat("church.weddingRoom.guestListMenuBg");
    this.addChildAt(this._bg, 0);
    _loc1_ = MenuPanel.STARTPOS;
    this._kickGuest = new MenuItem(LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.exitRoom"));
    this._kickGuest.x = MenuPanel.GUEST_X;
    this._kickGuest.y = _loc1_;
    _loc1_ += MenuPanel.STARTPOS_OFSET;
    this._kickGuest.addEventListener("menuClick", $m(this, "__menuClick"));
    this.addChild(this._kickGuest);
    this._blackGuest = new MenuItem(LanguageMgr.GetTranslation("tank.menu.AddBlack"));
    this._blackGuest.x = MenuPanel.GUEST_X;
    this._blackGuest.y = _loc1_;
    _loc1_ += MenuPanel.STARTPOS_OFSET;
    this._blackGuest.addEventListener("menuClick", $m(this, "__menuClick"));
    this.addChild(this._blackGuest);
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(-3000, -3000, 6000, 6000);
    this.graphics.endFill();
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
  }

  set playerInfo(param1: PlayerInfo) {
    this._info = param1;
  }

  __mouseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.hide();
  }

  __menuClick(param1: Event): void {
    if (ChurchManager.instance.currentRoom.status == ChurchRoomInfo.WEDDING_ING) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.menu.MenuPanel.menuClick"));
      return;
    }
    if (this._info) {
      switch (param1.currentTarget) {
        case this._kickGuest:
          SocketManager.Instance.out.sendChurchKick(this._info.ID);
          break;
        case this._blackGuest:
          SocketManager.Instance.out.sendChurchForbid(this._info.ID);
      }
    }
  }

  show(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER);
    if (this.stage && this.parent) {
      _loc1_ = this.parent.globalToLocal(new Point(this.stage.mouseX, this.stage.mouseY));
      this.x = _loc1_.x;
      this.y = _loc1_.y;
      if (this.x + MenuPanel.THIS_X_OFSET > this.stage.stageWidth) {
        this.x = this.x - MenuPanel.THIS_X_OFSET;
      }
      if (this.y + MenuPanel.THIS_Y_OFSET > this.stage.stageHeight) {
        this.y = this.stage.stageHeight - MenuPanel.THIS_Y_OFSET;
      }
    }
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this._blackGuest.removeEventListener("menuClick", $m(this, "__menuClick"));
    this._info = null;
    if (this._kickGuest && this._kickGuest.parent) {
      this._kickGuest.parent.removeChild(this._kickGuest);
    }
    if (this._kickGuest) {
      this._kickGuest.dispose();
    }
    this._kickGuest = null;
    if (this._blackGuest && this._blackGuest.parent) {
      this._blackGuest.parent.removeChild(this._blackGuest);
    }
    if (this._blackGuest) {
      this._blackGuest.dispose();
    }
    this._blackGuest = null;
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.dispose();
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MenuPanel, "church.view.menu.MenuPanel", {
  fields(this: MenuPanel) {
    this._info ??= null;
    this._kickGuest ??= null;
    this._blackGuest ??= null;
    this._bg ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:writeonly",
});
