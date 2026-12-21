// Gerado de `consortion/view/selfConsortia/MemberItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../../com/pickgliss/ui/controls/cell/IListCell";
import { LevelIcon } from "../../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerTipManager } from "../../../ddt/manager/PlayerTipManager";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { PlayerState } from "../../../ddt/data/player/PlayerState";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../../vip/VipController";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { ConsortiaPlayerInfo } from "../../../ddt/data/player/ConsortiaPlayerInfo";
import type { List } from "../../../com/pickgliss/ui/controls/list/List";
import type { BasePlayer } from "../../../ddt/data/player/BasePlayer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class MemberItem extends Sprite {
  declare _itemBG: ScaleFrameImage;
  declare _light: Bitmap;
  declare _name: FilterFrameText;
  declare _nameForVip: GradientText;
  declare _job: FilterFrameText;
  declare _offer: FilterFrameText;
  declare _fightPower: FilterFrameText;
  declare _offLine: FilterFrameText;
  declare _levelIcon: LevelIcon;
  declare _playerInfo: ConsortiaPlayerInfo;
  declare _isSelected: boolean;

  static readonly MAX_OFFLINE_HOURS: number = 720;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.buttonMode = true;
    this._itemBG = ComponentFactory.Instance.creatComponentByStylename("memberItem.BG");
    this._name = ComponentFactory.Instance.creatComponentByStylename("memberItem.name");
    this._job = ComponentFactory.Instance.creatComponentByStylename("memberItem.job");
    this._offer = ComponentFactory.Instance.creatComponentByStylename("memberItem.offer");
    this._fightPower = ComponentFactory.Instance.creatComponentByStylename("memberItem.fightPower");
    this._offLine = ComponentFactory.Instance.creatComponentByStylename("memberItem.offline");
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("memberItem.level");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this._light = ComponentFactory.Instance.creatBitmap("asset.memberItem.light");
    this.addChild(this._itemBG);
    this.addChild(this._job);
    this.addChild(this._levelIcon);
    this.addChild(this._offer);
    this.addChild(this._fightPower);
    this.addChild(this._offLine);
    this.addChild(this._light);
    this._light.visible = false;
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onItmeClickHandler"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onItmeClickHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfPropertyHanlder"));
  }

  __onItmeClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PlayerTipManager.show(this._playerInfo, StageReferance.stage.mouseY);
  }

  __mouseOverHandler(param1: MouseEvent): void {
    this._light.visible = true;
  }

  __mouseOutHandler(param1: MouseEvent): void {
    this._light.visible = this._isSelected;
  }

  isSelelct(param1: boolean): void {
    this._light.visible = this._isSelected = param1;
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    if (this._playerInfo == null || this._playerInfo.ID != PlayerManager.Instance.Self.ID) {
      if (param3 % 2 != 0) {
        this._itemBG.setFrame(2);
      }
      else {
        this._itemBG.setFrame(1);
      }
    }
    if (this._playerInfo) {
      this.isSelelct(param2);
    }
  }

  getCellValue(): any {
    return this._playerInfo;
  }

  setCellValue(param1: any): void {
    this._playerInfo = param1;
    if (this._playerInfo == null) {
      this.isSelelct(false);
      this.mouseEnabled = false;
      this.mouseChildren = false;
      this.setVisible(false);
    }
    else {
      this.mouseEnabled = true;
      this.mouseChildren = true;
      this.setVisible(true);
      this.setName();
      if (this._playerInfo.ID == PlayerManager.Instance.Self.ID) {
        this._itemBG.setFrame(3);
        PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfPropertyHanlder"));
        this._offer.text = String(PlayerManager.Instance.Self.UseOffer);
      }
      else {
        PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfPropertyHanlder"));
        this._offer.text = String(this._playerInfo.UseOffer);
      }
      this._job.text = this._playerInfo.DutyName;
      this._levelIcon.setInfo(this._playerInfo.Grade, this._playerInfo.Repute, this._playerInfo.WinCount, this._playerInfo.TotalCount, this._playerInfo.FightPower, this._playerInfo.Offer);
      this._fightPower.text = String(this._playerInfo.FightPower);
      if (this._playerInfo.playerState.StateID != PlayerState.OFFLINE) {
        this._offLine.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.MyConsortiaMemberInfoItem.offlineTxt");
      }
      else if (this._playerInfo.playerState.StateID == PlayerState.OFFLINE) {
        if (this._playerInfo.OffLineHour == -1) {
          this._offLine.text = this._playerInfo.minute + LanguageMgr.GetTranslation("tank.hotSpring.room.time.minute");
        }
        else if (this._playerInfo.OffLineHour >= 1 && this._playerInfo.OffLineHour < 24) {
          this._offLine.text = this._playerInfo.OffLineHour + LanguageMgr.GetTranslation("hours");
        }
        else if (this._playerInfo.OffLineHour >= 24 && this._playerInfo.OffLineHour < 720) {
          this._offLine.text = this._playerInfo.day + LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.day");
        }
        else if (this._playerInfo.OffLineHour >= 720 && this._playerInfo.OffLineHour < 999) {
          this._offLine.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.MyConsortiaMemberInfoItem.month");
        }
        else {
          this._offLine.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.MyConsortiaMemberInfoItem.long");
        }
      }
    }
  }

  __selfPropertyHanlder(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("RichesOffer") || param1.changedProperties.get("UseOffer")) {
      this._offer.text = String(PlayerManager.Instance.Self.UseOffer);
    }
    if (param1.changedProperties.get("isVip")) {
      this.setName();
    }
  }

  setVisible(param1: boolean): void {
    if (this._nameForVip) {
      this._nameForVip.visible = param1;
    }
    this._name.visible = param1;
    this._job.visible = param1;
    this._levelIcon.visible = param1;
    this._offer.visible = param1;
    this._fightPower.visible = param1;
    this._offLine.visible = param1;
  }

  setName(): void {
    var _loc1_: BasePlayer = null;
    _loc1_ = null;
    var _loc2_: TextFormat = null;
    if (this._playerInfo.ID == PlayerManager.Instance.Self.ID) {
      _loc1_ = PlayerManager.Instance.Self;
    }
    else {
      _loc1_ = this._playerInfo;
    }
    if (_loc1_.IsVIP) {
      ObjectUtils.disposeObject(this._nameForVip);
      this._nameForVip = VipController.instance.getVipNameTxt(149, _loc1_.typeVIP);
      _loc2_ = new TextFormat();
      _loc2_.align = "center";
      _loc2_.bold = true;
      this._nameForVip.textField.defaultTextFormat = _loc2_;
      this._nameForVip.textSize = 18;
      this._nameForVip.x = this._name.x;
      this._nameForVip.y = this._name.y;
      this._nameForVip.text = _loc1_.NickName;
      this.addChild(this._nameForVip);
      DisplayUtils.removeDisplay(this._name);
    }
    else {
      this._name.text = _loc1_.NickName;
      this.addChild(this._name);
      DisplayUtils.removeDisplay(this._nameForVip);
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._itemBG = null;
    this._light = null;
    this._name = null;
    this._nameForVip = null;
    this._job = null;
    this._offer = null;
    this._fightPower = null;
    this._offLine = null;
    this._levelIcon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MemberItem, "consortion.view.selfConsortia.MemberItem", {
  implements: [Disposeable, IListCell],
  fields(this: MemberItem) {
    this._itemBG ??= null;
    this._light ??= null;
    this._name ??= null;
    this._nameForVip ??= null;
    this._job ??= null;
    this._offer ??= null;
    this._fightPower ??= null;
    this._offLine ??= null;
    this._levelIcon ??= null;
    this._playerInfo ??= null;
    this._isSelected ??= false;
  },
});
