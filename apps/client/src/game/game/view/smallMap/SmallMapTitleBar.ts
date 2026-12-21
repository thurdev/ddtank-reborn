// Gerado de `game/view/smallMap/SmallMapTitleBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { TimeManager } from "../../../ddt/manager/TimeManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { RoomManager } from "../../../room/RoomManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { GameManager } from "../../GameManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { DungeonInfoEvent } from "../../../ddt/events/DungeonInfoEvent";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { SettingController } from "../../../setting/controll/SettingController";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { PathInfo } from "../../../ddt/data/PathInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Matrix } from "@ddt/flash/geom/Matrix";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { GameTurnButton } from "./GameTurnButton";
import type { MissionInfo } from "../../../ddt/data/map/MissionInfo";
import type { DungeonHelpView } from "../DungeonHelpView";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { RoomEvent } from "../../../ddt/events/RoomEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SmallMapTitleBar extends Sprite {
  declare _w: number;
  declare _h: number;
  declare _hardTxt: FilterFrameText;
  declare _back: BackBar;
  declare _exitBtn: SimpleBitmapButton;
  declare _settingBtn: SimpleBitmapButton;
  declare _turnButton: GameTurnButton;
  declare _mission: MissionInfo;
  declare _missionHelp: DungeonHelpView;
  declare _fieldNameLoader: DisplayLoader;
  declare _fieldName: Bitmap;
  declare alert: BaseAlerFrame;
  declare alert1: BaseAlerFrame;
  declare _startDate: Date;

  static readonly Ellipse: number = 4;

  constructor(param1: MissionInfo) {
    super();
    $init(this);
    this._startDate = TimeManager.Instance.Now();
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._back = new BackBar();
    this.addChild(this._back);
    this._hardTxt = ComponentFactory.Instance.creatComponentByStylename("asset.game.smallMapHardTxt");
    this.addChild(this._hardTxt);
    this._settingBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.settingButton");
    this.setTip(this._settingBtn, LanguageMgr.GetTranslation("tank.game.ToolStripView.set"));
    this.addChild(this._settingBtn);
    this._exitBtn = ComponentFactory.Instance.creatComponentByStylename("asset.game.exitButton");
    this.setTip(this._exitBtn, LanguageMgr.GetTranslation("tank.game.ToolStripView.exit"));
    this.addChild(this._exitBtn);
    this._turnButton = ComponentFactory.Instance.creatCustomObject("GameTurnButton", [this]);
    var _loc1_: number = RoomManager.Instance.current.type;
    if (!RoomManager.Instance.current.isDungeonType && _loc1_ != RoomInfo.FIGHT_LIB_ROOM && _loc1_ != RoomInfo.FRESHMAN_ROOM) {
      this._fieldNameLoader = LoaderManager.Instance.creatLoader(this.solveMapPath(), BaseLoader.BITMAP_LOADER);
      this._fieldNameLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
      LoaderManager.Instance.startLoad(this._fieldNameLoader);
      this._back.tipStyle = "ddt.view.tips.PreviewTip";
      this._back.tipDirctions = "3,1";
      this._back.tipGapV = 5;
    }
    this.drawBackgound();
  }

  __onLoadComplete(param1: LoaderEvent): void {
    this._fieldNameLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    this._back.tipData = (this._fieldNameLoader.content as Bitmap);
    ShowTipManager.Instance.addTip(this._back);
  }

  solveMapPath(): string {
    var _loc1_: string = PathManager.SITE_MAIN + "image/map/";
    if (GameManager.Instance.Current.gameMode == 8) {
      return _loc1_ + "1133/icon.png";
    }
    var _loc2_: number = GameManager.Instance.Current.mapIndex;
    if (RoomManager.Instance.current.mapId > 0) {
      _loc2_ = RoomManager.Instance.current.mapId;
    }
    return _loc1_ + (_loc2_.toString() + "/icon.png");
  }

  get turnButton(): GameTurnButton {
    return this._turnButton;
  }

  setTip(param1: SimpleBitmapButton, param2: string): void {
    param1.tipStyle = "ddt.view.tips.OneLineTip";
    param1.tipDirctions = "3,6,1";
    param1.tipGapV = 5;
    param1.tipData = param2;
  }

  drawBackgound(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.lineStyle(1, 3355443, 1, true);
    _loc1_.beginFill(16777215, 0.8);
    _loc1_.endFill();
    _loc1_.moveTo(0, this._h);
    _loc1_.lineTo(0, SmallMapTitleBar.Ellipse);
    _loc1_.curveTo(0, 0, SmallMapTitleBar.Ellipse, 0);
    _loc1_.lineTo(this._w - SmallMapTitleBar.Ellipse, 0);
    _loc1_.curveTo(this._w, 0, this._w, SmallMapTitleBar.Ellipse);
    _loc1_.lineTo(this._w, this._h);
    _loc1_.endFill();
    this._exitBtn.x = this._w - this._exitBtn.width - 2;
    this._settingBtn.x = this._exitBtn.x - this._settingBtn.width - 2;
    this._turnButton.x = this._w - this._turnButton.width >> 1;
    if (this._turnButton.x + this._turnButton.width > this._settingBtn.x) {
      this._turnButton.x = this._settingBtn.x - this._turnButton.width - 4;
    }
  }

  setBarrier(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._turnButton.text = param1 + "/" + param2;
  }

  removeEvent(): void {
    this._exitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__exit"));
    this._settingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__set"));
    this._turnButton.removeEventListener(MouseEvent.CLICK, $m(this, "__turnFieldClick"));
  }

  addEvent(): void {
    this._exitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__exit"));
    this._settingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__set"));
    this._turnButton.addEventListener(MouseEvent.CLICK, $m(this, "__turnFieldClick"));
  }

  __turnFieldClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new DungeonInfoEvent(DungeonInfoEvent.DungeonHelpChanged));
    StageReferance.stage.focus = null;
  }

  __turnCountChanged(param1: RoomEvent): void {
    this._turnButton.text = this._mission.turnCount + "/" + this._mission.maxTurnCount;
  }

  __set(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SettingController.Instance.switchVisible();
  }

  __exit(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this.alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.game.ToolStripView.isExit"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this.alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
      this.alert.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
      return;
    }
    if (RoomManager.Instance.current.type == 5) {
      this.alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.game.ToolStripView.isExitLib"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this.alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
      this.alert.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
      return;
    }
    if (!GameManager.Instance.Current.selfGamePlayer.isLiving) {
      if (GameManager.Instance.Current.selfGamePlayer.selfDieTimeDelayPassed) {
        if (RoomManager.Instance.current.type < 2) {
          this.alert1 = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.game.ToolStripView.isExitPVP"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
          this.alert1.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
          this.alert1.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
        }
        else {
          this.alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.game.ToolStripView.isExit"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          this.alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
          this.alert.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
        }
      }
      return;
    }
    var _loc2_: number = TimeManager.Instance.TimeSpanToNow(this._startDate).time;
    if (RoomManager.Instance.current.type >= 2 && RoomManager.Instance.current.type != RoomInfo.SCORE_ROOM && RoomManager.Instance.current.type != RoomInfo.RANK_ROOM && RoomManager.Instance.current.type != RoomInfo.SPECIAL_ACTIVITY_DUNGEON) {
      this.alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.game.ToolStripView.isExit"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this.alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
      this.alert.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
      return;
    }
    if (_loc2_ < PathInfo.SUCIDE_TIME) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.ToolStripView.cannotExit"));
      return;
    }
    if (RoomManager.Instance.current.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON) {
      this.alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.missionsettle.dungeon.leaveConfirm.contents"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, false, LayerManager.ALPHA_BLOCKGOUND);
      this.alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
      this.alert.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
      return;
    }
    this.alert1 = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.game.ToolStripView.isExitPVP"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
    this.alert1.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.alert1.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
  }

  __onKeyDown(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      ($as(param1.currentTarget, BaseAlerFrame)).dispatchEvent(new FrameEvent(FrameEvent.ENTER_CLICK));
    }
    else if (param1.keyCode == Keyboard.ESCAPE) {
      ($as(param1.currentTarget, BaseAlerFrame)).dispatchEvent(new FrameEvent(FrameEvent.ESC_CLICK));
    }
  }

  __responseHandler(param1: FrameEvent): void {
    ($as(param1.target, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    ($as(param1.target, BaseAlerFrame)).dispose();
    if (param1.target == this.alert) {
      this.alert = null;
    }
    else if (param1.target == this.alert1) {
      this.alert1 = null;
    }
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      GameInSocketOut.sendGamePlayerExit();
    }
  }

  set enableExit(param1: boolean) {
    this._exitBtn.enable = param1;
  }

  set width(param1: number) {
    param1 = +param1;
    this._w = int(param1);
    this._back.width = param1 + 0.5;
    this.drawBackgound();
  }

  set height(param1: number) {
    param1 = +param1;
    this._h = int(param1);
    this.drawBackgound();
  }

  set title(param1: string) {
    this._hardTxt.text = param1;
  }

  dispose(): void {
    this.removeEvent();
    if (this._hardTxt) {
      ObjectUtils.disposeObject(this._hardTxt);
      this._hardTxt = null;
    }
    if (this._exitBtn) {
      ObjectUtils.disposeObject(this._exitBtn);
      this._exitBtn = null;
    }
    if (this._settingBtn) {
      ObjectUtils.disposeObject(this._settingBtn);
      this._settingBtn = null;
    }
    if (this._turnButton) {
      ObjectUtils.disposeObject(this._turnButton);
      this._turnButton = null;
    }
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
      this._back = null;
    }
    if (this._fieldName) {
      ObjectUtils.disposeObject(this._fieldName);
    }
    this._fieldName = null;
    if (this._fieldNameLoader) {
      this._fieldNameLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    }
    this._fieldNameLoader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get width(): any { return super.width; }
  get height(): any { return super.height; }
}
$class(SmallMapTitleBar, "game.view.smallMap.SmallMapTitleBar", {
  implements: [Disposeable],
  fields(this: SmallMapTitleBar) {
    this._w = 162;
    this._h = 23;
    this._hardTxt ??= null;
    this._back ??= null;
    this._exitBtn ??= null;
    this._settingBtn ??= null;
    this._turnButton ??= null;
    this._mission ??= null;
    this._missionHelp ??= null;
    this._fieldNameLoader ??= null;
    this._fieldName ??= null;
    this.alert ??= null;
    this.alert1 ??= null;
    this._startDate ??= null;
  },
  describe: "a:turnButton:game.view.smallMap::GameTurnButton:readonly;a:enableExit:Boolean:writeonly;a:width:Number:writeonly;a:height:Number:writeonly;a:title:String:writeonly",
});

