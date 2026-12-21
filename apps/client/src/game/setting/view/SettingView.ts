// Gerado de `setting/view/SettingView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SettingController } from "../controll/SettingController";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { OpitionEnum } from "../../ddt/data/OpitionEnum";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Silder } from "../../com/pickgliss/ui/controls/Silder";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";
import type { Event } from "@ddt/flash/events/Event";

export class SettingView extends BaseAlerFrame {
  declare _bmpBg: Bitmap;
  declare _imgTitle1: Image;
  declare _imgTitle2: Image;
  declare _imgTitle3: Image;
  declare _bmpYpsz: Bitmap;
  declare _bmpXssz: Bitmap;
  declare _bmpGnsz: Bitmap;
  declare _cbBjyy: SelectedCheckButton;
  declare _cbYxyx: SelectedCheckButton;
  declare _cbWqtx: SelectedCheckButton;
  declare _cbLbgn: SelectedCheckButton;
  declare _cbJsyq: SelectedCheckButton;
  declare _cbSxts: SelectedCheckButton;
  declare _communityFunction: SelectedCheckButton;
  declare _academy: SelectedCheckButton;
  declare _refusedBeFriendBtn: SelectedCheckButton;
  declare _refusedPrivateChatBtn: SelectedCheckButton;
  declare _sliderBg1: Bitmap;
  declare _sliderBg2: Bitmap;
  declare _sliderBjyy: Silder;
  declare _sliderYxyx: Silder;
  declare _oldAllowMusic: boolean;
  declare _oldAllowSound: boolean;
  declare _oldShowParticle: boolean;
  declare _oldShowBugle: boolean;
  declare _oldShowInvate: boolean;
  declare _oldShowOL: boolean;
  declare _oldisRecommend: boolean;
  declare _oldMusicVolumn: number;
  declare _oldSoundVolumn: number;
  declare _oldIsCommunity: boolean;
  declare _recommendHint: MovieClip;

  constructor() {
    super();
    this.initView();
  }

  dispose(): void {
    this._cbBjyy.removeEventListener(MouseEvent.CLICK, $m(this, "__audioSelect"));
    this._cbYxyx.removeEventListener(MouseEvent.CLICK, $m(this, "__audioSelect"));
    this._cbWqtx.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._cbLbgn.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._cbJsyq.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._cbSxts.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._academy.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._refusedBeFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__refusedBeFriendHandler"));
    this._refusedPrivateChatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__refusedPrivateChat"));
    this._sliderBjyy.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__musicSliderChanged"));
    this._sliderYxyx.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__soundSliderChanged"));
    var _loc1_: DisplayObject = $as(StageReferance.stage.focus, DisplayObject);
    if (_loc1_ && this.contains(_loc1_)) {
      StageReferance.stage.focus = null;
    }
    if (this._recommendHint && this._recommendHint.parent) {
      this._recommendHint.removeEventListener(MouseEvent.CLICK, $m(this, "__recommendHintClick"));
      this._recommendHint.parent.removeChild(this._recommendHint);
      this._recommendHint = null;
    }
    ObjectUtils.disposeAllChildren(this);
    this._bmpBg = null;
    this._imgTitle1 = null;
    this._imgTitle2 = null;
    this._imgTitle3 = null;
    this._bmpYpsz = null;
    this._bmpXssz = null;
    this._bmpGnsz = null;
    this._cbBjyy = null;
    this._cbYxyx = null;
    this._cbWqtx = null;
    this._cbLbgn = null;
    this._cbJsyq = null;
    this._cbSxts = null;
    this._sliderBg1 = null;
    this._sliderBg2 = null;
    this._sliderBjyy = null;
    this._sliderYxyx = null;
    this._refusedBeFriendBtn = null;
    this._refusedPrivateChatBtn = null;
    super.dispose();
    SettingController.Instance.dispose();
  }

  __refusedPrivateChat(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PlayerManager.Instance.Self.OptionOnOff = OpitionEnum.setOpitionState(!this._refusedPrivateChatBtn.selected, OpitionEnum.RefusedPrivateChat);
    SocketManager.Instance.out.sendOpition(PlayerManager.Instance.Self.OptionOnOff);
  }

