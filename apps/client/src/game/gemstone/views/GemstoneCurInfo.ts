// Gerado de `gemstone/views/GemstoneCurInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class GemstoneCurInfo extends Sprite {
  declare _title1: Bitmap;
  declare _title2: Bitmap;
  declare _titleTxt1: FilterFrameText;
  declare _titleTxt2: FilterFrameText;
  declare _descriptTxt: FilterFrameText;
  declare _pdescriptTxt: FilterFrameText;
  declare _pZbdescriptTxt: FilterFrameText;
  declare _pZbZhidescriptTxt: FilterFrameText;
  declare _pZbdescriptTxt1: FilterFrameText;
  declare _pZbZhidescriptTxt1: FilterFrameText;
  declare _pdescriptTxt1: FilterFrameText;
  declare _pdescriptTxt2: FilterFrameText;
  declare _pdescriptTxt3: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this._title1 = ComponentFactory.Instance.creatBitmap("gemstone.tiao");
    this._title1.y = 137;
    this.addChild(this._title1);
    this._title2 = ComponentFactory.Instance.creatBitmap("gemstone.tiao");
    this._title2.y = 292;
    this.addChild(this._title2);
    this._titleTxt1 = ComponentFactory.Instance.creatComponentByStylename("curZhanhun");
    this._titleTxt1.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.title1");
    this._titleTxt1.y = 144;
    this.addChild(this._titleTxt1);
    this._titleTxt2 = ComponentFactory.Instance.creatComponentByStylename("curZhanhunzb");
    this._titleTxt2.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.title2");
    this._titleTxt2.y = 299;
    this.addChild(this._titleTxt2);
    this._descriptTxt = ComponentFactory.Instance.creatComponentByStylename("descriptTxt");
    this._descriptTxt.width = 160;
    this._descriptTxt.x = 10;
    this._descriptTxt.y = 7;
    this._descriptTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.descriptTxt");
    this.addChild(this._descriptTxt);
    this._pdescriptTxt1 = ComponentFactory.Instance.creatComponentByStylename("pdescriptTxt");
    this._pdescriptTxt1.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt1");
    this._pdescriptTxt1.x = 12;
    this._pdescriptTxt1.y = 178;
    this.addChild(this._pdescriptTxt1);
    this._pdescriptTxt3 = ComponentFactory.Instance.creatComponentByStylename("pdescriptTxt");
    this._pdescriptTxt3.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt3");
    this._pdescriptTxt3.x = 12;
    this._pdescriptTxt3.y = 200;
    this.addChild(this._pdescriptTxt3);
    this._pZbdescriptTxt = ComponentFactory.Instance.creatComponentByStylename("pZbdescriptTxt");
    this._pZbdescriptTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pZbdescriptTxt");
    this._pZbdescriptTxt.x = 10;
    this._pZbdescriptTxt.y = 330;
    this.addChild(this._pZbdescriptTxt);
    this._pZbdescriptTxt1 = ComponentFactory.Instance.creatComponentByStylename("pZbdescriptTxt");
    this._pZbdescriptTxt1.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pZbdescriptTxt1");
    this._pZbdescriptTxt1.x = 10;
    this._pZbdescriptTxt1.y = 360;
    this.addChild(this._pZbdescriptTxt1);
    this._pZbZhidescriptTxt1 = ComponentFactory.Instance.creatComponentByStylename("pZbZhidescriptTxt");
    this._pZbZhidescriptTxt1.x = 103;
    this._pZbZhidescriptTxt1.y = 331;
    this.addChild(this._pZbZhidescriptTxt1);
    this._pZbZhidescriptTxt = ComponentFactory.Instance.creatComponentByStylename("pZbZhidescriptTxt");
    this._pZbZhidescriptTxt.x = 103;
    this._pZbZhidescriptTxt.y = 360;
    this.addChild(this._pZbZhidescriptTxt);
  }

  update(param1: any): void {
    if (!param1) {
      this._pdescriptTxt1.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt1");
      this._pdescriptTxt3.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt3");
      this._pZbZhidescriptTxt1.text = String(0);
      this._pZbZhidescriptTxt.text = String(0);
      return;
    }
    this._pdescriptTxt1.text = String(param1.curLve);
    this._pdescriptTxt3.text = String(param1.upGrdPro);
    this._pZbZhidescriptTxt1.text = String(param1.levHe);
    this._pZbZhidescriptTxt.text = String(param1.proHe);
  }

  dispose(): void {
    if (this._title1) {
      ObjectUtils.disposeObject(this._title1);
    }
    this._title1 = null;
    if (this._title2) {
      ObjectUtils.disposeObject(this._title2);
    }
    this._title2 = null;
    if (this._titleTxt1) {
      ObjectUtils.disposeObject(this._titleTxt1);
    }
    this._titleTxt1 = null;
    if (this._titleTxt2) {
      ObjectUtils.disposeObject(this._titleTxt2);
    }
    this._titleTxt2 = null;
    if (this._descriptTxt) {
      ObjectUtils.disposeObject(this._descriptTxt);
    }
    this._descriptTxt = null;
    if (this._pdescriptTxt1) {
      ObjectUtils.disposeObject(this._pdescriptTxt1);
    }
    this._pdescriptTxt1 = null;
    if (this._pdescriptTxt2) {
      ObjectUtils.disposeObject(this._pdescriptTxt2);
    }
    this._pdescriptTxt2 = null;
    if (this._pdescriptTxt3) {
      ObjectUtils.disposeObject(this._pdescriptTxt3);
    }
    this._pdescriptTxt3 = null;
    if (this._pZbdescriptTxt) {
      ObjectUtils.disposeObject(this._pZbdescriptTxt);
    }
    this._pZbdescriptTxt = null;
    if (this._pZbdescriptTxt1) {
      ObjectUtils.disposeObject(this._pZbdescriptTxt1);
    }
    this._pZbdescriptTxt1 = null;
    if (this._pZbZhidescriptTxt1) {
      ObjectUtils.disposeObject(this._pZbZhidescriptTxt1);
    }
    this._pZbdescriptTxt1 = null;
    if (this._pZbZhidescriptTxt) {
      ObjectUtils.disposeObject(this._pZbZhidescriptTxt);
    }
    this._pZbZhidescriptTxt = null;
  }

}
$class(GemstoneCurInfo, "gemstone.views.GemstoneCurInfo", {
  implements: [Disposeable],
  fields(this: GemstoneCurInfo) {
    this._title1 ??= null;
    this._title2 ??= null;
    this._titleTxt1 ??= null;
    this._titleTxt2 ??= null;
    this._descriptTxt ??= null;
    this._pdescriptTxt ??= null;
    this._pZbdescriptTxt ??= null;
    this._pZbZhidescriptTxt ??= null;
    this._pZbdescriptTxt1 ??= null;
    this._pZbZhidescriptTxt1 ??= null;
    this._pdescriptTxt1 ??= null;
    this._pdescriptTxt2 ??= null;
    this._pdescriptTxt3 ??= null;
  },
});
