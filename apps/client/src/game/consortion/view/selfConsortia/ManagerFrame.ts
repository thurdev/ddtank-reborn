// Gerado de `consortion/view/selfConsortia/ManagerFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ConsortiaAssetLevelOffer } from "../../data/ConsortiaAssetLevelOffer";

export class ManagerFrame extends Frame {
  declare _bg: Bitmap;
  declare _word: Bitmap;
  declare _taxBtn: BaseButton;
  declare _okBtn: TextButton;
  declare _cancelBtn: TextButton;
  declare _shopLevelTxt1: TextInput;
  declare _shopLevelTxt2: TextInput;
  declare _shopLevelTxt3: TextInput;
  declare _shopLevelTxt4: TextInput;
  declare _shopLevelTxt5: TextInput;
  declare _smithTxt: TextInput;
  declare _skillTxt: TextInput;
  declare _valueArray: any[];

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.ConsortiaAssetManagerFrame.titleText");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.core.consortionManager.BG");
    this._word = ComponentFactory.Instance.creatBitmap("asset.core.ConsortiaAssetManager.buttomWord");
    this._taxBtn = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.offerBtn");
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.okBtn");
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.cancelBtn");
    this._shopLevelTxt1 = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.shopLevelTxt1");
    this._shopLevelTxt2 = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.shopLevelTxt2");
    this._shopLevelTxt3 = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.shopLevelTxt3");
    this._shopLevelTxt4 = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.shopLevelTxt4");
    this._shopLevelTxt5 = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.shopLevelTxt5");
    this._smithTxt = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.smithTxt");
    this._skillTxt = ComponentFactory.Instance.creatComponentByStylename("core.ConsortiaAssetManagerFrame.skillTxt");
    this.addToContent(this._bg);
    this.addToContent(this._word);
    this.addToContent(this._taxBtn);
    this.addToContent(this._okBtn);
    this.addToContent(this._cancelBtn);
    this.addToContent(this._shopLevelTxt1);
    this.addToContent(this._shopLevelTxt2);
    this.addToContent(this._shopLevelTxt3);
    this.addToContent(this._shopLevelTxt4);
    this.addToContent(this._shopLevelTxt5);
    this.addToContent(this._smithTxt);
    this.addToContent(this._skillTxt);
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
    this._cancelBtn.text = LanguageMgr.GetTranslation("cancel");
    if (PlayerManager.Instance.Self.DutyLevel == 1) {
      this.inputText(this._shopLevelTxt1);
      this.inputText(this._shopLevelTxt2);
      this.inputText(this._shopLevelTxt3);
      this.inputText(this._shopLevelTxt4);
      this.inputText(this._shopLevelTxt5);
      this.inputText(this._smithTxt);
      this.inputText(this._skillTxt);
    }
    else {
      this.DynamicText(this._shopLevelTxt1);
      this.DynamicText(this._shopLevelTxt2);
      this.DynamicText(this._shopLevelTxt3);
      this.DynamicText(this._shopLevelTxt4);
      this.DynamicText(this._shopLevelTxt5);
      this.DynamicText(this._smithTxt);
      this.DynamicText(this._skillTxt);
    }
    this._shopLevelTxt1.text = "100";
    this._shopLevelTxt2.text = "100";
    this._shopLevelTxt3.text = "100";
    this._shopLevelTxt4.text = "100";
    this._shopLevelTxt5.text = "100";
    this._smithTxt.text = "100";
    this._skillTxt.text = "100";
  }

  inputText(param1: TextInput): void {
    param1.textField.restrict = "0-9";
    param1.textField.maxChars = 8;
    param1.mouseChildren = true;
    param1.mouseEnabled = true;
    param1.textField.selectable = true;
  }

  DynamicText(param1: TextInput): void {
    param1.textField.selectable = false;
    param1.mouseEnabled = false;
    param1.mouseChildren = false;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._taxBtn.addEventListener(MouseEvent.CLICK, $m(this, "__taxHandler"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.USE_CONDITION_CHANGE, $m(this, "__conditionChangeHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._taxBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__taxHandler"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.USE_CONDITION_CHANGE, $m(this, "__conditionChangeHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __okHandler(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked && this.checkChange()) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.DutyLevel == 1) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.ConsortiaAssetManagerFrame.okFunction"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    }
    else {
      this.dispose();
    }
  }

  checkChange(): boolean {
    var _loc1_: number = this.checkInputValue(this._shopLevelTxt1);
    var _loc2_: number = this.checkInputValue(this._shopLevelTxt2);
    var _loc3_: number = this.checkInputValue(this._shopLevelTxt3);
    var _loc4_: number = this.checkInputValue(this._shopLevelTxt4);
    var _loc5_: number = this.checkInputValue(this._shopLevelTxt5);
    var _loc6_: number = this.checkInputValue(this._smithTxt);
    var _loc7_: number = this.checkInputValue(this._skillTxt);
    var _loc8_: any[] = [_loc1_, _loc2_, _loc3_, _loc4_, _loc5_, _loc6_, _loc7_];
    var _loc9_: boolean = false;
    var _loc10_: number = 0;
    while (_loc10_ < 7) {
      if (this._valueArray[_loc10_] != _loc8_[_loc10_]) {
        _loc9_ = true;
      }
      _loc10_++;
    }
    return _loc9_;
  }

  __alertResponse(param1: FrameEvent): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: any[] = null;
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if ((param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) && this.checkChange()) {
      _loc2_ = this.checkInputValue(this._shopLevelTxt1);
      _loc3_ = this.checkInputValue(this._shopLevelTxt2);
      _loc4_ = this.checkInputValue(this._shopLevelTxt3);
      _loc5_ = this.checkInputValue(this._shopLevelTxt4);
      _loc6_ = this.checkInputValue(this._shopLevelTxt5);
      _loc7_ = this.checkInputValue(this._smithTxt);
      _loc8_ = this.checkInputValue(this._skillTxt);
      _loc9_ = [_loc2_, _loc3_, _loc4_, _loc5_, _loc6_, _loc7_, _loc8_];
      SocketManager.Instance.out.sendConsortiaEquipConstrol(_loc9_);
    }
  }

  checkInputValue(param1: TextInput): number {
    if (param1.text == "") {
      return 0;
    }
    return int(param1.text);
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __taxHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ConsortionModelControl.Instance.alertTaxFrame();
  }

  __conditionChangeHandler(param1: ConsortionEvent): void {
    var _loc2_: ConsortiaAssetLevelOffer[] = ConsortionModelControl.Instance.model.useConditionList;
    var _loc3_: number = _loc2_.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      if (_loc2_[_loc4_].Type == 1) {
        switch (_loc2_[_loc4_].Level) {
          case 1:
            this._shopLevelTxt1.text = this._valueArray[0] = String(_loc2_[_loc4_].Riches);
            break;
          case 2:
            this._shopLevelTxt2.text = this._valueArray[1] = String(_loc2_[_loc4_].Riches);
            break;
          case 3:
            this._shopLevelTxt3.text = this._valueArray[2] = String(_loc2_[_loc4_].Riches);
            break;
          case 4:
            this._shopLevelTxt4.text = this._valueArray[3] = String(_loc2_[_loc4_].Riches);
            break;
          case 5:
            this._shopLevelTxt5.text = this._valueArray[4] = String(_loc2_[_loc4_].Riches);
        }
      }
      else if (_loc2_[_loc4_].Type == 2) {
        this._smithTxt.text = this._valueArray[5] = String(_loc2_[_loc4_].Riches);
      }
      else if (_loc2_[_loc4_].Type == 3) {
        this._skillTxt.text = this._valueArray[6] = String(_loc2_[_loc4_].Riches);
      }
      _loc4_++;
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._bg = null;
    this._word = null;
    this._taxBtn = null;
    this._okBtn = null;
    this._cancelBtn = null;
    this._shopLevelTxt1 = null;
    this._shopLevelTxt2 = null;
    this._shopLevelTxt3 = null;
    this._shopLevelTxt4 = null;
    this._shopLevelTxt5 = null;
    this._smithTxt = null;
    this._skillTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ManagerFrame, "consortion.view.selfConsortia.ManagerFrame", {
  fields(this: ManagerFrame) {
    this._bg ??= null;
    this._word ??= null;
    this._taxBtn ??= null;
    this._okBtn ??= null;
    this._cancelBtn ??= null;
    this._shopLevelTxt1 ??= null;
    this._shopLevelTxt2 ??= null;
    this._shopLevelTxt3 ??= null;
    this._shopLevelTxt4 ??= null;
    this._shopLevelTxt5 ??= null;
    this._smithTxt ??= null;
    this._skillTxt ??= null;
    this._valueArray ??= null;
    this._valueArray = [100, 100, 100, 100, 100, 100, 100];
  },
});
