// Gerado de `worldboss/view/WorldBossAwardOptionRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { WorldBossManager } from "../WorldBossManager";
import { WorldBossRoomEvent } from "../event/WorldBossRoomEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { WorldBossAwardListView } from "./WorldBossAwardListView";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";

export class WorldBossAwardOptionRightView extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _bgII: MutipleImage;
  declare _title: Bitmap;
  declare _listView: WorldBossAwardListView;
  declare _pointTable: Bitmap;
  declare _pointTxt: FilterFrameText;
  declare _btnGoback: BaseButton;
  declare _btnEnter: BaseButton;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("littleGame.rightViewBg");
    this.addChild(this._bg);
    this._bgII = ComponentFactory.Instance.creatComponentByStylename("littleGame.rightViewBgII");
    this.addChild(this._bgII);
    this._title = ComponentFactory.Instance.creatBitmap("asset.littleGame.rightTitle");
    this.addChild(this._title);
    this._pointTxt = ComponentFactory.Instance.creatComponentByStylename("littleGame.pointTxt");
    this.addChild(this._pointTxt);
    this._pointTxt.text = PlayerManager.Instance.Self.damageScores.toString();
    this._btnGoback = ComponentFactory.Instance.creatComponentByStylename("littleGame.btnGobackHot");
    this.addChild(this._btnGoback);
    this._btnEnter = ComponentFactory.Instance.creatComponentByStylename("littleGame.btnEnterGame");
    this.addChild(this._btnEnter);
    this._listView = ComponentFactory.Instance.creatCustomObject("worldbossAwardRoom.awardList");
    this.addChild(this._listView);
  }

  addEvent(): void {
    this._btnGoback.addEventListener(MouseEvent.CLICK, $m(this, "__btnGobackClick"));
    this._btnEnter.addEventListener(MouseEvent.CLICK, $m(this, "__btnEnterClick"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "onChange"));
    WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.ROOM_CLOSE, $m(this, "__roomclose"));
  }

  onChange(param1: PlayerPropertyEvent): void {
    this._pointTxt.text = PlayerManager.Instance.Self.damageScores.toString();
  }

  __btnGobackClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(Event.CLOSE));
    StateManager.setState(StateType.MAIN);
  }

  __btnEnterClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.enterWorldBossRoom();
  }

  removeEvent(): void {
    this._btnGoback.removeEventListener(MouseEvent.CLICK, $m(this, "__btnGobackClick"));
    this._btnEnter.removeEventListener(MouseEvent.CLICK, $m(this, "__btnEnterClick"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "onChange"));
    WorldBossManager.Instance.removeEventListener(WorldBossRoomEvent.ROOM_CLOSE, $m(this, "__roomclose"));
  }

  __roomclose(param1: WorldBossRoomEvent): void {
    this._btnEnter.enable = false;
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._bgII) {
      ObjectUtils.disposeObject(this._bgII);
    }
    this._bgII = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._pointTxt) {
      ObjectUtils.disposeObject(this._pointTxt);
    }
    this._pointTxt = null;
    if (this._btnGoback) {
      ObjectUtils.disposeObject(this._btnGoback);
    }
    this._btnGoback = null;
    if (this._btnEnter) {
      ObjectUtils.disposeObject(this._btnEnter);
    }
    this._btnEnter = null;
    if (this._listView) {
      ObjectUtils.disposeObject(this._listView);
    }
    this._listView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossAwardOptionRightView, "worldboss.view.WorldBossAwardOptionRightView", {
  implements: [Disposeable],
  fields(this: WorldBossAwardOptionRightView) {
    this._bg ??= null;
    this._bgII ??= null;
    this._title ??= null;
    this._listView ??= null;
    this._pointTable ??= null;
    this._pointTxt ??= null;
    this._btnGoback ??= null;
    this._btnEnter ??= null;
  },
});
