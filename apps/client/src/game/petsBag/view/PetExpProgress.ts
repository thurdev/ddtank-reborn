// Gerado de `petsBag/view/PetExpProgress.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PetExperience } from "../../ddt/data/PetExperience";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleLeftRightImage } from "../../com/pickgliss/ui/image/ScaleLeftRightImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PetExpProgress extends Component {
  declare _gpItem: ScaleLeftRightImage;
  declare _maxGpItem: ScaleLeftRightImage;
  declare _gpMask: Shape;
  declare _maxGpMask: Shape;
  declare _gp: number;
  declare _maxGp: number;
  declare _progressLabel: FilterFrameText;

  constructor() {
    super();
    this._height = 10;
    this._width = 10;
    this.initView();
  }

  get tipData(): any {
    return this._tipData;
  }

  initView(): void {
    this._gpItem = ComponentFactory.Instance.creatComponentByStylename("petsBag.thuck.Graphic");
    this.addChild(this._gpItem);
    this._gpMask = this.creatMask(this._gpItem);
    this.addChild(this._gpMask);
    this._maxGpItem = ComponentFactory.Instance.creatComponentByStylename("petsBag.thuck.maxGraphic");
    this.addChild(this._maxGpItem);
    this._maxGpMask = this.creatMask(this._maxGpItem);
    this.addChild(this._maxGpMask);
    this._progressLabel = ComponentFactory.Instance.creatComponentByStylename("petsBag.info.LevelProgressText");
    this.addChild(this._progressLabel);
  }

  creatMask(param1: DisplayObject): Shape {
    var _loc2_: Shape = null;
    _loc2_ = null;
    _loc2_ = new Shape();
    _loc2_.graphics.beginFill(16711680, 1);
    _loc2_.graphics.drawRect(0, 0, param1.width, param1.height);
    _loc2_.graphics.endFill();
    _loc2_.x = param1.x;
    _loc2_.y = param1.y;
    param1.mask = _loc2_;
    return _loc2_;
  }

  setProgress(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    if (this._gp != param1 || this._maxGp != param2) {
      this._gp = param1;
      this._maxGp = param2;
      this.drawProgress();
    }
  }

  noPet(): void {
    this._maxGpItem.visible = false;
    this._gpItem.visible = false;
    this._progressLabel.visible = false;
  }

  drawProgress(): void {
    var _loc3_: number = 0;
    var _loc1_: number = PetExperience.getLevelByGP(this._gp);
    var _loc2_: number = int(this._gp - PetExperience.expericence[_loc1_ - 1]);
    _loc3_ = int(PetExperience.expericence[_loc1_ >= PetExperience.MAX_LEVEL ? PetExperience.MAX_LEVEL - 1 : _loc1_] - PetExperience.expericence[_loc1_ - 1]);
    var _loc4_: number = int(this._maxGp - this._gp);
    var _loc5_: number = _loc3_ == 0 ? Number(Number(0)) : Number(Number(_loc2_ / _loc3_));
    var _loc6_: number = _loc3_ == 0 ? Number(Number(0)) : Number(Number((_loc2_ + _loc4_) / _loc3_));
    this._gpMask.width = this._gpItem.width * _loc6_;
    this._maxGpMask.width = this._maxGpItem.width * _loc5_;
    this._tipData = [_loc2_, _loc3_].join("/") + LanguageMgr.GetTranslation("ddt.petbag.petExpProgressTip", _loc4_);
    this._progressLabel.text = [_loc2_, _loc3_].join("/");
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._gpItem);
    this._gpItem = null;
    ObjectUtils.disposeObject(this._progressLabel);
    this._progressLabel = null;
    ObjectUtils.disposeObject(this._gpItem);
    this._gpItem = null;
    ObjectUtils.disposeObject(this._maxGpItem);
    this._maxGpItem = null;
    ObjectUtils.disposeObject(this._gpMask);
    this._gpMask = null;
    ObjectUtils.disposeObject(this._maxGpMask);
    this._maxGpMask = null;
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
  }

  set tipData(value: any) { super.tipData = value; }
}
$class(PetExpProgress, "petsBag.view.PetExpProgress", {
  fields(this: PetExpProgress) {
    this._gpItem ??= null;
    this._maxGpItem ??= null;
    this._gpMask ??= null;
    this._maxGpMask ??= null;
    this._gp = 0;
    this._maxGp = 100;
    this._progressLabel ??= null;
  },
  describe: "a:tipData:Object:readonly",
});
