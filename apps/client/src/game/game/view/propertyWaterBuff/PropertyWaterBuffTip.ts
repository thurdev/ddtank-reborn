// Gerado de `game/view/propertyWaterBuff/PropertyWaterBuffTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { BuffInfo } from "../../../ddt/data/BuffInfo";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { TimeManager } from "../../../ddt/manager/TimeManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PropertyWaterBuffTip extends Sprite {
  declare _buffInfo: BuffInfo;
  declare _bg: Image;
  declare _name: FilterFrameText;
  declare _explication: FilterFrameText;
  declare _timer: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = UICreatShortcut.creatAndAdd("game.view.propertyWaterBuffTip.bg", this);
    this._name = UICreatShortcut.creatTextAndAdd("game.view.propertyWaterBuffTip.nameTxt", "Poção de defesa nv. 1", this);
    this._explication = UICreatShortcut.creatTextAndAdd("game.view.propertyWaterBuffTip.explicationTxt", "Defesa +70", this);
    this._timer = UICreatShortcut.creatTextAndAdd("game.view.propertyWaterBuffTip.timerTxt", "Restam 50 minutos", this);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._name);
    this._name = null;
    ObjectUtils.disposeObject(this._explication);
    this._explication = null;
    ObjectUtils.disposeObject(this._timer);
    this._timer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any {
    return this._buffInfo;
  }

  set tipData(param1: any) {
    this._buffInfo = $as(param1, BuffInfo);
    this.update();
  }

  update(): void {
    var _loc1_: number = this._buffInfo.getLeftTimeByUnit(TimeManager.DAY_TICKS);
    var _loc2_: number = this._buffInfo.getLeftTimeByUnit(TimeManager.HOUR_TICKS);
    var _loc3_: number = this._buffInfo.getLeftTimeByUnit(TimeManager.Minute_TICKS);
    this._name.text = this._buffInfo.buffName;
    this._explication.text = this._buffInfo.buffItemInfo.Description;
    if (_loc1_ > 0) {
      this._timer.text = LanguageMgr.GetTranslation("game.view.propertyWaterBuff.timer", _loc1_);
    }
    else if (_loc2_ > 0) {
      this._timer.text = LanguageMgr.GetTranslation("game.view.propertyWaterBuff.timerI", _loc2_);
    }
    else if (_loc3_ > 0) {
      this._timer.text = LanguageMgr.GetTranslation("game.view.propertyWaterBuff.timerII", _loc3_);
    }
    else {
      this._timer.text = LanguageMgr.GetTranslation("game.view.propertyWaterBuff.timerIII");
      this._timer.textColor = 16711680;
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(PropertyWaterBuffTip, "game.view.propertyWaterBuff.PropertyWaterBuffTip", {
  implements: [Disposeable, ITip],
  fields(this: PropertyWaterBuffTip) {
    this._buffInfo ??= null;
    this._bg ??= null;
    this._name ??= null;
    this._explication ??= null;
    this._timer ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
