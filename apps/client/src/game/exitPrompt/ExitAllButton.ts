// Gerado de `exitPrompt/ExitAllButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m } from "@ddt/flash/as3";
import { Component } from "../com/pickgliss/ui/core/Component";
import { MissionSprite } from "./MissionSprite";
import { ExitPromptModel } from "./ExitPromptModel";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ExitButtonItem } from "./ExitButtonItem";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";

export class ExitAllButton extends Component {
  declare _dayMissionBt: ExitButtonItem;
  declare _dayMissionSprite: MissionSprite;
  declare _actMissionBt: ExitButtonItem;
  declare _actMissionSprite: MissionSprite;
  declare _emailBt: BaseButton;
  declare _viewArr: any[];
  declare _model: ExitPromptModel;
  declare _dayMissionInfoText: FilterFrameText;
  declare _actMissionInfoText: FilterFrameText;
  declare _emailMissionInfoText: FilterFrameText;
  declare _btNumBg0: ScaleFrameImage;
  declare _btNumBg1: ScaleFrameImage;
  declare interval: number;

  static readonly CHANGE: string = "change";

  constructor() {
    super();
  }

  start(): void {
    this._viewArr = new Array();
    this._model = new ExitPromptModel();
    this._dayMissionBt = ComponentFactory.Instance.creat("ExitPromptFrame.dayMissionFontBt");
    this._dayMissionInfoText = ComponentFactory.Instance.creat("ExitPromptFrame.BtInfoText");
    this._dayMissionBt.addChild(this._dayMissionInfoText);
    this._btNumBg0 = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame.BtInfoImg");
    this._btNumBg0.setFrame(1);
    this._dayMissionBt.addChild(this._btNumBg0);
    this._dayMissionSprite = new MissionSprite(this._model.list0Arr);
    this._dayMissionSprite.visible = false;
    this._actMissionBt = ComponentFactory.Instance.creat("ExitPromptFrame.actMissionFontBt");
    this._actMissionInfoText = ComponentFactory.Instance.creat("ExitPromptFrame.BtInfoTextII");
    this._actMissionBt.addChild(this._actMissionInfoText);
    this._actMissionSprite = new MissionSprite(this._model.list1Arr);
    this._actMissionSprite.visible = false;
    this._btNumBg1 = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame.BtInfoImg");
    this._btNumBg1.setFrame(1);
    this._actMissionBt.addChild(this._btNumBg1);
    this._emailBt = ComponentFactory.Instance.creat("ExitPromptFrame.emailBt");
    this._emailMissionInfoText = ComponentFactory.Instance.creat("ExitPromptFrame.BtInfoTextIII");
    this._emailBt.addChild(this._emailMissionInfoText);
    this._emailBt.mouseChildren = false;
    this._emailBt.mouseEnabled = false;
    this.addChild(this._dayMissionSprite);
    this.addChild(this._actMissionSprite);
    this.addChild(this._dayMissionBt);
    this.addChild(this._actMissionBt);
    this.addChild(this._emailBt);
    this._viewArr.push(this._dayMissionBt);
    this._viewArr.push(this._dayMissionSprite);
    this._viewArr.push(this._actMissionBt);
    this._viewArr.push(this._actMissionSprite);
    this._viewArr.push(this._emailBt);
    this._addEvt();
    this._order();
    if (this._model.list0Arr.length > 0) {
      this._dayMissionInfoText.htmlText = this._textAnalyz0(LanguageMgr.GetTranslation("ddt.exitPrompt.btInfoTextI"), this._model.list0Arr.length);
    }
    else {
      this._btNumBg0.visible = false;
      this._dayMissionInfoText.htmlText = LanguageMgr.GetTranslation("ddt.exitPrompt.btInfoTextII");
    }
    if (this._model.list1Arr.length > 0) {
      this._actMissionInfoText.htmlText = this._textAnalyz0(LanguageMgr.GetTranslation("ddt.exitPrompt.btInfoTextI"), this._model.list1Arr.length);
    }
    else {
      this._btNumBg1.visible = false;
      this._actMissionInfoText.htmlText = LanguageMgr.GetTranslation("ddt.exitPrompt.btInfoTextII");
    }
    if (this._model.list2Num > 0) {
      this._emailMissionInfoText.htmlText = this._textAnalyz0(LanguageMgr.GetTranslation("ddt.exitPrompt.btInfoTextIII"), this._model.list2Num);
    }
    else {
      this._emailMissionInfoText.htmlText = LanguageMgr.GetTranslation("ddt.exitPrompt.btInfoTextIV");
    }
  }

  get needScorllBar(): boolean {
    var _loc1_: boolean = true;
    if (this._model.list0Arr.length + this._model.list1Arr.length == 0) {
      _loc1_ = false;
    }
    return _loc1_;
  }

