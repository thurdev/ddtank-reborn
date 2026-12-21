// Gerado de `ddt/view/academyCommon/recommend/RecommendPlayerCellView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../../com/pickgliss/ui/core/ITipedDisplay";
import { LevelIcon } from "../../common/LevelIcon";
import { Badge } from "../../../../consortion/view/selfConsortia/Badge";
import { RoomCharacter } from "../../character/RoomCharacter";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { EffectManager } from "../../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../../com/pickgliss/effect/EffectTypes";
import { PositionUtils } from "../../../utils/PositionUtils";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ShowTipManager } from "../../../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { IMController } from "../../../../im/IMController";
import { PlayerInfoViewControl } from "../../../../bagAndInfo/info/PlayerInfoViewControl";
import { PlayerManager } from "../../../manager/PlayerManager";
import { CharactoryFactory } from "../../character/CharactoryFactory";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { AcademyManager } from "../../../manager/AcademyManager";
import { AcademyFrameManager } from "../../../manager/AcademyFrameManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GradientText } from "../../../../com/pickgliss/ui/text/GradientText";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { VipLevelIcon } from "../../common/VipLevelIcon";
import type { MarriedIcon } from "../../common/MarriedIcon";
import type { VBox } from "../../../../com/pickgliss/ui/controls/container/VBox";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { AcademyPlayerInfo } from "../../../data/player/AcademyPlayerInfo";
import type { IEffect } from "../../../../com/pickgliss/effect/IEffect";
import type { PlayerInfo } from "../../../data/player/PlayerInfo";