  initView(): void {
    var _loc3_: Point = null;
    _loc3_ = null;
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.game.ToolStripView.set"));
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this._bmpBg = ComponentFactory.Instance.creatBitmap("asset.setting.bg");
    this.addToContent(this._bmpBg);
    this._imgTitle1 = ComponentFactory.Instance.creat("setting.title1");
    this.addToContent(this._imgTitle1);
    this._imgTitle2 = ComponentFactory.Instance.creat("setting.title2");
    this.addToContent(this._imgTitle2);
    this._imgTitle3 = ComponentFactory.Instance.creat("setting.title3");
    this.addToContent(this._imgTitle3);
    this._bmpYpsz = ComponentFactory.Instance.creatBitmap("asset.setting.ypsz");
    this.addToContent(this._bmpYpsz);
    this._bmpXssz = ComponentFactory.Instance.creatBitmap("asset.setting.xssz");
    this.addToContent(this._bmpXssz);
    this._bmpGnsz = ComponentFactory.Instance.creatBitmap("asset.setting.gnsz");
    this.addToContent(this._bmpGnsz);
    this._cbBjyy = ComponentFactory.Instance.creat("setting.cbBjyy");
    this._cbBjyy.addEventListener(MouseEvent.CLICK, $m(this, "__audioSelect"));
    this.addToContent(this._cbBjyy);
    this._cbYxyx = ComponentFactory.Instance.creat("setting.cbYxyx");
    this._cbYxyx.addEventListener(MouseEvent.CLICK, $m(this, "__audioSelect"));
    this.addToContent(this._cbYxyx);
    this._cbWqtx = ComponentFactory.Instance.creat("setting.cbWqtx");
    this._cbWqtx.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this.addToContent(this._cbWqtx);
    this._cbLbgn = ComponentFactory.Instance.creat("setting.cbLbgn");
    this._cbLbgn.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this.addToContent(this._cbLbgn);
    this._cbJsyq = ComponentFactory.Instance.creat("setting.cbJsyq");
    this._cbJsyq.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this.addToContent(this._cbJsyq);
    this._cbSxts = ComponentFactory.Instance.creat("setting.cbSxts");
    this._cbSxts.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this.addToContent(this._cbSxts);
    this._communityFunction = ComponentFactory.Instance.creat("setting.CommunityFunction");
    this._communityFunction.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this.addToContent(this._communityFunction);
    if (!PathManager.isVisibleExistBtn() || !PathManager.CommunityExist()) {
      this._communityFunction.visible = false;
    }
    this._academy = ComponentFactory.Instance.creatComponentByStylename("setting.academy");
    this._academy.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._refusedBeFriendBtn = ComponentFactory.Instance.creatComponentByStylename("setting.allowAddFriend");
    this._refusedBeFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__refusedBeFriendHandler"));
    this.addToContent(this._refusedBeFriendBtn);
    this._refusedPrivateChatBtn = ComponentFactory.Instance.creatComponentByStylename("setting.refusedPrivateChat");
    this._refusedPrivateChatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__refusedPrivateChat"));
    this.addToContent(this._refusedPrivateChatBtn);
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("setting.sliderBg1");
    _loc3_ = ComponentFactory.Instance.creatCustomObject("setting.sliderBg2");
    this._sliderBg1 = ComponentFactory.Instance.creatBitmap("asset.setting.sliderBg");
    this._sliderBg1.x = _loc2_.x;
    this._sliderBg1.y = _loc2_.y;
    this.addToContent(this._sliderBg1);
    this._sliderBg2 = ComponentFactory.Instance.creatBitmap("asset.setting.sliderBg");
    this._sliderBg2.x = _loc3_.x;
    this._sliderBg2.y = _loc3_.y;
    this.addToContent(this._sliderBg2);
    this._sliderBjyy = ComponentFactory.Instance.creat("setting.HSilderBJYY");
    this._sliderBjyy.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__musicSliderChanged"));
    this.addToContent(this._sliderBjyy);
    this._sliderYxyx = ComponentFactory.Instance.creat("setting.HSilderYXYX");
    this._sliderYxyx.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__soundSliderChanged"));
    this.addToContent(this._sliderYxyx);
    this.initData();
  }