class BackBar extends Sprite {
  declare _w: number;
  declare _back1: Bitmap;
  declare _back2: Bitmap;
  declare _back3: Bitmap;
  declare _tipData: any;
  declare _tipDirction: string;
  declare _tipGapV: number;
  declare _tipGapH: number;
  declare _tipStyle: string;

  constructor() {
    super();
    $init(this);
    this._back1 = ComponentFactory.Instance.creatBitmap("asset.game.smallmap.TitleBack1");
    this._back2 = ComponentFactory.Instance.creatBitmap("asset.game.smallmap.TitleBack2");
    this._back3 = ComponentFactory.Instance.creatBitmap("asset.game.smallmap.TitleBack3");
  }

  set width(param1: number) {
    param1 = +param1;
    this._w = param1;
    this.draw();
  }

  draw(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginBitmapFill(this._back1.bitmapData, null, true, true);
    _loc1_.drawRect(0, 0, this._back1.width, this._back1.height);
    _loc1_.endFill();
    _loc1_.beginBitmapFill(this._back2.bitmapData, null, true, true);
    _loc1_.drawRect(this._back1.width, 0, this._w - this._back1.width - this._back3.width, this._back1.height);
    _loc1_.endFill();
    var _loc2_: Matrix = new Matrix();
    _loc2_.tx = this._w - this._back3.width;
    _loc1_.beginBitmapFill(this._back3.bitmapData, _loc2_, true, true);
    _loc1_.drawRect(this._w - this._back3.width, 0, this._back3.width, this._back1.height);
    _loc1_.endFill();
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (this._tipData == param1) {
      return;
    }
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirction;
  }

  set tipDirctions(param1: string) {
    if (this._tipDirction == param1) {
      return;
    }
    this._tipDirction = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    if (this._tipGapV == param1) {
      return;
    }
    this._tipGapV = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    if (this._tipGapH == param1) {
      return;
    }
    this._tipGapH = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    if (this._tipStyle == param1) {
      return;
    }
    this._tipStyle = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    if (this._back1) {
      ObjectUtils.disposeObject(this._back1);
      this._back1 = null;
    }
    if (this._back2) {
      ObjectUtils.disposeObject(this._back2);
      this._back2 = null;
    }
    if (this._back3) {
      ObjectUtils.disposeObject(this._back3);
      this._back3 = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get width(): any { return super.width; }
}
$class(BackBar, "game.view.smallMap.BackBar", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: BackBar) {
    this._w = 1;
    this._back1 ??= null;
    this._back2 ??= null;
    this._back3 ??= null;
    this._tipData ??= null;
    this._tipDirction ??= null;
    this._tipGapV ??= 0;
    this._tipGapH ??= 0;
    this._tipStyle ??= null;
  },
  describe: "a:width:Number:writeonly;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite;a:tipStyle:String:readwrite",
});