export class RecommendPlayerCellView extends Sprite {
  declare _cellBg: Bitmap;
  declare _nameTxt: GradientText;
  declare _guildTxt: FilterFrameText;
  declare _masterHonor: ScaleFrameImage;
  declare _masterHonorText: GradientText;
  declare _levelIcon: LevelIcon;
  declare _vipIcon: VipLevelIcon;
  declare _marriedIcon: MarriedIcon;
  declare _badge: Badge;
  declare _player: RoomCharacter;
  declare _characteContainer: Sprite;
  declare _iconContainer: VBox;
  declare _recommendBtn: BaseButton;
  declare _info: AcademyPlayerInfo;
  declare _overLight: Bitmap;
  declare _tweenBigLight: IEffect;
  declare _btnLight: IEffect;
  declare _isSelect: boolean;
  declare _tipStyle: string;
  declare _tipDirctions: string;
  declare _tipData: any;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _chat: BaseButton;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._cellBg = ComponentFactory.Instance.creatBitmap("academyCommon.RecommendPlayerCellView.RecommendPlayerCellBg");
    this.addChild(this._cellBg);
    this._characteContainer = new Sprite();
    this.addChild(this._characteContainer);
    this._masterHonor = ComponentFactory.Instance.creatComponentByStylename("academyCommon.RecommendPlayerCellView.masterHonor");
    this._masterHonor.visible = false;
    this.addChild(this._masterHonor);
    this._guildTxt = ComponentFactory.Instance.creatComponentByStylename("academyCommon.RecommendPlayerCellView.guildTxt");
    this.addChild(this._guildTxt);
    this._iconContainer = ComponentFactory.Instance.creatComponentByStylename("asset.RecommendPlayerCellView.iconContainer");
    this.addChild(this._iconContainer);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("academy.RecommendPlayerCellView.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_BIG);
    this.addChild(this._levelIcon);
    this._overLight = ComponentFactory.Instance.creatBitmap("academyCommon.RecommendPlayerCellView.recommendOverLight");
    this.addChild(this._overLight);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("academyCommon.RecommendPlayerCellView.nameTxt");
    this.addChild(this._nameTxt);
    this._tweenBigLight = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._cellBg, "asset.academy.tweenBigLight", PositionUtils.creatPoint("ddt.view.academyCommon.recommend.lightPint"));
    this._tweenBigLight.stop();
    this._chat = ComponentFactory.Instance.creatComponentByStylename("academyCommon.RecommendPlayerCellView.masterChat");
    this.addChild(this._chat);
    this._tipStyle = "ddt.view.tips.OneLineTip";
    this._tipDirctions = "0,4,5";
    this._tipGapV = 5;
    this._tipGapH = 5;
    this._tipData = LanguageMgr.GetTranslation("ddt.view.academyCommon.recommend.RecommendPlayerCellView.tips");
    ShowTipManager.Instance.addTip(this);
    this.initRecommendBtn();
  }

  initRecommendBtn(): void {
    this._recommendBtn = ComponentFactory.Instance.creatComponentByStylename("academyCommon.RecommendPlayerCellView.master");
    this.addChild(this._recommendBtn);
    this._btnLight = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._recommendBtn, "asset.academy.BtnLight", PositionUtils.creatPoint("ddt.view.academyCommon.recommend.BtnlightPint"));
    this._btnLight.stop();
  }

  initEvent(): void {
    this._recommendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__recommendBtn"));
    this._chat.addEventListener(MouseEvent.CLICK, $m(this, "__chatHandler"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onOut"));
    this._characteContainer.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  __chatHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    IMController.Instance.alertPrivateFrame(this._info.info.ID);
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PlayerInfoViewControl.viewByID(this.info.info.ID, PlayerManager.Instance.Self.ZoneID);
  }

  __onOut(param1: MouseEvent): void {
    if (!this._isSelect) {
      this._overLight.visible = false;
    }
  }

  __onOver(param1: MouseEvent): void {
    if (!this._isSelect) {
      this._overLight.visible = true;
    }
  }

  set isSelect(param1: boolean) {
    this._isSelect = param1;
    if (this._isSelect) {
      this._tweenBigLight.play();
      this._btnLight.play();
    }
    else {
      this._overLight.visible = false;
      this._tweenBigLight.stop();
      this._btnLight.stop();
    }
  }

  get isSelect(): boolean {
    return this._isSelect;
  }

  createCharacter(): void {
    this._player = $as(CharactoryFactory.createCharacter(this._info.info, "room"), RoomCharacter);
    this._player.showGun = true;
    this._player.show(true, -1);
    PositionUtils.setPos(this._player, "academy.RecommendPlayerCellView.playerPos");
    this._characteContainer.addChild($as(this._player, DisplayObject));
  }

  __recommendBtn(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!AcademyManager.Instance.compareState(this._info.info, PlayerManager.Instance.Self)) {
      return;
    }
    if (AcademyManager.Instance.isFreezes(true)) {
      AcademyFrameManager.Instance.showAcademyRequestMasterFrame(this._info.info);
    }
  }

  __characterComplete(param1: Event): void {
    this._player.removeEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
    PositionUtils.setPos(this._player, "academy.RecommendPlayerCellView.playerPos");
    this._characteContainer.addChild($as(this._player, DisplayObject));
  }

  update(): void {
    var _loc1_: PlayerInfo = this._info.info;
    this._nameTxt.text = _loc1_.NickName;
    this._guildTxt.text = _loc1_.ConsortiaName;
    var _loc2_: number = AcademyManager.Instance.getMasterHonorLevel(_loc1_.graduatesCount);
    if (_loc2_ != 0) {
      this._masterHonor.visible = true;
      this._masterHonor.setFrame(_loc2_);
    }
    else {
      this._masterHonor.visible = false;
    }
    this.createCharacter();
    this.updateIcon();
  }

  updateIcon(): void {
    var _loc1_: PlayerInfo = this._info.info;
    this._levelIcon.setInfo(_loc1_.Grade, _loc1_.Repute, _loc1_.WinCount, _loc1_.TotalCount, _loc1_.FightPower, _loc1_.Offer, true, false);
    if (_loc1_.IsVIP) {
      if (this._vipIcon == null) {
        this._vipIcon = ComponentFactory.Instance.creatCustomObject("academy.RecommendPlayerCellView.VipIcon");
        this._vipIcon.setInfo(_loc1_);
        this._iconContainer.addChild(this._vipIcon);
      }
    }
    else if (this._vipIcon) {
      this._vipIcon.dispose();
      this._vipIcon = null;
    }
    if (_loc1_.SpouseID > 0) {
      if (this._marriedIcon == null) {
        this._marriedIcon = ComponentFactory.Instance.creatCustomObject("academy.RecommendPlayerCellView.MarriedIcon");
        this._iconContainer.addChild(this._marriedIcon);
      }
      this._marriedIcon.tipData = { "nickName": _loc1_.SpouseName, "gender": _loc1_.Sex };
    }
    else {
      if (this._marriedIcon != null) {
        this._marriedIcon.dispose();
      }
      this._marriedIcon = null;
    }
    if (_loc1_.badgeID > 0) {
      if (this._badge == null) {
        this._badge = new Badge();
        this._badge.showTip = true;
        this._badge.badgeID = _loc1_.badgeID;
        this._badge.tipData = _loc1_.ConsortiaName;
        this._iconContainer.addChild(this._badge);
      }
    }
    else {
      ObjectUtils.disposeObject(this._badge);
      this._badge = null;
    }
  }

  set info(param1: AcademyPlayerInfo) {
    this._info = param1;
    this.update();
  }

  get info(): AcademyPlayerInfo {
    return this._info;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onOut"));
    EffectManager.Instance.removeEffect(this._btnLight);
    EffectManager.Instance.removeEffect(this._tweenBigLight);
    if (this._cellBg) {
      ObjectUtils.disposeObject(this._cellBg);
      this._cellBg = null;
    }
    if (this._recommendBtn) {
      this._recommendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__recommendBtn"));
      ObjectUtils.disposeObject(this._recommendBtn);
      this._recommendBtn = null;
    }
    if (this._masterHonor) {
      ObjectUtils.disposeObject(this._masterHonor);
      this._masterHonor = null;
    }
    if (this._chat) {
      this._chat.removeEventListener(MouseEvent.CLICK, $m(this, "__chatHandler"));
      ObjectUtils.disposeObject(this._chat);
      this._chat = null;
    }
    if (this._nameTxt) {
      this._nameTxt.dispose();
      this._nameTxt = null;
    }
    if (this._guildTxt) {
      this._guildTxt.dispose();
      this._guildTxt = null;
    }
    if (this._levelIcon) {
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    if (this._player) {
      this._player.dispose();
      this._player = null;
    }
    if (this._characteContainer && this._characteContainer.parent) {
      this._characteContainer.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
      this._characteContainer.parent.removeChild(this._characteContainer);
      this._characteContainer = null;
    }
    if (this._overLight) {
      ObjectUtils.disposeObject(this._overLight);
      this._overLight = null;
    }
    if (this._levelIcon) {
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    if (this._vipIcon) {
      this._vipIcon.dispose();
      this._vipIcon = null;
    }
    if (this._marriedIcon) {
      ObjectUtils.disposeObject(this._marriedIcon);
    }
    this._marriedIcon = null;
    ObjectUtils.disposeObject(this._badge);
    this._badge = null;
    ObjectUtils.disposeObject(this._iconContainer);
    this._iconContainer = null;
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RecommendPlayerCellView, "ddt.view.academyCommon.recommend.RecommendPlayerCellView", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: RecommendPlayerCellView) {
    this._cellBg ??= null;
    this._nameTxt ??= null;
    this._guildTxt ??= null;
    this._masterHonor ??= null;
    this._masterHonorText ??= null;
    this._levelIcon ??= null;
    this._vipIcon ??= null;
    this._marriedIcon ??= null;
    this._badge ??= null;
    this._player ??= null;
    this._characteContainer ??= null;
    this._iconContainer ??= null;
    this._recommendBtn ??= null;
    this._info ??= null;
    this._overLight ??= null;
    this._tweenBigLight ??= null;
    this._btnLight ??= null;
    this._isSelect ??= false;
    this._tipStyle ??= null;
    this._tipDirctions ??= null;
    this._tipData ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._chat ??= null;
  },
  describe: "a:isSelect:Boolean:readwrite;a:info:ddt.data.player::AcademyPlayerInfo:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
