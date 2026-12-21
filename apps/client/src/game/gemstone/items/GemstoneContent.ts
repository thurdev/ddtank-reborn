// Gerado de `gemstone/items/GemstoneContent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { GemstoneTipVO } from "../info/GemstoneTipVO";
import { GemstoneManager } from "../GemstoneManager";
import type { GemstListInfo } from "../info/GemstListInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";

export class GemstoneContent extends Component {
  declare angle: number;
  declare curExp: number;
  declare curTotalExp: number;
  declare level: number;
  declare info: GemstListInfo;
  declare _setupAngle: number;
  declare _initAngle: number;
  declare _bg: MovieClip;
  declare _content: Bitmap;
  declare _upGradeMc: MovieClip;
  declare txt: FilterFrameText;

  static _radius: number = 100;

  constructor(param1: number, param2: Point) {
    param1 |= 0;
    super();
    this.x = Math.round(param2.x + Math.cos((this._setupAngle * param1 + this._initAngle) / 180 * Math.PI) * GemstoneContent._radius);
    this.y = Math.round(param2.y - Math.sin((this._setupAngle * param1 + this._initAngle) / 180 * Math.PI) * GemstoneContent._radius);
    this.angle = this._setupAngle * param1 + this._initAngle;
    this._bg = ComponentFactory.Instance.creat("gemstone.stoneContent");
    this.addChild(this._bg);
    this._bg.x = -this._bg.width / 2;
    this._bg.y = -this._bg.height / 2;
    this.txt = ComponentFactory.Instance.creatComponentByStylename("gemstoneTxt");
    this.txt.x = -61;
    this.txt.y = -21;
    this.tipStyle = "gemstone.items.GemstoneLeftViewTip";
    this.tipDirctions = "2,7";
  }

  loadSikn(param1: string): void {
    if (this._content) {
      ObjectUtils.disposeObject(this._content);
      this._content = null;
    }
    this._content = ComponentFactory.Instance.creatBitmap(param1);
    this._content.smoothing = true;
    this._content.x = -78;
    this._content.y = -79;
    this._content.scaleX = this._content.scaleY = 0.8;
    this.addChild(this._content);
    this.addChild(this.txt);
  }

  upDataLevel(): void {
    this.txt.text = "LV" + this.info.level;
    this.updataTip();
  }

  updataTip(): void {
    var _loc1_: GemstoneTipVO = new GemstoneTipVO();
    _loc1_.level = this.info.level;
    var _loc2_: number = this.info.level < GemstoneManager.Instance.curMaxLevel ? int(this.info.level + 1) : int(0);
    switch (this.info.fightSpiritId) {
      case 100001:
        _loc1_.gemstoneType = 1;
        _loc1_.increase = GemstoneManager.Instance.redInfoList[this.info.level].attack;
        _loc1_.nextIncrease = GemstoneManager.Instance.redInfoList[_loc2_].attack;
        break;
      case 100002:
        _loc1_.gemstoneType = 2;
        _loc1_.increase = GemstoneManager.Instance.bluInfoList[this.info.level].defence;
        _loc1_.nextIncrease = GemstoneManager.Instance.bluInfoList[_loc2_].defence;
        break;
      case 100003:
        _loc1_.gemstoneType = 3;
        _loc1_.increase = GemstoneManager.Instance.greInfoList[this.info.level].agility;
        _loc1_.nextIncrease = GemstoneManager.Instance.greInfoList[_loc2_].agility;
        break;
      case 100004:
        _loc1_.gemstoneType = 4;
        _loc1_.increase = GemstoneManager.Instance.yelInfoList[this.info.level].luck;
        _loc1_.nextIncrease = GemstoneManager.Instance.yelInfoList[_loc2_].luck;
        break;
      case 100005:
        _loc1_.gemstoneType = 5;
        _loc1_.increase = GemstoneManager.Instance.purpleInfoList[this.info.level].blood;
        _loc1_.nextIncrease = GemstoneManager.Instance.purpleInfoList[_loc2_].blood;
    }
    this.tipData = _loc1_;
  }

  selAlphe(param1: number): void {
    param1 = +param1;
    this._content.alpha = param1;
  }

  dispose(): void {
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GemstoneContent, "gemstone.items.GemstoneContent", {
  fields(this: GemstoneContent) {
    this.angle ??= 0;
    this.curExp ??= 0;
    this.curTotalExp ??= 0;
    this.level ??= 0;
    this.info ??= null;
    this._setupAngle = 120;
    this._initAngle = 30;
    this._bg ??= null;
    this._content ??= null;
    this._upGradeMc ??= null;
    this.txt ??= null;
  },
  describe: "v:angle:int;v:curExp:int;v:curTotalExp:int;v:level:int;v:info:gemstone.info::GemstListInfo",
});
