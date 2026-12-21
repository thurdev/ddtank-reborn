// Gerado de `consortion/view/selfConsortia/JobManageItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { FilterWordManager } from "../../../ddt/utils/FilterWordManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ConsortiaDutyInfo } from "../../data/ConsortiaDutyInfo";

export class JobManageItem extends Sprite {
  declare _name: FilterFrameText;
  declare _btn: ScaleFrameImage;
  declare _light: Bitmap;
  declare _nameBG: Bitmap;
  declare _dutyInfo: ConsortiaDutyInfo;
  declare _editable: boolean;
  declare _selected: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._name = ComponentFactory.Instance.creatComponentByStylename("consortion.jobManage.name");
    this._btn = ComponentFactory.Instance.creatComponentByStylename("consortion.jobManage.btn");
    this._light = ComponentFactory.Instance.creatBitmap("asset.consortion.jobManage.light");
    this._nameBG = ComponentFactory.Instance.creatBitmap("asset.consortion.jobManageItem.nameBG");
    this.addChild(this._nameBG);
    this.addChild(this._name);
    this.addChild(this._btn);
    this.addChild(this._light);
    this._light.visible = false;
    this._nameBG.visible = false;
    this._btn.setFrame(1);
    this._btn.buttonMode = true;
  }

  initEvent(): void {
    this._btn.addEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
  }

  removeEvent(): void {
    this._btn.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClickHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOverHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOutHandler"));
  }

  set dutyInfo(param1: ConsortiaDutyInfo) {
    this._dutyInfo = param1;
    this._name.text = this._dutyInfo.DutyName;
    this.selected = false;
  }

  __btnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.editable = !this.editable;
    if (!this.editable && this.upText) {
      ConsortionModelControl.Instance.model.changeDutyListName(this._dutyInfo.DutyID, this._name.text);
      SocketManager.Instance.out.sendConsortiaUpdateDuty(this._dutyInfo.DutyID, this._name.text, this._dutyInfo.Level);
    }
  }

  set editable(param1: boolean) {
    this._editable = param1;
    var _loc2_: number = !!this._editable ? int(int(2)) : int(int(1));
    this._btn.setFrame(_loc2_);
    if (this._editable) {
      this._nameBG.visible = true;
      this._name.type = TextFieldType.INPUT;
      this._name.mouseEnabled = true;
      this._name.setFocus();
      this._name.setSelection(this._name.text.length, this._name.text.length);
    }
    else {
      this._nameBG.visible = false;
      this._name.type = TextFieldType.DYNAMIC;
      this._name.mouseEnabled = false;
    }
  }

  get editable(): boolean {
    return this._editable;
  }

  get upText(): boolean {
    if (this._name.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaJobItem.null"));
      this.setDefultName();
      return false;
    }
    if (this._name.text == this._dutyInfo.DutyName) {
      return false;
    }
    var _loc1_: ConsortiaDutyInfo[] = ConsortionModelControl.Instance.model.dutyList;
    var _loc2_: number = _loc1_.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (_loc1_[_loc3_].DutyName == this._name.text) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaJobItem.diffrent"));
        this.setDefultName();
        return false;
      }
      _loc3_++;
    }
    if (FilterWordManager.isGotForbiddenWords(this._name.text, "name")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaJobItem.duty"));
      this.setDefultName();
      return false;
    }
    return true;
  }

  setDefultName(): void {
    var _loc1_: ConsortiaDutyInfo[] = ConsortionModelControl.Instance.model.dutyList;
    var _loc2_: number = _loc1_.length;
    var _loc3_: number = int(this.name);
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      if (_loc3_ == _loc4_) {
        this._name.text = _loc1_[_loc4_].DutyName;
      }
      _loc4_++;
    }
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    this._light.visible = this._selected;
  }

  get selected(): boolean {
    return this._selected;
  }

  __mouseOverHandler(param1: MouseEvent): void {
    this._light.visible = true;
  }

  __mouseOutHandler(param1: MouseEvent): void {
    if (!this.selected) {
      this._light.visible = false;
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._name = null;
    this._btn = null;
    this._light = null;
    this._nameBG = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(JobManageItem, "consortion.view.selfConsortia.JobManageItem", {
  implements: [Disposeable],
  fields(this: JobManageItem) {
    this._name ??= null;
    this._btn ??= null;
    this._light ??= null;
    this._nameBG ??= null;
    this._dutyInfo ??= null;
    this._editable ??= false;
    this._selected ??= false;
  },
  describe: "a:dutyInfo:consortion.data::ConsortiaDutyInfo:writeonly;a:editable:Boolean:readwrite;a:upText:Boolean:readonly;a:selected:Boolean:readwrite",
});
