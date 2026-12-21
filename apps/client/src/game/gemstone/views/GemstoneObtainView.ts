// Gerado de `gemstone/views/GemstoneObtainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { PersonalInfoCell } from "../../bagAndInfo/cell/PersonalInfoCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class GemstoneObtainView extends Frame {
  declare _buyBtn: SimpleBitmapButton;
  declare _pic: Bitmap;
  declare _figGetTxt: FilterFrameText;
  declare _shopTxt: FilterFrameText;
  declare _othersTxt: FilterFrameText;
  declare _inputTxt1: FilterFrameText;
  declare _inputTxt2: FilterFrameText;
  declare _killBoss: FilterFrameText;
  declare _effect: FilterFrameText;
  declare _road: FilterFrameText;
  declare _effDescri: FilterFrameText;
  declare _bg: Bitmap;
  declare _numBg1: Bitmap;
  declare _numBg2: Bitmap;
  declare _line: Bitmap;
  declare price: number;
  declare icon: Bitmap;
  declare item: PersonalInfoCell;
  declare _goodsNumTxt: FilterFrameText;
  declare _priceTxt: FilterFrameText;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("gemstone.rightr");
    this.addChild(this._bg);
    this._numBg1 = ComponentFactory.Instance.creatBitmap("gemstone.num");
    this._numBg1.x = 85;
    this._numBg1.y = 87;
    this.addChild(this._numBg1);
    this._numBg2 = ComponentFactory.Instance.creatBitmap("gemstone.num");
    this._numBg2.x = 85;
    this._numBg2.y = 118;
    this.addChild(this._numBg2);
    this._line = ComponentFactory.Instance.creatBitmap("gemstone.line");
    this.addChild(this._line);
    this._figGetTxt = ComponentFactory.Instance.creatComponentByStylename("zhanhunTxt");
    this._figGetTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.figGetTxt");
    this.addChild(this._figGetTxt);
    this._shopTxt = ComponentFactory.Instance.creatComponentByStylename("gemstoneShopTxt");
    this._shopTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.shopTxt");
    this.addChild(this._shopTxt);
    this._othersTxt = ComponentFactory.Instance.creatComponentByStylename("othersTxt");
    this._othersTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.othersTxt");
    this.addChild(this._othersTxt);
    this._goodsNumTxt = ComponentFactory.Instance.creatComponentByStylename("gemstone.num");
    this._goodsNumTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.obtain.num");
    this.addChild(this._goodsNumTxt);
    this._priceTxt = ComponentFactory.Instance.creatComponentByStylename("gemstone.liquan");
    this._priceTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.obtain.lijuan");
    this.addChild(this._priceTxt);
    this._road = ComponentFactory.Instance.creatComponentByStylename("zhanhunshuoming");
    this._road.x = 9;
    this._road.y = 250;
    this._road.text = LanguageMgr.GetTranslation("ddt.gemstone.obtain.road");
    this.addChild(this._road);
    this._effect = ComponentFactory.Instance.creatComponentByStylename("zhanhunUsed");
    this._effect.text = LanguageMgr.GetTranslation("ddt.gemstone.obtain.effect");
    this._effect.y = 315;
    this._effect.x = 9;
    this.addChild(this._effect);
    this._effDescri = ComponentFactory.Instance.creatComponentByStylename("zhanhunshuoming");
    this._effDescri.x = 9;
    this._effDescri.y = 344;
    this._effDescri.width = 280;
    this._effDescri.text = LanguageMgr.GetTranslation("ddt.gemstone.obtain.effectdescrip2");
    this.addChild(this._effDescri);
    this._pic = ComponentFactory.Instance.creatBitmap("gemstone.goodscontent");
    this.addChild(this._pic);
    this.item = new PersonalInfoCell();
    this.item.info = ItemManager.Instance.getTemplateById(100100);
    this.price = ShopManager.Instance.getShopItemByGoodsID(10010001).AValue1;
    this.item.x = 25;
    this.item.y = 93;
    this.addChild(this.item);
    this._inputTxt1 = ComponentFactory.Instance.creatComponentByStylename("gemstone.numinput");
    this._inputTxt1.addEventListener(Event.CHANGE, $m(this, "inputChangeHander"));
    this._inputTxt1.restrict = "0-9";
    this._inputTxt1.text = "10";
    this.addChild(this._inputTxt1);
    this._inputTxt2 = ComponentFactory.Instance.creatComponentByStylename("gemstone.liquanNum");
    this._inputTxt2.addEventListener(Event.CHANGE, $m(this, "inputChangeHander"));
    this._inputTxt2.text = String(this.price * int(this._inputTxt1.text));
    this.addChild(this._inputTxt2);
    this._buyBtn = ComponentFactory.Instance.creatComponentByStylename("buyButton");
    this.addChild(this._buyBtn);
    this._buyBtn.addEventListener(MouseEvent.CLICK, $m(this, "saleClickHander"));
  }

  inputChangeHander(param1: Event): void {
    if (int(this._inputTxt1.text) > 50) {
      this._inputTxt1.text = "50";
    }
    else if (this._inputTxt1.text == "" || int(this._inputTxt1.text) <= 0) {
      this._inputTxt1.text = "1";
    }
    this._inputTxt2.text = String(int(this._inputTxt1.text) * this.price);
  }

  saleClickHander(param1: MouseEvent): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: any[] = new Array();
    var _loc3_: any[] = new Array();
    var _loc4_: any[] = new Array();
    var _loc5_: any[] = new Array();
    var _loc6_: any[] = new Array();
    var _loc7_: any[] = [];
    var _loc8_: number = int(this._inputTxt1.text);
    var _loc9_: number = 0;
    while (_loc9_ < int(this._inputTxt1.text)) {
      _loc2_.push(10010001);
      _loc3_.push(1);
      _loc4_.push("");
      _loc5_.push("");
      _loc6_.push("");
      _loc7_.push(1);
      _loc9_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc2_, _loc3_, _loc4_, _loc6_, _loc5_, null, 0, _loc7_);
  }

  dispose(): void {
    this._buyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "saleClickHander"));
    if (this._buyBtn) {
      ObjectUtils.disposeObject(this._buyBtn);
    }
    this._buyBtn = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._numBg1) {
      ObjectUtils.disposeObject(this._numBg1);
    }
    this._numBg1 = null;
    if (this._numBg2) {
      ObjectUtils.disposeObject(this._numBg2);
    }
    this._numBg2 = null;
    if (this._line) {
      ObjectUtils.disposeObject(this._line);
    }
    this._line = null;
    if (this._figGetTxt) {
      ObjectUtils.disposeObject(this._figGetTxt);
    }
    this._figGetTxt = null;
    if (this._shopTxt) {
      ObjectUtils.disposeObject(this._shopTxt);
    }
    this._shopTxt = null;
    if (this._othersTxt) {
      ObjectUtils.disposeObject(this._othersTxt);
    }
    this._othersTxt = null;
    if (this._inputTxt1) {
      ObjectUtils.disposeObject(this._inputTxt1);
    }
    this._inputTxt1 = null;
    if (this._inputTxt2) {
      ObjectUtils.disposeObject(this._inputTxt2);
    }
    this._inputTxt2 = null;
    if (this._road) {
      ObjectUtils.disposeObject(this._road);
    }
    this._road = null;
    if (this._effect) {
      ObjectUtils.disposeObject(this._effect);
    }
    this._effect = null;
    if (this._effDescri) {
      ObjectUtils.disposeObject(this._effDescri);
    }
    this._effDescri = null;
    if (this._pic) {
      ObjectUtils.disposeObject(this._pic);
    }
    this._pic = null;
    if (this._inputTxt2) {
      ObjectUtils.disposeObject(this._inputTxt2);
    }
    this._inputTxt2 = null;
  }

}
$class(GemstoneObtainView, "gemstone.views.GemstoneObtainView", {
  fields(this: GemstoneObtainView) {
    this._buyBtn ??= null;
    this._pic ??= null;
    this._figGetTxt ??= null;
    this._shopTxt ??= null;
    this._othersTxt ??= null;
    this._inputTxt1 ??= null;
    this._inputTxt2 ??= null;
    this._killBoss ??= null;
    this._effect ??= null;
    this._road ??= null;
    this._effDescri ??= null;
    this._bg ??= null;
    this._numBg1 ??= null;
    this._numBg2 ??= null;
    this._line ??= null;
    this.price ??= 0;
    this.icon ??= null;
    this.item ??= null;
    this._goodsNumTxt ??= null;
    this._priceTxt ??= null;
  },
});
