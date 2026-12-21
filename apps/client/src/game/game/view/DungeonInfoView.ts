// Gerado de `game/view/DungeonInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GameManager } from "../GameManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameEvent } from "../../ddt/events/GameEvent";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { TweenLite } from "../../com/greensock/TweenLite";
import { RoomManager } from "../../room/RoomManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LabyrinthManager } from "../../labyrinth/LabyrinthManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MissionInfo } from "../../ddt/data/map/MissionInfo";
import type { GameTurnButton } from "./smallMap/GameTurnButton";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { Point } from "@ddt/flash/geom/Point";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class DungeonInfoView extends Sprite {
  declare _bg: Bitmap;
  declare _helpBtn: SimpleBitmapButton;
  declare _title1: FilterFrameText;
  declare _title2: FilterFrameText;
  declare _title3: FilterFrameText;
  declare _title4: FilterFrameText;
  declare _info1: FilterFrameText;
  declare _info2: FilterFrameText;
  declare _info3: FilterFrameText;
  declare _info4: FilterFrameText;
  declare _info: MissionInfo;
  declare _button: GameTurnButton;
  declare _container: DisplayObjectContainer;
  declare _sourceRect: Rectangle;
  declare _tweened: boolean;
  declare _totalTrunTrainer: number;
  declare _Vy: number;
  declare _textFormat: TextFormat;

  constructor(param1: GameTurnButton, param2: DisplayObjectContainer) {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.missionInfoBgAsset");
    this.addChild(this._bg);
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfoViewButton");
    this.addChild(this._helpBtn);
    this._title1 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfoTitle1Txt");
    this.addChild(this._title1);
    this._title2 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfoTitle2Txt");
    this.addChild(this._title2);
    this._title3 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfoTitle3Txt");
    this.addChild(this._title3);
    this._title4 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfoTitle4Txt");
    this.addChild(this._title4);
    this._info1 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfo1Txt");
    this.addChild(this._info1);
    this._info2 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfo2Txt");
    this.addChild(this._info2);
    this._info3 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfo3Txt");
    this.addChild(this._info3);
    this._info4 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionInfo4Txt");
    this.addChild(this._info4);
    this._info = GameManager.Instance.Current.missionInfo;
    if (this._info.title1) {
      this._title1.text = this._info.title1;
    }
    if (this._info.title2) {
      this._title2.text = this._info.title2;
      if (this._title2.textHeight < 20) {
        this._title2.y = 30;
      }
    }
    if (this._info.title3) {
      this._title3.text = this._info.title3;
    }
    if (this._info.title4) {
      this._title4.text = this._info.title4;
    }
    this._sourceRect = this.getBounds(this);
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("asset.game.barrierPos");
    this._sourceRect.x = _loc3_.x;
    this._sourceRect.y = _loc3_.y;
    this._container = param2;
    this._button = param1;
    this._textFormat = ComponentFactory.Instance.model.getSet("game.missionInfoTitle_Text2");
    this.addEvent();
  }

  addEvent(): void {
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__openHelpHandler"));
  }

  removeEvent(): void {
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__openHelpHandler"));
  }

  __openHelpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new GameEvent(GameEvent.DungeonHelpVisibleChanged, true));
  }

  barrierInfoHandler(param1: CrazyTankSocketEvent): void {
    this._info = GameManager.Instance.Current.missionInfo;
    var _loc2_: PackageIn = param1.pkg;
    this._info.currentValue1 = _loc2_.readInt();
    this._info.currentValue2 = _loc2_.readInt();
    this._info.currentValue3 = _loc2_.readInt();
    this._info.currentValue4 = _loc2_.readInt();
    this.upView();
    this.dispatchEvent(new GameEvent(GameEvent.UPDATE_SMALLMAPVIEW, true));
  }

  trainerView(param1: number): void {
    param1 |= 0;
    this._title1.text = "TRUN";
    if (param1 == -1) {
      this._info1.text = "";
      return;
    }
    this._info1.text = param1.toString() + "/" + this._totalTrunTrainer.toString();
    if (this._totalTrunTrainer == param1) {
      StateManager.setState(StateType.MAIN);
    }
  }

  open(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = null;
    TweenLite.killTweensOf(this);
    _loc1_ = this._button.getBounds(this._container);
    this.x = _loc1_.x;
    this.y = _loc1_.y;
    this.width = _loc1_.width;
    this.height = _loc1_.height;
    this._container.addChild(this);
    TweenLite.to(this, 0.3, { "x": this._sourceRect.x, "y": this._sourceRect.y, "width": this._sourceRect.width, "height": this._sourceRect.height });
  }

  closeComplete(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._button) {
      this._button.shine();
    }
  }

  close(): void {
    TweenLite.killTweensOf(this);
    this.x = this._sourceRect.x;
    this.y = this._sourceRect.y;
    this.width = this._sourceRect.width;
    this.height = this._sourceRect.height;
    var _loc1_: Rectangle = this._button.getBounds(this._container);
    TweenLite.to(this, 0.3, { "x": _loc1_.x, "y": _loc1_.y, "width": _loc1_.width, "height": _loc1_.height, "onComplete": $m(this, "closeComplete") });
    this.dispatchEvent(new GameEvent(GameEvent.DungeonHelpVisibleChanged, false));
  }

  upView(): void {
    if (this._info.currentValue1 != -1 && this._info.totalValue1 > 0) {
      this._info1.text = this._info.currentValue1 + "/" + this._info.totalValue1;
    }
    if (this._info.currentValue2 != -1 && this._info.totalValue2 > 0) {
      this._info2.text = this._info.currentValue2 + "/" + this._info.totalValue2;
    }
    if (this._info.currentValue3 != -1 && this._info.totalValue3 > 0) {
      this._info3.text = this._info.currentValue3 + "/" + this._info.totalValue3;
    }
    if (this._info.currentValue4 != -1 && this._info.totalValue4 > 0) {
      this._info4.text = this._info.currentValue4 + "/" + this._info.totalValue4;
    }
    if (RoomManager.Instance.current.type == RoomInfo.LANBYRINTH_ROOM) {
      this._title3.text = LanguageMgr.GetTranslation("game.view.DungeonInfoView.title3");
      this._info3.text = LabyrinthManager.Instance.model.currentFloor.toString();
      this._title3.setTextFormat(this._textFormat);
      this._info3.setTextFormat(this._textFormat);
    }
  }

  dispose(): void {
    TweenLite.killTweensOf(this);
    this.removeEvent();
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this._helpBtn.dispose();
    this._helpBtn = null;
    this._title1.dispose();
    this._title1 = null;
    this._title2.dispose();
    this._title2 = null;
    this._title3.dispose();
    this._title3 = null;
    this._title4.dispose();
    this._title4 = null;
    this._info1.dispose();
    this._info1 = null;
    this._info2.dispose();
    this._info2 = null;
    this._info3.dispose();
    this._info3 = null;
    this._info4.dispose();
    this._info4 = null;
    this._info = null;
    this._button = null;
    this._container = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DungeonInfoView, "game.view.DungeonInfoView", {
  fields(this: DungeonInfoView) {
    this._bg ??= null;
    this._helpBtn ??= null;
    this._title1 ??= null;
    this._title2 ??= null;
    this._title3 ??= null;
    this._title4 ??= null;
    this._info1 ??= null;
    this._info2 ??= null;
    this._info3 ??= null;
    this._info4 ??= null;
    this._info ??= null;
    this._button ??= null;
    this._container ??= null;
    this._sourceRect ??= null;
    this._tweened = false;
    this._totalTrunTrainer = 100;
    this._Vy ??= 0;
    this._textFormat ??= null;
  },
});
