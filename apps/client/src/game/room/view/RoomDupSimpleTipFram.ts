// Gerado de `room/view/RoomDupSimpleTipFram.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class RoomDupSimpleTipFram extends BaseAlerFrame {
  declare _view: Sprite;
  declare _bg: Bitmap;
  declare _dupTip: FilterFrameText;
  declare _newEnemy: FilterFrameText;
  declare _boguBoss: FilterFrameText;
  declare _moreGoods: FilterFrameText;
  declare _goodsI: FilterFrameText;
  declare _goodsII: FilterFrameText;
  declare _goodsIII: FilterFrameText;
  declare _goodsIV: FilterFrameText;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._view = new Sprite();
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.view.BoGuTipAsset");
    this._dupTip = ComponentFactory.Instance.creatComponentByStylename("room.BoGuTip");
    this._boguBoss = ComponentFactory.Instance.creatComponentByStylename("room.BoGuBoss");
    this._newEnemy = ComponentFactory.Instance.creatComponentByStylename("room.BoGuNewEnemy");
    this._moreGoods = ComponentFactory.Instance.creatComponentByStylename("room.BoGuMoreGoods");
    this._goodsI = ComponentFactory.Instance.creatComponentByStylename("room.BoGuGoodsI");
    this._goodsII = ComponentFactory.Instance.creatComponentByStylename("room.BoGuGoodsII");
    this._goodsIII = ComponentFactory.Instance.creatComponentByStylename("room.BoGuGoodsIII");
    this._goodsIV = ComponentFactory.Instance.creatComponentByStylename("room.BoGuGoodsIV");
    this._dupTip.text = LanguageMgr.GetTranslation("ddt.room.boguTip");
    this._newEnemy.text = LanguageMgr.GetTranslation("ddt.room.boguNewEnemy");
    this._boguBoss.text = LanguageMgr.GetTranslation("ddt.room.boguBoss");
    this._moreGoods.text = LanguageMgr.GetTranslation("ddt.room.boguMoreGoods");
    this._goodsI.text = LanguageMgr.GetTranslation("ddt.room.boguGoods1");
    this._goodsII.text = LanguageMgr.GetTranslation("ddt.room.boguGoods2");
    this._goodsIII.text = LanguageMgr.GetTranslation("ddt.room.boguGoods3");
    this._goodsIV.text = LanguageMgr.GetTranslation("ddt.room.boguGoods4");
    this._view.addChild(this._bg);
    this._view.addChild(this._dupTip);
    this._view.addChild(this._newEnemy);
    this._view.addChild(this._boguBoss);
    this._view.addChild(this._moreGoods);
    this._view.addChild(this._goodsI);
    this._view.addChild(this._goodsII);
    this._view.addChild(this._goodsIII);
    this._view.addChild(this._goodsIV);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  show(): void {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    _loc1_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc1_.data = this._view;
    _loc1_.showCancel = false;
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this.addToContent(this._view);
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    super.dispose();
    this._view = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomDupSimpleTipFram, "room.view.RoomDupSimpleTipFram", {
  fields(this: RoomDupSimpleTipFram) {
    this._view ??= null;
    this._bg ??= null;
    this._dupTip ??= null;
    this._newEnemy ??= null;
    this._boguBoss ??= null;
    this._moreGoods ??= null;
    this._goodsI ??= null;
    this._goodsII ??= null;
    this._goodsIII ??= null;
    this._goodsIV ??= null;
  },
});