  initData(): void {
    this._oldAllowMusic = this.allowMusic = SharedManager.Instance.allowMusic;
    this._oldAllowSound = this.allowSound = SharedManager.Instance.allowSound;
    this._oldShowParticle = this.particle = SharedManager.Instance.showParticle;
    this._oldShowBugle = this.showbugle = SharedManager.Instance.showTopMessageBar;
    this._oldShowInvate = this.invate = SharedManager.Instance.showInvateWindow;
    this._oldShowOL = this.showOL = SharedManager.Instance.showOL;
    this._oldMusicVolumn = this.musicVolumn = SharedManager.Instance.musicVolumn;
    this._oldSoundVolumn = this.soundVolumn = SharedManager.Instance.soundVolumn;
    this._oldisRecommend = this.isRecommend = SharedManager.Instance.isRecommend;
    this._refusedBeFriendBtn.selected = !PlayerManager.Instance.Self.getOptionState(OpitionEnum.RefusedBeFriend);
    this._refusedPrivateChatBtn.selected = !PlayerManager.Instance.Self.getOptionState(OpitionEnum.RefusedPrivateChat);
    this.sliderEnable(this._sliderBjyy, this._sliderBg1, this.allowMusic);
    this.sliderEnable(this._sliderYxyx, this._sliderBg2, this.allowSound);
    this._oldIsCommunity = this.isCommunity = SharedManager.Instance.isCommunity;
  }

  setShowSettingMovie(): void {
    if (SharedManager.Instance.isSetingMovieClip) {
      this._recommendHint = ComponentFactory.Instance.creat("asset.setting.RecommendHint");
      PositionUtils.setPos(this._recommendHint, "setting.recommendHintPos");
      LayerManager.Instance.addToLayer(this._recommendHint, LayerManager.GAME_TOP_LAYER, false);
      this._recommendHint.addEventListener(MouseEvent.CLICK, $m(this, "__recommendHintClick"));
    }
  }

  get allowMusic(): boolean {
    return this._cbBjyy.selected;
  }

  set allowMusic(param1: boolean) {
    this._cbBjyy.selected = param1;
  }

  get allowSound(): boolean {
    return this._cbYxyx.selected;
  }

  set allowSound(param1: boolean) {
    this._cbYxyx.selected = param1;
  }

  get particle(): boolean {
    return this._cbWqtx.selected;
  }

  set particle(param1: boolean) {
    this._cbWqtx.selected = param1;
  }

  get showbugle(): boolean {
    return this._cbLbgn.selected;
  }

  set showbugle(param1: boolean) {
    this._cbLbgn.selected = param1;
  }

  get invate(): boolean {
    return this._cbJsyq.selected;
  }

  set invate(param1: boolean) {
    this._cbJsyq.selected = param1;
  }

  get showOL(): boolean {
    return this._cbSxts.selected;
  }

  set showOL(param1: boolean) {
    this._cbSxts.selected = param1;
  }

  get musicVolumn(): number {
    return int(this._sliderBjyy.value);
  }

  set musicVolumn(param1: number) {
    param1 |= 0;
    this._sliderBjyy.value = param1;
  }

  get soundVolumn(): number {
    return int(this._sliderYxyx.value);
  }

  set soundVolumn(param1: number) {
    param1 |= 0;
    this._sliderYxyx.value = param1;
  }

  get isRecommend(): boolean {
    return this._academy.selected;
  }

  set isRecommend(param1: boolean) {
    this._academy.selected = param1;
  }

  audioChanged(): void {
    SharedManager.Instance.changed();
  }

  get isCommunity(): boolean {
    return this._communityFunction.selected;
  }

  set isCommunity(param1: boolean) {
    this._communityFunction.selected = param1;
  }

  revert(): void {
    SharedManager.Instance.allowMusic = this._oldAllowMusic;
    SharedManager.Instance.allowSound = this._oldAllowSound;
    SharedManager.Instance.showParticle = this._oldShowParticle;
    SharedManager.Instance.showTopMessageBar = this._oldShowBugle;
    SharedManager.Instance.showInvateWindow = this._oldShowInvate;
    SharedManager.Instance.showOL = this._oldShowOL;
    SharedManager.Instance.musicVolumn = int(this._oldMusicVolumn);
    SharedManager.Instance.soundVolumn = int(this._oldSoundVolumn);
    SharedManager.Instance.isCommunity = this._oldIsCommunity;
    SharedManager.Instance.isRecommend = this._oldisRecommend;
    SharedManager.Instance.save();
  }

