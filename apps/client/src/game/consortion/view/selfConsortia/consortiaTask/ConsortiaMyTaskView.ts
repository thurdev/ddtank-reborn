// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaMyTaskView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ConsortionModelControl } from "../../../ConsortionModelControl";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ConsortiaTaskInfo } from "./ConsortiaTaskInfo";
import type { VBox } from "../../../../com/pickgliss/ui/controls/container/VBox";
import type { ConsortiaMyTaskFinishItem } from "./ConsortiaMyTaskFinishItem";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { MutipleImage } from "../../../../com/pickgliss/ui/image/MutipleImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ConsortionSkillInfo } from "../../../data/ConsortionSkillInfo";

export class ConsortiaMyTaskView extends Sprite {
  declare _taskInfo: ConsortiaTaskInfo;
  declare _vbox: VBox;
  declare _finishItemList: ConsortiaMyTaskFinishItem[];
  declare _myFinishTxt: FilterFrameText;
  declare _expTxt: FilterFrameText;
  declare _offerTxt: FilterFrameText;
  declare _richesTxt: FilterFrameText;
  declare _skillNameTxt: FilterFrameText;
  declare _contentTxt1: FilterFrameText;
  declare _contentTxt2: FilterFrameText;
  declare _contentTxt3: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc5_: ConsortiaMyTaskFinishItem = null;
    this._finishItemList = [];
    var _loc1_: MutipleImage = ComponentFactory.Instance.creatComponentByStylename("consortion.task.bgI");
    var _loc2_: MutipleImage = ComponentFactory.Instance.creatComponentByStylename("consortion.task.bgII");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("consortion.task.vboxI");
    this._myFinishTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.MyfinishTxt");
    this._expTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.EXPTxt");
    this._offerTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.MoneyTxt");
    this._richesTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.caiTxt");
    this._skillNameTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.SkillTxt");
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.conortionTask.FontContent");
    this._contentTxt1 = ComponentFactory.Instance.creatComponentByStylename("consortion.task.contentTxt1");
    this._contentTxt2 = ComponentFactory.Instance.creatComponentByStylename("consortion.task.contentTxt2");
    this._contentTxt3 = ComponentFactory.Instance.creatComponentByStylename("consortion.task.contentTxt3");
    var _loc4_: number = 0;
    while (_loc4_ < 3) {
      _loc5_ = ComponentFactory.Instance.creatCustomObject("ConsortiaMyTaskFinishItem");
      this._finishItemList.push(_loc5_);
      this._vbox.addChild(_loc5_);
      _loc4_++;
    }
    this.addChild(_loc1_);
    this.addChild(_loc2_);
    this.addChild(this._vbox);
    this.addChild(this._myFinishTxt);
    this.addChild(this._expTxt);
    this.addChild(this._offerTxt);
    this.addChild(this._richesTxt);
    this.addChild(this._skillNameTxt);
  }

  initEvents(): void {
  }

  removeEvents(): void {
  }

  update(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._finishItemList.length) {
      this._finishItemList[_loc1_].update(this._taskInfo.itemList[_loc1_]["taskType"], this._taskInfo.itemList[_loc1_]["content"], this._taskInfo.itemList[_loc1_]["currenValue"], this._taskInfo.itemList[_loc1_]["targetValue"]);
      _loc1_++;
    }
    this._expTxt.text = this._taskInfo.exp.toString();
    this._offerTxt.text = this._taskInfo.offer.toString();
    this._richesTxt.text = this._taskInfo.riches.toString();
    var _loc2_: ConsortionSkillInfo = ConsortionModelControl.Instance.model.getSkillInfoByID(this._taskInfo.buffID);
    if (_loc2_ != null) {
      this._skillNameTxt.text = _loc2_.name + " *1 dia";
    }
    this._contentTxt1.text = "1. " + this._taskInfo.itemList[0]["content"];
    this._contentTxt2.text = "2. " + this._taskInfo.itemList[1]["content"];
    this._contentTxt3.text = "3. " + this._taskInfo.itemList[2]["content"];
    var _loc3_: number = int((this._taskInfo.itemList[0]["finishValue"] + this._taskInfo.itemList[1]["finishValue"] + this._taskInfo.itemList[2]["finishValue"]) / (this._taskInfo.itemList[0]["targetValue"] + this._taskInfo.itemList[1]["targetValue"] + this._taskInfo.itemList[2]["targetValue"]) * 100);
    this._myFinishTxt.text = _loc3_ + "%";
  }

  set taskInfo(param1: ConsortiaTaskInfo) {
    this._taskInfo = param1;
    this.update();
  }

  dispose(): void {
    this.removeEvents();
    this._taskInfo = null;
    var _loc1_: number = 0;
    while (this._finishItemList != null && _loc1_ < this._finishItemList.length) {
      ObjectUtils.disposeObject(this._finishItemList[_loc1_]);
      _loc1_++;
    }
    this._finishItemList = null;
    if (this._vbox) {
      ObjectUtils.disposeObject(this._vbox);
    }
    this._vbox = null;
    if (this._myFinishTxt) {
      ObjectUtils.disposeObject(this._myFinishTxt);
    }
    this._myFinishTxt = null;
    if (this._expTxt) {
      ObjectUtils.disposeObject(this._expTxt);
    }
    this._expTxt = null;
    if (this._offerTxt) {
      ObjectUtils.disposeObject(this._offerTxt);
    }
    this._offerTxt = null;
    if (this._richesTxt) {
      ObjectUtils.disposeObject(this._richesTxt);
    }
    this._richesTxt = null;
    if (this._skillNameTxt) {
      ObjectUtils.disposeObject(this._skillNameTxt);
    }
    this._skillNameTxt = null;
    if (this._contentTxt1) {
      ObjectUtils.disposeObject(this._contentTxt1);
    }
    this._contentTxt1 = null;
    if (this._contentTxt2) {
      ObjectUtils.disposeObject(this._contentTxt2);
    }
    this._contentTxt2 = null;
    if (this._contentTxt3) {
      ObjectUtils.disposeObject(this._contentTxt3);
    }
    this._contentTxt3 = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortiaMyTaskView, "consortion.view.selfConsortia.consortiaTask.ConsortiaMyTaskView", {
  implements: [Disposeable],
  fields(this: ConsortiaMyTaskView) {
    this._taskInfo ??= null;
    this._vbox ??= null;
    this._finishItemList ??= null;
    this._myFinishTxt ??= null;
    this._expTxt ??= null;
    this._offerTxt ??= null;
    this._richesTxt ??= null;
    this._skillNameTxt ??= null;
    this._contentTxt1 ??= null;
    this._contentTxt2 ??= null;
    this._contentTxt3 ??= null;
  },
  describe: "a:taskInfo:consortion.view.selfConsortia.consortiaTask::ConsortiaTaskInfo:writeonly",
});
