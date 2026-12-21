// Gerado de `consortion/view/selfConsortia/ConsortionOpenSkillFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ConsortionSkillCell } from "./ConsortionSkillCell";
import type { NumberSelecter } from "../../../com/pickgliss/ui/controls/NumberSelecter";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ConsortionSkillInfo } from "../../data/ConsortionSkillInfo";

export class ConsortionOpenSkillFrame extends Frame {
  declare _cellBG: Bitmap;
  declare _cell: ConsortionSkillCell;
  declare _numSelected: NumberSelecter;
  declare _riches: FilterFrameText;
  declare _ok: TextButton;
  declare _richesbg: ScaleFrameImage;
  declare _day: Bitmap;
  declare _info: ConsortionSkillInfo;
  declare _alertFrame: BaseAlerFrame;
  declare _isMetal: boolean;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  set isMetal(param1: boolean) {
    this._isMetal = param1;
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.consortion.openSkillFrame.title");
    this._cellBG = ComponentFactory.Instance.creatBitmap("asset.consortion.skillFrame.showbg");
    this._cell = ComponentFactory.Instance.creatCustomObject("openSkillFrame.cell");
    this._numSelected = ComponentFactory.Instance.creatComponentByStylename("consortion.openSkillFrame.numberSelected");
    this._day = ComponentFactory.Instance.creatBitmap("asset.consortion.skillFrame.day");
    this._richesbg = ComponentFactory.Instance.creatComponentByStylename("consortion.openSkillFrame.richbg");
    this._riches = ComponentFactory.Instance.creatComponentByStylename("consortion.openSkillFrame.rich");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("consortion.openSkillFrame.ok");
    this.addToContent(this._cellBG);
    this.addToContent(this._cell);
    this.addToContent(this._numSelected);
    this.addToContent(this._day);
    this.addToContent(this._richesbg);
    this.addToContent(this._riches);
    this.addToContent(this._ok);
    this._ok.text = LanguageMgr.GetTranslation("ok");
    this._riches.text = "0";
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._numSelected.addEventListener(Event.CHANGE, $m(this, "__numberSelecterChange"));
    this._ok.addEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._numSelected.removeEventListener(Event.CHANGE, $m(this, "__numberSelecterChange"));
    this._ok.removeEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __numberSelecterChange(param1: Event): void {
    SoundManager.instance.play("008");
    this._riches.text = String(this._numSelected.currentValue * this._info.riches);
    if (this._isMetal) {
      this._riches.text = String(this._info.metal * this._numSelected.currentValue);
    }
  }

  __okHandler(param1: MouseEvent): void {
    var _loc2_: number = 0;
    var _loc3_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (this._info) {
      if (this._isMetal) {
        if (PlayerManager.Instance.Self.medal < int(this._riches.text)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.skillItem.click.enough3"));
          return;
        }
      }
      else if (this._info.type == 1 && PlayerManager.Instance.Self.consortiaInfo.Riches < int(this._riches.text) || this._info.type == 2 && PlayerManager.Instance.Self.Riches < int(this._riches.text)) {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.consortion.skillItem.click.enough" + this._info.type), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__noEnoughHandler"));
        return;
      }
      if (ConsortionModelControl.Instance.model.hasSomeGroupSkill(this._info.group, this._info.id)) {
        this._alertFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.consortion.skillFrame.alertFrame.content"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, true, LayerManager.BLCAK_BLOCKGOUND);
        this._alertFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponseHandler"));
        return;
      }
      _loc2_ = !!this._isMetal ? int(int(2)) : int(int(1));
      SocketManager.Instance.out.sendConsortionSkill(true, this._info.id, int(this._numSelected.currentValue), _loc2_);
      this.dispose();
    }
  }

  __noEnoughHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        ConsortionModelControl.Instance.alertTaxFrame();
    }
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__noEnoughHandler"));
    _loc2_.dispose();
    _loc2_ = null;
  }

  __alertResponseHandler(param1: FrameEvent): void {
    var _loc2_: number = 0;
    this._alertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponseHandler"));
    this._alertFrame.dispose();
    this._alertFrame = null;
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (this._info && this._numSelected) {
          _loc2_ = !!this._isMetal ? int(int(2)) : int(int(1));
          SocketManager.Instance.out.sendConsortionSkill(true, this._info.id, int(this._numSelected.currentValue), _loc2_);
          this.dispose();
          break;
        }
    }
  }

  set info(param1: ConsortionSkillInfo) {
    this._info = param1;
    this._riches.text = String(this._info.riches * this._numSelected.currentValue);
    if (this._isMetal) {
      this._riches.text = String(this._info.metal * this._numSelected.currentValue);
    }
    this._richesbg.setFrame(param1.type);
    if (this._isMetal) {
      this._richesbg.setFrame(3);
    }
    this._cell.tipData = param1;
    this._cell.contentRect(60, 59);
    this._cell.setGray(false);
  }

  dispose(): void {
    this.removeEvent();
    this._info = null;
    super.dispose();
    this._cellBG = null;
    this._cell = null;
    this._richesbg = null;
    this._day = null;
    this._numSelected = null;
    this._riches = null;
    this._ok = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionOpenSkillFrame, "consortion.view.selfConsortia.ConsortionOpenSkillFrame", {
  fields(this: ConsortionOpenSkillFrame) {
    this._cellBG ??= null;
    this._cell ??= null;
    this._numSelected ??= null;
    this._riches ??= null;
    this._ok ??= null;
    this._richesbg ??= null;
    this._day ??= null;
    this._info ??= null;
    this._alertFrame ??= null;
    this._isMetal ??= false;
  },
  describe: "a:isMetal:Boolean:writeonly;a:info:consortion.data::ConsortionSkillInfo:writeonly",
});
