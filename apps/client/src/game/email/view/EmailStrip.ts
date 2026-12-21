// Gerado de `email/view/EmailStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MailManager } from "../manager/MailManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { EmailType } from "../data/EmailType";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { BagAndGiftFrame } from "../../bagAndInfo/BagAndGiftFrame";
import type { EmailInfo } from "../data/EmailInfo";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { DiamondOfStrip } from "./DiamondOfStrip";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class EmailStrip extends Sprite {
  declare _info: EmailInfo;
  declare _isReading: boolean;
  declare _checkBox: SelectedCheckButton;
  declare _cell: DiamondOfStrip;
  declare _emailStripBg: ScaleFrameImage;
  declare _deleteBtn: BaseButton;
  declare _GMImg: Bitmap;
  declare _emailType: ScaleFrameImage;
  declare _EggKingImg: Bitmap;
  declare _topicTxt: FilterFrameText;
  declare _senderTxt: FilterFrameText;
  declare _validityTxt: FilterFrameText;
  declare _payImg: Bitmap;
  declare _unReadImg: Bitmap;
  declare _payIMGII: Bitmap;
  declare _deleteAlert: BaseAlerFrame;
  declare _emptyItem: boolean;
  declare _movie: MovieClip;
  declare _soundControl: SoundTransform;

  static readonly SELECT: string = "select";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var topicS: Sprite = null;
    topicS = null;
    topicS = null;
    this._emailStripBg = ComponentFactory.Instance.creat("email.emailStripMC");
    this.addChildAt(this._emailStripBg, 0);
    this._emailStripBg.setFrame(1);
    this._cell = ComponentFactory.Instance.creatCustomObject("email.emailStrip.cell");
    this.addChild(this._cell);
    var cellMask: Sprite = this.creatMaskSprit();
    this.addChild(cellMask);
    this._cell.mask = cellMask;
    this._emailType = ComponentFactory.Instance.creat("email.emailType");
    this.addChild(this._emailType);
    this._EggKingImg = ComponentFactory.Instance.creatBitmap("asset.email.eggKingAsset");
    this.addChild(this._EggKingImg);
    this._EggKingImg.visible = false;
    this._topicTxt = ComponentFactory.Instance.creat("email.strip.topicTxt");
    this.addChild(this._topicTxt);
    topicS = new Sprite();
    topicS.graphics.beginFill(16711680);
    topicS.graphics.drawRect(0, 0, 218, 18);
    topicS.graphics.endFill();
    topicS.x = this._topicTxt.x;
    topicS.y = this._topicTxt.y;
    this.addChild(topicS);
    this._topicTxt.mask = topicS;
    this._senderTxt = ComponentFactory.Instance.creat("email.strip.senderTxt");
    this.addChild(this._senderTxt);
    this._validityTxt = ComponentFactory.Instance.creat("email.strip.validityTxt");
    this.addChild(this._validityTxt);
    this._payImg = ComponentFactory.Instance.creatBitmap("asset.email.payImg");
    this.addChild(this._payImg);
    this._payImg.visible = true;
    this._unReadImg = ComponentFactory.Instance.creatBitmap("asset.email.unReadImg");
    this.addChild(this._unReadImg);
    this._unReadImg.visible = false;
    this._deleteBtn = ComponentFactory.Instance.creat("email.stripDeleteBtn");
    this.addChild(this._deleteBtn);
    this.buttonMode = true;
    this._checkBox = ComponentFactory.Instance.creat("email.stripCheckBtn");
    this.addChild(this._checkBox);
    this._checkBox.selected = false;
    this._payIMGII = ComponentFactory.Instance.creatBitmap("asset.email.payImgII");
    this.addChild(this._payIMGII);
    this._payIMGII.visible = false;
  }

  creatMaskSprit(): Sprite {
    var mask: Sprite = new Sprite();
    mask.graphics.beginFill(16777215);
    mask.graphics.drawRect(0, 0, 45, 45);
    mask.graphics.endFill();
    return mask;
  }

  addEvent(): void {
    this._deleteBtn.addEventListener(MouseEvent.CLICK, $m(this, "__delete"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
  }

  removeEvent(): void {
    if (this._deleteBtn) {
      this._deleteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__delete"));
    }
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
  }

  set info(value: EmailInfo) {
    this._info = value;
    this.update();
  }

  get info(): EmailInfo {
    return this._info;
  }

  set isReading(value: boolean) {
    if (this._isReading == value) {
      return;
    }
    this._isReading = value;
    this.update();
  }

  get selected(): boolean {
    return this._checkBox.selected;
  }

  set selected(value: boolean) {
    if (this._info.Type == 58 || this._info.Type == 13) {
      value = false;
    }
    this._checkBox.selected = value;
  }

  update(): void {
    var remain: number = NaN;
    this._topicTxt.text = this._info.Title;
    this._senderTxt.text = LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripView.sender") + this._info.Sender;
    if (this._info.Type == 59) {
      this._info.ValidDate = 24 * 3;
    }
    remain = MailManager.Instance.calculateRemainTime(this._info.SendTime, this._info.ValidDate);
    if (remain >= 24) {
      this._validityTxt.text = LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripView.validity") + String(Math.ceil(remain / 24)) + LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripView.day");
    }
    else if (remain > 0 && remain < 24) {
      this._validityTxt.text = LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripView.validity") + String(Math.ceil(remain)) + LanguageMgr.GetTranslation("hours");
    }
    else {
      MailManager.Instance.removeMail(this.info);
      MailManager.Instance.changeSelected(null);
      this.clearItem();
    }
    this._unReadImg.visible = !this._info.IsRead;
    if (this._info.Type > 100) {
      this._unReadImg.visible = false;
      this._payImg.visible = this._info.Money > 0;
      this._payIMGII.visible = this._info.Type == 101;
    }
    else {
      this._deleteBtn.enable = this._info.Type != 58;
      this._EggKingImg.visible = this._info.Type == 58;
      this._checkBox.enable = this._info.Type != 58;
      this._payImg.visible = false;
      this._payIMGII.visible = false;
      if (this._info.Type == 58 || this._info.Type == 13) {
        this._deleteBtn.enable = false;
      }
      this._EggKingImg.visible = this._info.Type == 58;
      if (this._info.Type == 58 || this._info.Type == 13) {
        this._checkBox.enable = false;
      }
      this._payImg.visible = false;
      this._payIMGII.visible = false;
    }
    if (this._info.ReceiverID != this._info.SenderID && this._info.Type == 1 || this._info.Type == 59 || this._info.Type == 101) {
      this._emailType.setFrame(1);
    }
    else if (this._info.Type == 51) {
      this._emailType.setFrame(2);
    }
    else {
      this._emailType.visible = false;
    }
    if (this._isReading) {
      this._emailStripBg.setFrame(2);
    }
    else {
      this._emailStripBg.setFrame(1);
    }
    this._cell.info = this._info;
  }

  __delete(event: MouseEvent): void {
    SoundManager.instance.play("008");
    event.stopImmediatePropagation();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this.info.hasAnnexs() || this.info.Money != 0) {
      this._deleteAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.tip"), LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripView.delectEmail"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
      this._deleteAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "__deleteAlertResponse"));
    }
    else {
      this.ok();
    }
  }

  __deleteAlertResponse(evt: FrameEvent): void {
    SoundManager.instance.play("008");
    this._deleteAlert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__deleteAlertResponse"));
    if (this._deleteAlert) {
      this._deleteAlert.dispose();
      this._deleteAlert = null;
    }
    if (evt.responseCode == FrameEvent.CANCEL_CLICK || evt.responseCode == FrameEvent.CLOSE_CLICK) {
      this.cancel();
    }
    if (evt.responseCode == FrameEvent.SUBMIT_CLICK || evt.responseCode == FrameEvent.ENTER_CLICK) {
      this.ok();
    }
  }

  cancel(): void {
    SoundManager.instance.play("008");
  }

  ok(): void {
    SoundManager.instance.play("008");
    MailManager.Instance.deleteEmail(this._info);
    this.clearItem();
    MailManager.Instance.removeMail(this.info);
    MailManager.Instance.changeSelected(null);
  }

  get emptyItem(): boolean {
    return this._emptyItem;
  }

  clearItem(): void {
    this.removeEvent();
    this.buttonMode = false;
    this._emptyItem = true;
    this._topicTxt.text = "";
    this._senderTxt.text = "";
    this._validityTxt.text = "";
    if (this._emailType.parent) {
      this.removeChild(this._emailType);
    }
    if (this._topicTxt.parent) {
      this.removeChild(this._topicTxt);
    }
    if (this._senderTxt.parent) {
      this.removeChild(this._senderTxt);
    }
    if (this._validityTxt.parent) {
      this.removeChild(this._validityTxt);
    }
    if (this._unReadImg.parent) {
      this.removeChild(this._unReadImg);
    }
    if (this._payImg.parent) {
      this.removeChild(this._payImg);
    }
    if (this._checkBox.parent) {
      this.removeChild(this._checkBox);
    }
    if (this._cell.parent) {
      this.removeChild(this._cell);
    }
    if (this._payIMGII.parent) {
      this.removeChild(this._payIMGII);
    }
    this._emailStripBg.setFrame(1);
  }

  __over(event: MouseEvent): void {
    if (!this._isReading) {
      this._emailStripBg.setFrame(2);
    }
  }

  __out(event: MouseEvent): void {
    if (!this._isReading) {
      this._emailStripBg.setFrame(1);
    }
  }

  __click(event: MouseEvent): void {
    var str: string = null;
    var startTime: Date = null;
    var arr: any[] = null;
    SoundManager.instance.play("008");
    if (!this._info.IsRead) {
      MailManager.Instance.readEmail(this._info);
      this._info.IsRead = true;
      if (this._info.Type == EmailType.ADVERT_MAIL || this._info.Type == EmailType.CONSORTION_EMAIL) {
        if (SharedManager.Instance.spacialReadedMail.get(PlayerManager.Instance.Self.ID)) {
          arr = $as(SharedManager.Instance.spacialReadedMail.get(PlayerManager.Instance.Self.ID), "Array");
          if (arr.indexOf(this._info.ID) < 0) {
            arr.push(this._info.ID);
          }
        }
        else {
          SharedManager.Instance.spacialReadedMail.set(PlayerManager.Instance.Self.ID, [this._info.ID]);
        }
        SharedManager.Instance.save();
      }
      str = this._info.SendTime;
      startTime = new Date(Number(str.substr(0, 4)), Number(str.substr(5, 2)) - 1, Number(str.substr(8, 2)), Number(str.substr(11, 2)), Number(str.substr(14, 2)), Number(str.substr(17, 2)));
      if (!(this._info.Type > 100 && this._info.Money > 0) && this._info.Type != 58) {
        this._info.ValidDate = int(72 + (TimeManager.Instance.Now().time - startTime.time) / (60 * 60 * 1000));
      }
      this.update();
      if (this._info.Type == EmailType.GIFT_GUIDE) {
        this._movie = $as(ClassUtils.CreatInstance("asset.giftMovie"), MovieClip);
        LayerManager.Instance.addToLayer(this._movie, LayerManager.STAGE_TOP_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
        this._movie.x = StageReferance.stageWidth / 2;
        this._movie.y = StageReferance.stageHeight / 2 - 250;
        this._movie.addEventListener(Event.CLOSE, $m(this, "__removeMovie"));
        this._movie.addEventListener(Event.ENTER_FRAME, $m(this, "__addClickEvent"));
        this._soundControl = new SoundTransform();
        if (SoundManager.instance.allowSound) {
          this._soundControl.volume = 1;
        }
        else {
          this._soundControl.volume = 0;
        }
        this._movie.soundTransform = this._soundControl;
      }
    }
    this.isReading = true;
    this.dispatchEvent(new Event(EmailStrip.SELECT));
    MailManager.Instance.changeSelected(this._info);
  }

  __removeMovie(event: Event): void {
    this._movie.removeEventListener(Event.CLOSE, $m(this, "__removeMovie"));
    this._movie.removeEventListener(MouseEvent.CLICK, $m(this, "__movieClickHandler"));
    this._soundControl.volume = 0;
    this._movie.soundTransform = this._soundControl;
    this._soundControl = null;
    ObjectUtils.disposeObject(this._movie);
    this._movie = null;
  }

  __addClickEvent(event: Event): void {
    if (this._movie["ikNode_5"]) {
      this._movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__addClickEvent"));
      this._movie.addEventListener(MouseEvent.CLICK, $m(this, "__movieClickHandler"));
      this._movie.buttonMode = true;
    }
  }

  __movieClickHandler(event: Event): void {
    SoundManager.instance.play("008");
    BagAndInfoManager.Instance.showBagAndInfo(BagAndGiftFrame.GIFTVIEW);
    MailManager.Instance.hide();
    this.__removeMovie(null);
  }

  get height(): number {
    return this._emailStripBg.height;
  }

  dispose(): void {
    this.removeEvent();
    if (this._checkBox) {
      ObjectUtils.disposeObject(this._checkBox);
    }
    this._checkBox = null;
    if (this._emailType) {
      ObjectUtils.disposeObject(this._emailType);
    }
    this._emailType = null;
    if (this._payImg) {
      ObjectUtils.disposeObject(this._payImg);
    }
    this._payImg = null;
    if (this._unReadImg) {
      ObjectUtils.disposeObject(this._unReadImg);
    }
    this._unReadImg = null;
    if (this._deleteBtn) {
      ObjectUtils.disposeObject(this._deleteBtn);
    }
    this._deleteBtn = null;
    if (this._topicTxt) {
      ObjectUtils.disposeObject(this._topicTxt);
    }
    this._topicTxt = null;
    if (this._senderTxt) {
      ObjectUtils.disposeObject(this._senderTxt);
    }
    this._senderTxt = null;
    if (this._validityTxt) {
      ObjectUtils.disposeObject(this._validityTxt);
    }
    this._validityTxt = null;
    if (this._emailStripBg) {
      ObjectUtils.disposeObject(this._emailStripBg);
    }
    this._emailStripBg = null;
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    if (this._deleteAlert) {
      ObjectUtils.disposeObject(this._deleteAlert);
    }
    this._deleteAlert = null;
    if (this._payIMGII) {
      ObjectUtils.disposeObject(this._payIMGII);
    }
    this._payIMGII = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(EmailStrip, "email.view.EmailStrip", {
  implements: [Disposeable],
  fields(this: EmailStrip) {
    this._info ??= null;
    this._isReading ??= false;
    this._checkBox ??= null;
    this._cell ??= null;
    this._emailStripBg ??= null;
    this._deleteBtn ??= null;
    this._GMImg ??= null;
    this._emailType ??= null;
    this._EggKingImg ??= null;
    this._topicTxt ??= null;
    this._senderTxt ??= null;
    this._validityTxt ??= null;
    this._payImg ??= null;
    this._unReadImg ??= null;
    this._payIMGII ??= null;
    this._deleteAlert ??= null;
    this._emptyItem = false;
    this._movie ??= null;
    this._soundControl ??= null;
  },
  describe: "a:info:email.data::EmailInfo:readwrite;a:isReading:Boolean:writeonly;a:selected:Boolean:readwrite;a:emptyItem:Boolean:readonly;a:height:Number:readonly",
});
