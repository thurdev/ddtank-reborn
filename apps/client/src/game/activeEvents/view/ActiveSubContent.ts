// Gerado de `activeEvents/view/ActiveSubContent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { Event } from "@ddt/flash/events/Event";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { RequestVairableCreater } from "../../ddt/utils/RequestVairableCreater";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { CrytoUtils } from "../../ddt/utils/CrytoUtils";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { ActiveEventsInfo } from "../data/ActiveEventsInfo";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { AccountInfo } from "../../ddt/data/AccountInfo";

export class ActiveSubContent extends Sprite {
  declare _panel: ScrollPanel;
  declare _list: VBox;
  declare _discriptionBox: Sprite;
  declare _availabilityTimeBox: Sprite;
  declare _passBox: Sprite;
  declare _contentBox: Sprite;
  declare _awardBox: Sprite;
  declare _redBg: Bitmap;
  declare _discriptionTitle: FilterFrameText;
  declare _discriptionTxt: FilterFrameText;
  declare _availabilityTimeTxt: FilterFrameText;
  declare _contentTxt: FilterFrameText;
  declare _awardTxt: FilterFrameText;
  declare _lineBg: Bitmap;
  declare _contentImg: Bitmap;
  declare _awardImg: Bitmap;
  declare _availabilityTimeImg: Bitmap;
  declare _passImg: Bitmap;
  declare _textInput: TextInput;
  declare _activeGetBtn: TextButton;
  declare _info: ActiveEventsInfo;
  declare _loader: BaseLoader;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._panel = null;
    this._list = null;
    this._discriptionBox = null;
    this._availabilityTimeBox = null;
    this._passBox = null;
    this._contentBox = null;
    this._awardBox = null;
    this._discriptionTitle = null;
    this._discriptionTxt = null;
    this._availabilityTimeTxt = null;
    this._contentTxt = null;
    this._awardTxt = null;
    this._lineBg = null;
    this._contentImg = null;
    this._awardImg = null;
    this._availabilityTimeImg = null;
    this._passImg = null;
    this._textInput = null;
    this._activeGetBtn = null;
    this._redBg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set info(param1: ActiveEventsInfo) {
    this._info = param1;
    this.updateContainer();
  }

  get info(): ActiveEventsInfo {
    return this._info;
  }

  init(): void {
    this._list = new VBox();
    this._list.spacing = 10;
    this._redBg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.bgPanel");
    this._redBg.x = -10;
    this._redBg.y = -10;
    this.addChild(this._redBg);
    this._panel = ComponentFactory.Instance.creatComponentByStylename("activeEvents.rightSrollPanel");
    this._panel.setView(this._list);
    this.addChild(this._panel);
    this.createDiscriptionBox();
    this.createAvailabilityTimeBox();
    this.createContentBox();
    this.createAwardBox();
    this.createPassBox();
  }

  createDiscriptionBox(): void {
    this._discriptionBox = new Sprite();
    this._discriptionTitle = ComponentFactory.Instance.creatComponentByStylename("activeEvents.titleTxt");
    this.addChild(this._discriptionTitle);
    this._discriptionTxt = ComponentFactory.Instance.creatComponentByStylename("activeEvents.description_txt");
    this._discriptionBox.addChild(this._discriptionTxt);
  }

  createAvailabilityTimeBox(): void {
    this._availabilityTimeBox = new Sprite();
    this._availabilityTimeImg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.iconTime");
    this._availabilityTimeBox.addChild(this._availabilityTimeImg);
    this._availabilityTimeTxt = ComponentFactory.Instance.creatComponentByStylename("activeEvents.availabilityTime_txt");
    this._availabilityTimeBox.addChild(this._availabilityTimeTxt);
  }

  createPassBox(): void {
    this._passBox = new Sprite();
    this._textInput = ComponentFactory.Instance.creatComponentByStylename("activeEvents.textInput");
    this._textInput.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__input"));
    this._textInput.addEventListener(Event.CHANGE, $m(this, "__onChange"));
    this._passBox.addChild(this._textInput);
    this._passImg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.activityCardPSWII");
    this._passBox.addChild(this._passImg);
    this._activeGetBtn = ComponentFactory.Instance.creatComponentByStylename("activeEvents.activeGetBtn");
    this._activeGetBtn.text = LanguageMgr.GetTranslation("get");
    this._activeGetBtn.addEventListener(MouseEvent.CLICK, $m(this, "_activeGetBtnClick"));
    this._activeGetBtn.visible = true;
    this._panel.addChild(this._activeGetBtn);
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
  }