  _order(): void {
    var _loc1_: number = 1;
    while (_loc1_ < this._viewArr.length) {
      if (this._viewArr[_loc1_ - 1].visible == false || this._viewArr[_loc1_ - 1].height == 0) {
        this._viewArr[_loc1_].y = this._viewArr[_loc1_ - 2].y + this._viewArr[_loc1_ - 2].height + this.interval;
      }
      else if ($is(this._viewArr[_loc1_ - 1], MissionSprite)) {
        this._viewArr[_loc1_].y = this._viewArr[_loc1_ - 1].y + this._viewArr[_loc1_ - 1].height + (this._viewArr[_loc1_ - 1] as MissionSprite).BG_Y + this.interval;
      }
      else {
        this._viewArr[_loc1_].y = this._viewArr[_loc1_ - 1].y + this._viewArr[_loc1_ - 1].height + this.interval;
      }
      _loc1_++;
    }
    this.dispatchEvent(new Event(ExitAllButton.CHANGE));
  }

  get height(): number {
    return Number(this._viewArr[this._viewArr.length - 1].y + this._viewArr[this._viewArr.length - 1].height);
  }

  _addEvt(): void {
    this._dayMissionBt.addEventListener(MouseEvent.CLICK, $m(this, "_clickDayBt"));
    this._actMissionBt.addEventListener(MouseEvent.CLICK, $m(this, "_clickActBt"));
  }

  _clickDayBt(param1: MouseEvent = null): void {
    if (param1 != null) {
      SoundManager.instance.play("008");
    }
    if (this._dayMissionSprite.content.length == 0) {
      return;
    }
    if (this._dayMissionSprite.visible == false) {
      this._btNumBg0.setFrame(2);
      this._dayMissionSprite.visible = true;
    }
    else {
      this._btNumBg0.setFrame(1);
      this._dayMissionSprite.visible = false;
    }
    this._order();
  }

  _clickActBt(param1: MouseEvent = null): void {
    if (param1 != null) {
      SoundManager.instance.play("008");
    }
    if (this._actMissionSprite.content.length == 0) {
      return;
    }
    if (this._actMissionSprite.visible == false) {
      this._btNumBg1.setFrame(2);
      this._actMissionSprite.visible = true;
    }
    else {
      this._btNumBg1.setFrame(1);
      this._actMissionSprite.visible = false;
    }
    this._order();
  }

  _textAnalyz0(param1: string, param2: number): string {
    param2 |= 0;
    return param1.replace(/r/g, " " + String(param2) + " ");
  }

  dispose(): void {
    super.dispose();
    if (this._dayMissionBt) {
      ObjectUtils.disposeObject(this._dayMissionBt);
    }
    if (this._dayMissionSprite) {
      ObjectUtils.disposeObject(this._dayMissionSprite);
    }
    if (this._actMissionBt) {
      ObjectUtils.disposeObject(this._actMissionBt);
    }
    if (this._actMissionSprite) {
      ObjectUtils.disposeObject(this._actMissionSprite);
    }
    if (this._emailBt) {
      ObjectUtils.disposeObject(this._emailBt);
    }
    if (this._dayMissionInfoText) {
      ObjectUtils.disposeObject(this._dayMissionInfoText);
    }
    if (this._actMissionInfoText) {
      ObjectUtils.disposeObject(this._actMissionInfoText);
    }
    if (this._emailMissionInfoText) {
      ObjectUtils.disposeObject(this._emailMissionInfoText);
    }
    if (this._btNumBg0) {
      ObjectUtils.disposeObject(this._btNumBg0);
    }
    if (this._btNumBg1) {
      ObjectUtils.disposeObject(this._btNumBg1);
    }
    this._dayMissionBt = null;
    this._dayMissionSprite = null;
    this._actMissionBt = null;
    this._actMissionSprite = null;
    this._emailBt = null;
    this._dayMissionInfoText = null;
    this._actMissionInfoText = null;
    this._emailMissionInfoText = null;
    this._btNumBg0 = null;
    this._btNumBg1 = null;
  }

  set height(value: any) { super.height = value; }
}
$class(ExitAllButton, "exitPrompt.ExitAllButton", {
  fields(this: ExitAllButton) {
    this._dayMissionBt ??= null;
    this._dayMissionSprite ??= null;
    this._actMissionBt ??= null;
    this._actMissionSprite ??= null;
    this._emailBt ??= null;
    this._viewArr ??= null;
    this._model ??= null;
    this._dayMissionInfoText ??= null;
    this._actMissionInfoText ??= null;
    this._emailMissionInfoText ??= null;
    this._btNumBg0 ??= null;
    this._btNumBg1 ??= null;
    this.interval ??= 0;
  },
  describe: "v:interval:int;a:needScorllBar:Boolean:readonly;a:height:Number:readonly",
});
