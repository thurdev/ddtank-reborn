// Gerado de `gemstone/views/GemstoneInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { FigSoulItem } from "../items/FigSoulItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GemstoneManager } from "../GemstoneManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Item } from "../items/Item";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import type { GemstoneStaticInfo } from "../info/GemstoneStaticInfo";
import type { GemstoneInfo } from "../info/GemstoneInfo";

export class GemstoneInfoView extends Frame {
  declare _stoneItemList: Item[];
  declare _kind: FilterFrameText;
  declare _effect: FilterFrameText;
  declare _titleBg1: Bitmap;
  declare _titleBg2: Bitmap;
  declare _effDesc: FilterFrameText;
  declare _zhanhunList: VBox;
  declare _loader: BaseLoader;
  declare _gInfoList: GemstoneStaticInfo[];
  declare _item1: FigSoulItem;
  declare _item2: FigSoulItem;
  declare _item3: FigSoulItem;
  declare _item4: FigSoulItem;
  declare _item5: FigSoulItem;
  declare _redUrl: string;
  declare _bulUrl: string;
  declare _greUrl: string;
  declare _yelUrl: string;
  declare _bg: Bitmap;
  declare _othersTxt: FilterFrameText;
  declare _road: FilterFrameText;
  declare _line: Bitmap;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("gemstone.rigth.view");
    this.addChild(this._bg);
    this._kind = ComponentFactory.Instance.creatComponentByStylename("zhanhunKind");
    this._kind.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.gemstoneKind");
    this.addChild(this._kind);
    this._effect = ComponentFactory.Instance.creatComponentByStylename("zhanhunUseded");
    this._effect.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.gemstoneEffect");
    this.addChild(this._effect);
    this._othersTxt = ComponentFactory.Instance.creatComponentByStylename("othersTxt");
    this._othersTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.othersTxt");
    this.addChild(this._othersTxt);
    this._road = ComponentFactory.Instance.creatComponentByStylename("zhanhunshuoming");
    this._road.x = 9;
    this._road.y = 390;
    this._road.text = LanguageMgr.GetTranslation("ddt.gemstone.obtain.road");
    this.addChild(this._road);
    this._zhanhunList = new VBox();
    this._zhanhunList.spacing = 5;
    this._zhanhunList.x = -5;
    this._zhanhunList.y = 46;
    this.addChild(this._zhanhunList);
    this._item1 = new FigSoulItem("gemstone.attck", LanguageMgr.GetTranslation("ddt.gemstone.curInfo.redGemstone"));
    this._item1.x = 25;
    this._item1.y = 40;
    this._item1.tipData = GemstoneManager.Instance.redInfoList;
    this._item1.height = 40;
    this._zhanhunList.addChild(this._item1);
    this._item2 = new FigSoulItem("gemstone.defense", LanguageMgr.GetTranslation("ddt.gemstone.curInfo.bluGemstone"));
    this._item2.x = 25;
    this._item2.y = 90;
    this._item2.tipData = GemstoneManager.Instance.bluInfoList;
    this._item2.height = 40;
    this._zhanhunList.addChild(this._item2);
    this._item3 = new FigSoulItem("gemstone.agile", LanguageMgr.GetTranslation("ddt.gemstone.curInfo.gesGemstone"));
    this._item3.x = 25;
    this._item3.y = 140;
    this._item3.tipData = GemstoneManager.Instance.greInfoList;
    this._item3.height = 40;
    this._zhanhunList.addChild(this._item3);
    this._item4 = new FigSoulItem("gemstone.lucky", LanguageMgr.GetTranslation("ddt.gemstone.curInfo.yelGemstone"));
    this._item4.x = 25;
    this._item4.y = 190;
    this._item4.tipData = GemstoneManager.Instance.yelInfoList;
    this._item4.height = 40;
    this._zhanhunList.addChild(this._item4);
    this._item5 = new FigSoulItem("gemstone.hp", LanguageMgr.GetTranslation("ddt.gemstone.curInfo.purpleGemstone"));
    this._item5.x = 25;
    this._item5.y = 190;
    this._item5.tipData = GemstoneManager.Instance.purpleInfoList;
    this._item5.height = 40;
    this._zhanhunList.addChild(this._item5);
    this._zhanhunList.arrange();
    this._line = ComponentFactory.Instance.creatBitmap("gemstone.line");
    this.addChild(this._line);
    this._effDesc = ComponentFactory.Instance.creatComponentByStylename("zhanhunshuoming");
    this._effDesc.text = LanguageMgr.GetTranslation("ddt.gemstone.obtain.effDescri");
    this.addChild(this._effDesc);
  }

  initGemstone(param1: GemstoneInfo[]): void {
  }

  dispose(): void {
    if (this._titleBg1) {
      ObjectUtils.disposeObject(this._titleBg1);
    }
    this._titleBg1 = null;
    if (this._titleBg2) {
      ObjectUtils.disposeObject(this._titleBg2);
    }
    this._titleBg2 = null;
    if (this._kind) {
      ObjectUtils.disposeObject(this._kind);
    }
    this._kind = null;
    if (this._effect) {
      ObjectUtils.disposeObject(this._effect);
    }
    this._effect = null;
    if (this._item1) {
      ObjectUtils.disposeObject(this._item1);
    }
    this._item1 = null;
    if (this._item2) {
      ObjectUtils.disposeObject(this._item2);
    }
    this._item2 = null;
    if (this._item3) {
      ObjectUtils.disposeObject(this._item3);
    }
    this._item3 = null;
    if (this._item4) {
      ObjectUtils.disposeObject(this._item4);
    }
    this._item4 = null;
    if (this._item5) {
      ObjectUtils.disposeObject(this._item5);
    }
    this._item5 = null;
    if (this._zhanhunList) {
      ObjectUtils.disposeObject(this._zhanhunList);
    }
    this._zhanhunList = null;
  }

}
$class(GemstoneInfoView, "gemstone.views.GemstoneInfoView", {
  fields(this: GemstoneInfoView) {
    this._stoneItemList ??= null;
    this._kind ??= null;
    this._effect ??= null;
    this._titleBg1 ??= null;
    this._titleBg2 ??= null;
    this._effDesc ??= null;
    this._zhanhunList ??= null;
    this._loader ??= null;
    this._gInfoList ??= null;
    this._item1 ??= null;
    this._item2 ??= null;
    this._item3 ??= null;
    this._item4 ??= null;
    this._item5 ??= null;
    this._redUrl ??= null;
    this._bulUrl ??= null;
    this._greUrl ??= null;
    this._yelUrl ??= null;
    this._bg ??= null;
    this._othersTxt ??= null;
    this._road ??= null;
    this._line ??= null;
  },
});