  doConfirm(): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.allowMusic = this.allowMusic;
    SharedManager.Instance.allowSound = this.allowSound;
    SharedManager.Instance.showParticle = this.particle;
    SharedManager.Instance.showTopMessageBar = this.showbugle;
    SharedManager.Instance.showInvateWindow = this.invate;
    SharedManager.Instance.showOL = this.showOL;
    SharedManager.Instance.musicVolumn = this.musicVolumn;
    SharedManager.Instance.soundVolumn = this.soundVolumn;
    SharedManager.Instance.isCommunity = this.isCommunity;
    SharedManager.Instance.isRecommend = this.isRecommend;
    SharedManager.Instance.save();
  }

  doCancel(): void {
    SoundManager.instance.play("008");
    this.revert();
  }

  sliderEnable(param1: Silder, param2: Bitmap, param3: boolean): void {
    var _loc4_: any[] = null;
    param1.mouseChildren = param3;
    param1.mouseEnabled = param3;
    if (param3) {
      param1.filters = null;
      param2.filters = null;
    }
    else {
      _loc4_ = [ComponentFactory.Instance.model.getSet("grayFilter")];
      param2.filters = _loc4_;
      param1.filters = _loc4_;
    }
  }

  __checkBoxClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __recommendHintClick(param1: MouseEvent): void {
    if (this._recommendHint && this._recommendHint.parent) {
      this._recommendHint.removeEventListener(MouseEvent.CLICK, $m(this, "__recommendHintClick"));
      this._recommendHint.parent.removeChild(this._recommendHint);
    }
  }

  __audioSelect(param1: MouseEvent): void {
    SharedManager.Instance.allowMusic = this.allowMusic;
    SharedManager.Instance.allowSound = this.allowSound;
    this.audioChanged();
    if (param1.currentTarget == this._cbBjyy) {
      SoundManager.instance.play("008");
      this.sliderEnable(this._sliderBjyy, this._sliderBg1, this.allowMusic);
    }
    else if (param1.currentTarget == this._cbYxyx) {
      this.sliderEnable(this._sliderYxyx, this._sliderBg2, this.allowSound);
    }
  }

  __musicSliderChanged(param1: Event): void {
    SharedManager.Instance.musicVolumn = this.musicVolumn;
    this.audioChanged();
  }

  __soundSliderChanged(param1: Event): void {
    SharedManager.Instance.soundVolumn = this.soundVolumn;
    this.audioChanged();
  }

  __refusedBeFriendHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PlayerManager.Instance.Self.OptionOnOff = OpitionEnum.setOpitionState(!this._refusedBeFriendBtn.selected, OpitionEnum.RefusedBeFriend);
    SocketManager.Instance.out.sendOpition(PlayerManager.Instance.Self.OptionOnOff);
  }

}
$class(SettingView, "setting.view.SettingView", {
  fields(this: SettingView) {
    this._bmpBg ??= null;
    this._imgTitle1 ??= null;
    this._imgTitle2 ??= null;
    this._imgTitle3 ??= null;
    this._bmpYpsz ??= null;
    this._bmpXssz ??= null;
    this._bmpGnsz ??= null;
    this._cbBjyy ??= null;
    this._cbYxyx ??= null;
    this._cbWqtx ??= null;
    this._cbLbgn ??= null;
    this._cbJsyq ??= null;
    this._cbSxts ??= null;
    this._communityFunction ??= null;
    this._academy ??= null;
    this._refusedBeFriendBtn ??= null;
    this._refusedPrivateChatBtn ??= null;
    this._sliderBg1 ??= null;
    this._sliderBg2 ??= null;
    this._sliderBjyy ??= null;
    this._sliderYxyx ??= null;
    this._oldAllowMusic ??= false;
    this._oldAllowSound ??= false;
    this._oldShowParticle ??= false;
    this._oldShowBugle ??= false;
    this._oldShowInvate ??= false;
    this._oldShowOL ??= false;
    this._oldisRecommend ??= false;
    this._oldMusicVolumn ??= NaN;
    this._oldSoundVolumn ??= NaN;
    this._oldIsCommunity ??= false;
    this._recommendHint ??= null;
  },
});
