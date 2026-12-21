// Gerado de `eliteGame/view/EliteGamePaarungFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $keys, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { EliteGameController } from "../EliteGameController";
import { EliteGameEvent } from "../EliteGameEvent";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { EliteGamePaarungText } from "./EliteGamePaarungText";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { EliteGameTopSixteenInfo } from "../info/EliteGameTopSixteenInfo";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { PlayerPortraitView } from "../../ddt/view/PlayerPortraitView";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class EliteGamePaarungFrame extends Frame {
  declare _tilteBmp: Bitmap;
  declare _bg: Bitmap;
  declare _championBg: Bitmap;
  declare _tip1: Bitmap;
  declare _tip2: Bitmap;
  declare _tip3: Bitmap;
  declare _tip4: Bitmap;
  declare _between30_40: SelectedCheckButton;
  declare _between41_50: SelectedCheckButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _isPress1: boolean;
  declare _isPress2: boolean;
  declare _texts: any;
  declare _topSixteen: EliteGameTopSixteenInfo[];
  declare _paarungRound: DictionaryData;
  declare _protrait: PlayerPortraitView;
  declare _playerInfo: PlayerInfo;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("eliteGame.readyFrame.title");
    this._tilteBmp = ComponentFactory.Instance.creatBitmap("EliteGame.pauungview.title");
    this._bg = ComponentFactory.Instance.creatBitmap("EliteGame.pauungview.BG");
    this._championBg = ComponentFactory.Instance.creatBitmap("EliteGame.pauungview.championBG");
    this._tip1 = ComponentFactory.Instance.creatBitmap("EliteGame.pauungview.16");
    this._tip2 = ComponentFactory.Instance.creatBitmap("EliteGame.pauungview.8");
    this._tip3 = ComponentFactory.Instance.creatBitmap("EliteGame.pauungview.4");
    this._tip4 = ComponentFactory.Instance.creatBitmap("EliteGame.pauungview.2");
    this._between30_40 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.between30_40Btn");
    this._between41_50 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.between41_50Btn");
    this.addToContent(this._tilteBmp);
    this.addToContent(this._bg);
    this.addToContent(this._championBg);
    this.addToContent(this._tip1);
    this.addToContent(this._tip2);
    this.addToContent(this._tip3);
    this.addToContent(this._tip4);
    this.addToContent(this._between30_40);
    this.addToContent(this._between41_50);
    this._texts = new Object();
    this.createText(1, 16);
    this.createText(2, 8);
    this.createText(3, 4);
    this.createText(4, 2);
    this.createText(5, 1);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._between30_40);
    this._btnGroup.addSelectItem(this._between41_50);
    if (PlayerManager.Instance.Self.Grade >= 41 && PlayerManager.Instance.Self.Grade <= 50) {
      this._btnGroup.selectIndex = 1;
    }
    else {
      this._btnGroup.selectIndex = 0;
    }
    PositionUtils.setPos(this._between30_40, "eliteGame.paarungView.select1");
    PositionUtils.setPos(this._between41_50, "eliteGame.paarungView.select2");
    EliteGameController.Instance.addEventListener(EliteGameEvent.TOP_SIXTEEN_READY, $m(this, "__dataReady"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responsehandler"));
    this.setType(this._btnGroup.selectIndex);
  }

  createText(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: EliteGamePaarungText = null;
    _loc4_ = null;
    $dset(this._texts, param1, []);
    var _loc3_: number = 1;
    while (_loc3_ <= param2) {
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("eliteGame.paarungView." + param1 + "." + _loc3_);
      _loc4_.addEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
      _loc4_.mouseEnabled = true;
      this.addToContent(_loc4_);
      this._texts[param1].push(_loc4_);
      _loc3_++;
    }
  }

  __onTextClicked(param1: TextEvent): void {
    var _loc2_: EliteGamePaarungText = $as(param1.currentTarget, EliteGamePaarungText);
    SoundManager.instance.play("008");
    PlayerInfoViewControl.viewByID(_loc2_.playerId);
    PlayerInfoViewControl.isOpenFromBag = false;
  }

  __responsehandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
    }
  }

  __changeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.setType(this._btnGroup.selectIndex);
  }

  setType(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case 0:
        if (!this._isPress1) {
          SocketManager.Instance.out.sendGetPaarungDetail(1);
        }
        this._isPress1 = true;
        this.setData(EliteGameController.Instance.Model.topSixteen30_40, EliteGameController.Instance.Model.paarungRound30_40);
        break;
      case 1:
        if (!this._isPress2) {
          SocketManager.Instance.out.sendGetPaarungDetail(2);
        }
        this._isPress2 = true;
        this.setData(EliteGameController.Instance.Model.topSixteen41_50, EliteGameController.Instance.Model.paarungRound41_50);
    }
  }

  __dataReady(param1: EliteGameEvent): void {
    this.setType(this._btnGroup.selectIndex);
  }

  setData(param1: EliteGameTopSixteenInfo[], param2: DictionaryData): void {
    var _loc3_: any = null;
    this._topSixteen = param1;
    this._paarungRound = param2;
    if (this._protrait) {
      this._protrait.visible = false;
    }
    this.emptyText();
    if (this._paarungRound) {
      for (_loc3_ of $keys(this._paarungRound)) {
        this.addText(_loc3_, this._paarungRound.get(_loc3_));
      }
    }
  }

  emptyText(): void {
    var _loc1_: any = null;
    var _loc2_: number = 0;
    for (_loc1_ of $keys(this._texts)) {
      _loc2_ = 0;
      while (_loc2_ < this._texts[_loc1_].length) {
        this._texts[_loc1_][_loc2_].text = "";
        _loc2_++;
      }
    }
  }

  clearTexts(): void {
    var _loc1_: any = null;
    var _loc2_: number = 0;
    for (_loc1_ of $keys(this._texts)) {
      _loc2_ = 0;
      while (_loc2_ < this._texts[_loc1_].length) {
        ObjectUtils.disposeObject(this._texts[_loc1_][_loc2_]);
        $dset(this._texts[_loc1_], _loc2_, null);
        _loc2_++;
      }
      $dset(this._texts, _loc1_, null);
    }
    this._texts = null;
  }

  addText(param1: string, param2: number[]): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (param1 == "5") {
      if (this._protrait == null) {
        this._protrait = ComponentFactory.Instance.creatCustomObject("eliteGame.GiftBannerPortrait", ["right"]);
        this.addToContent(this._protrait);
      }
      this._protrait.visible = true;
      this._playerInfo = PlayerManager.Instance.findPlayer(param2[0]);
      if (this._playerInfo.Style == null) {
        SocketManager.Instance.out.sendItemEquip(param2[0], false);
        this._playerInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__infoHandler"));
      }
      else {
        this._protrait.info = this._playerInfo;
      }
      this._texts["5"][0].htmlText = "<a href=\"event:\">" + this.getNameWithId(param2[0]) + "</a>";
      this._texts["5"][0].playerId = param2[0];
    }
    else {
      _loc3_ = 0;
      while (_loc3_ < param2.length) {
        _loc4_ = 0;
        while (_loc4_ < this._texts[param1].length) {
          if (this._texts[param1][_loc4_].canAccept(this.getRankWithId(param2[_loc3_]))) {
            this._texts[param1][_loc4_].htmlText = "<a href=\"event:\">" + this.getNameWithId(param2[_loc3_]) + "</a>";
            this._texts[param1][_loc4_].playerId = param2[_loc3_];
            break;
          }
          _loc4_++;
        }
        _loc3_++;
      }
    }
  }

  __infoHandler(param1: PlayerPropertyEvent): void {
    this._playerInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__infoHandler"));
    this._protrait.info = this._playerInfo;
  }

  getRankWithId(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._topSixteen.length) {
      if (param1 == this._topSixteen[_loc2_].id) {
        return this._topSixteen[_loc2_].rank;
      }
      _loc2_++;
    }
    return 0;
  }

  getNameWithId(param1: number): string {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._topSixteen.length) {
      if (param1 == this._topSixteen[_loc2_].id) {
        return this._topSixteen[_loc2_].name;
      }
      _loc2_++;
    }
    return "";
  }

  dispose(): void {
    EliteGameController.Instance.removeEventListener(EliteGameEvent.TOP_SIXTEEN_READY, $m(this, "__dataReady"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responsehandler"));
    if (this._tilteBmp) {
      ObjectUtils.disposeObject(this._tilteBmp);
    }
    this._tilteBmp = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._championBg) {
      ObjectUtils.disposeObject(this._championBg);
    }
    this._championBg = null;
    if (this._tip1) {
      ObjectUtils.disposeObject(this._tip1);
    }
    this._tip1 = null;
    if (this._tip2) {
      ObjectUtils.disposeObject(this._tip2);
    }
    this._tip2 = null;
    if (this._tip3) {
      ObjectUtils.disposeObject(this._tip3);
    }
    this._tip3 = null;
    if (this._tip4) {
      ObjectUtils.disposeObject(this._tip4);
    }
    this._tip4 = null;
    if (this._between30_40) {
      ObjectUtils.disposeObject(this._between30_40);
    }
    this._between30_40 = null;
    if (this._between41_50) {
      ObjectUtils.disposeObject(this._between41_50);
    }
    this._between41_50 = null;
    this.clearTexts();
    this._texts = null;
    this._topSixteen = null;
    this._paarungRound = null;
    super.dispose();
  }

}
$class(EliteGamePaarungFrame, "eliteGame.view.EliteGamePaarungFrame", {
  fields(this: EliteGamePaarungFrame) {
    this._tilteBmp ??= null;
    this._bg ??= null;
    this._championBg ??= null;
    this._tip1 ??= null;
    this._tip2 ??= null;
    this._tip3 ??= null;
    this._tip4 ??= null;
    this._between30_40 ??= null;
    this._between41_50 ??= null;
    this._btnGroup ??= null;
    this._isPress1 = false;
    this._isPress2 = false;
    this._texts ??= null;
    this._topSixteen ??= null;
    this._paarungRound ??= null;
    this._protrait ??= null;
    this._playerInfo ??= null;
  },
});