  _activeGetBtnClick(param1: MouseEvent): void {
    var _loc5_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (this._textInput.text == "" && this._info.HasKey == 1) {
      _loc5_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.movement.MovementRightView.pass"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
      _loc5_.info.showCancel = false;
      return;
    }
    this._info.isAttend = true;
    this._activeGetBtn.enable = false;
    var _loc2_: ByteArray = new ByteArray();
    _loc2_.writeUTFBytes(this._textInput.text);
    var _loc3_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc4_: AccountInfo = PlayerManager.Instance.Account;
    $dset(_loc3_, "activeKey", CrytoUtils.rsaEncry4(_loc4_.Key, _loc2_));
    $dset(_loc3_, "activeID", this._info.ActiveID);
    if (this._loader != null) {
      this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
      this._loader = null;
    }
    this._loader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ActivePullDown.ashx"), BaseLoader.REQUEST_LOADER, _loc3_);
    this._loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    LoaderManager.Instance.startLoad(this._loader, true);
    this._textInput.text = "";
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.target, BaseLoader);
    _loc2_.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    MessageTipManager.getInstance().show(_loc2_.content);
  }

  __onLoadComplete(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.target, BaseLoader);
    _loc2_.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    MessageTipManager.getInstance().show(_loc2_.content);
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "_activeGetBtnClick"));
    if (this._textInput) {
      this._textInput.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "__input"));
      this._textInput.removeEventListener(Event.CHANGE, $m(this, "__onChange"));
    }
    if (this._loader != null) {
      this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
      this._loader = null;
    }
  }

  createContentBox(): void {
    this._contentBox = new Sprite();
    this._contentImg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.iconContent");
    this._contentBox.addChild(this._contentImg);
    this._contentTxt = ComponentFactory.Instance.creatComponentByStylename("activeEvents.content_txt");
    this._contentBox.addChild(this._contentTxt);
  }

  createAwardBox(): void {
    this._awardBox = new Sprite();
    this._awardImg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.iconGive");
    this._awardBox.addChild(this._awardImg);
    this._awardTxt = ComponentFactory.Instance.creatComponentByStylename("activeEvents.award_txt");
    this._awardBox.addChild(this._awardTxt);
  }

  updateContainer(): void {
    if (this._textInput) {
      this._textInput.text = "";
    }
    this._list.disposeAllChildren();
    this.updateDiscription();
    this.updateAvailabilityTime();
    this.updateContentBox();
    this.updateAwardBox();
    this.updatePassBox();
    this._list.refreshChildPos();
    this._panel.invalidateViewport();
  }

  updateDiscription(): void {
    if (this._info.Title || this._info.Description) {
      if (this._info.Title) {
        this._discriptionTitle.text = this._info.Title;
      }
      if (this._info.Description) {
        this._discriptionTxt.htmlText = this._info.Description;
      }
      this._list.addChild(this._discriptionBox);
      this._lineBg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.divisionLine");
      this._list.addChild(this._lineBg);
    }
  }

  updateAvailabilityTime(): void {
    if (this._info.activeTime()) {
      this._availabilityTimeTxt.text = this._info.activeTime();
      this._list.addChild(this._availabilityTimeBox);
      this._lineBg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.divisionLine");
      this._list.addChild(this._lineBg);
    }
  }

  updateContentBox(): void {
    if (this._info.Content) {
      this._contentTxt.htmlText = this._info.Content;
      this._list.addChild(this._contentBox);
      this._lineBg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.divisionLine");
      this._list.addChild(this._lineBg);
    }
  }

  updateAwardBox(): void {
    if (this._info.AwardContent) {
      this._awardTxt.htmlText = this._info.AwardContent;
      this._list.addChild(this._awardBox);
    }
  }

  updatePassBox(): void {
    if (this._info.HasKey == 1) {
      this._list.addChild(this._passBox);
    }
    if (this._info.HasKey == 1 || this._info.HasKey == 2 || this._info.HasKey == 3 || this._info.HasKey == 6) {
      this._activeGetBtn.visible = true;
      this._activeGetBtn.enable = !this._info.isAttend;
    }
    else {
      this._activeGetBtn.visible = false;
    }
  }

}
$class(ActiveSubContent, "activeEvents.view.ActiveSubContent", {
  implements: [Disposeable],
  fields(this: ActiveSubContent) {
    this._panel ??= null;
    this._list ??= null;
    this._discriptionBox ??= null;
    this._availabilityTimeBox ??= null;
    this._passBox ??= null;
    this._contentBox ??= null;
    this._awardBox ??= null;
    this._redBg ??= null;
    this._discriptionTitle ??= null;
    this._discriptionTxt ??= null;
    this._availabilityTimeTxt ??= null;
    this._contentTxt ??= null;
    this._awardTxt ??= null;
    this._lineBg ??= null;
    this._contentImg ??= null;
    this._awardImg ??= null;
    this._availabilityTimeImg ??= null;
    this._passImg ??= null;
    this._textInput ??= null;
    this._activeGetBtn ??= null;
    this._info ??= null;
    this._loader ??= null;
  },
  describe: "a:info:activeEvents.data::ActiveEventsInfo:readwrite",
});
