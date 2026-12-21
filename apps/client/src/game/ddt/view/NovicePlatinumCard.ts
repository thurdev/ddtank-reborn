// Gerado de `ddt/view/NovicePlatinumCard.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ActiveEventsInfo } from "../../activeEvents/data/ActiveEventsInfo";
import { LanguageMgr } from "../manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../manager/SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { SoundManager } from "../manager/SoundManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { ActiveEventsManager } from "../../activeEvents/ActiveEventsManager";
import { RequestVairableCreater } from "../utils/RequestVairableCreater";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../manager/PathManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class NovicePlatinumCard extends Frame {
  declare _bg: ScaleBitmapImage;
  declare _activityCardPSWII: Bitmap;
  declare _divisionLine: Bitmap;
  declare _iconGive: Bitmap;
  declare _textInput: TextInput;
  declare _awardTxt: FilterFrameText;
  declare _activeGetBtn: TextButton;
  declare _activeCloseBtn: TextButton;
  declare _activeEventsInfo: ActiveEventsInfo;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("ddt.view.NovicePlatinumCard.titleText");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.activeEventsBg");
    this.addToContent(this._bg);
    this._activityCardPSWII = ComponentFactory.Instance.creatBitmap("asset.core.NovicePlatinumCard.activityCardPSWII");
    this.addToContent(this._activityCardPSWII);
    this._divisionLine = ComponentFactory.Instance.creatBitmap("asset.core.NovicePlatinumCard.divisionLine");
    this.addToContent(this._divisionLine);
    this._iconGive = ComponentFactory.Instance.creatBitmap("asset.core.NovicePlatinumCard.iconGive");
    this.addToContent(this._iconGive);
    this._textInput = ComponentFactory.Instance.creatComponentByStylename("core.NovicePlatinumCard.textInput");
    this.addToContent(this._textInput);
    this._awardTxt = ComponentFactory.Instance.creatComponentByStylename("core.NovicePlatinumCard.awardTxt");
    this.addToContent(this._awardTxt);
    this._activeGetBtn = ComponentFactory.Instance.creatComponentByStylename("core.NovicePlatinumCard.activeGetBtn");
    this._activeGetBtn.text = LanguageMgr.GetTranslation("get");
    this._activeGetBtn.enable = false;
    this.addToContent(this._activeGetBtn);
    this._activeCloseBtn = ComponentFactory.Instance.creatComponentByStylename("core.NovicePlatinumCard.activeCloseBtn");
    this._activeCloseBtn.text = LanguageMgr.GetTranslation("cancel");
    this.addToContent(this._activeCloseBtn);
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__input"));
    this._textInput.addEventListener(Event.CHANGE, $m(this, "__onChange"));
    this._textInput.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__textInputKeyDown"));
    this._activeGetBtn.addEventListener(MouseEvent.CLICK, $m(this, "__activeGetBtnClick"));
    this._activeCloseBtn.addEventListener(MouseEvent.CLICK, $m(this, "__activeCloseBtnClick"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ACTIVE_PULLDOWN, $m(this, "__activeSocket"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "__input"));
    this._textInput.removeEventListener(Event.CHANGE, $m(this, "__onChange"));
    this._textInput.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__textInputKeyDown"));
    this._activeGetBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__activeGetBtnClick"));
    this._activeCloseBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__activeCloseBtnClick"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ACTIVE_PULLDOWN, $m(this, "__activeSocket"));
  }

  __activeSocket(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      this.dispose();
    }
    else {
      this._activeGetBtn.enable = true;
    }
  }

  __input(param1: TextEvent): void {
    if (this._textInput.text.length + param1.text.length > 50) {
      param1.preventDefault();
    }
  }

  __onChange(param1: Event): void {
    if (this._textInput.text != "") {
      this._activeGetBtn.enable = true;
    }
    else {
      this._activeGetBtn.enable = false;
    }
  }

  __textInputKeyDown(param1: KeyboardEvent): void {
    if (this._activeGetBtn.enable && param1.keyCode == 13) {
      this.__activeGetBtnClick();
    }
  }

  __activeGetBtnClick(param1: MouseEvent = null): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (this._textInput.text == "") {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.movement.MovementRightView.pass"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
      _loc2_.info.showCancel = false;
      return;
    }
    this._activeGetBtn.enable = false;
    SocketManager.Instance.out.sendActivePullDown(this._activeEventsInfo.ActiveID, this._textInput.text);
  }

  setup(): void {
    var _loc3_: URLVariables = null;
    var _loc4_: BaseLoader = null;
    var _loc1_: any[] = ActiveEventsManager.Instance.model.list;
    if (_loc1_ == null) {
      this.dispose();
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      if (_loc1_[_loc2_].Type == 10) {
        this._activeEventsInfo = $as(_loc1_[_loc2_], ActiveEventsInfo);
      }
      _loc2_++;
    }
    if (this._activeEventsInfo) {
      _loc3_ = RequestVairableCreater.creatWidthKey(true);
      _loc4_ = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("UserGetActiveState.ashx"), BaseLoader.REQUEST_LOADER, _loc3_);
      _loc4_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
      _loc4_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loadError"));
      LoaderManager.Instance.startLoad(_loc4_);
    }
    else {
      this.dispose();
    }
  }

  __loadComplete(param1: LoaderEvent): void {
    param1.currentTarget.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
    param1.currentTarget.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loadError"));
    if (param1.loader.content == "True") {
      this._awardTxt.text = this._activeEventsInfo.Content;
      this.show();
    }
    else {
      this.dispose();
    }
  }

  __loadError(param1: LoaderEvent): void {
    param1.currentTarget.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
    param1.currentTarget.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loadError"));
    this.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __activeCloseBtnClick(param1: MouseEvent): void {
    this.dispose();
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
    }
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this._activeEventsInfo = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._activityCardPSWII);
    this._activityCardPSWII = null;
    ObjectUtils.disposeObject(this._divisionLine);
    this._divisionLine = null;
    ObjectUtils.disposeObject(this._iconGive);
    this._iconGive = null;
    ObjectUtils.disposeObject(this._textInput);
    this._textInput = null;
    ObjectUtils.disposeObject(this._awardTxt);
    this._awardTxt = null;
    ObjectUtils.disposeObject(this._activeGetBtn);
    this._activeGetBtn = null;
    ObjectUtils.disposeObject(this._activeCloseBtn);
    this._activeCloseBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NovicePlatinumCard, "ddt.view.NovicePlatinumCard", {
  fields(this: NovicePlatinumCard) {
    this._bg ??= null;
    this._activityCardPSWII ??= null;
    this._divisionLine ??= null;
    this._iconGive ??= null;
    this._textInput ??= null;
    this._awardTxt ??= null;
    this._activeGetBtn ??= null;
    this._activeCloseBtn ??= null;
    this._activeEventsInfo ??= null;
  },
});
