// Gerado de `store/view/shortcutBuy/ShortcutBuyCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { ShineObject } from "../../../ddt/command/ShineObject";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { EquipType } from "../../../ddt/data/EquipType";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class ShortcutBuyCell extends BaseCell {
  declare _selected: boolean;
  declare _mcBg: ScaleFrameImage;
  declare _nameArr: any[];
  declare _shiner: ShineObject;
  declare _itemInfo: ItemTemplateInfo;

  constructor(param1: ItemTemplateInfo) {
    var _loc2_: Sprite = new Sprite();
    _loc2_.addChild(ComponentFactory.Instance.creatBitmap("asset.store.EquipCellBG"));
    super(_loc2_);
    this.tipDirctions = "7,0";
    this._itemInfo = param1;
    this.initII();
  }

  initII(): void {
    var _loc2_: string = null;
    var _loc3_: number = 0;
    this._mcBg = ComponentFactory.Instance.creatComponentByStylename("store.StoreShortcutCellBg");
    this._mcBg.visible = false;
    this._mcBg.setFrame(1);
    this.addChildAt(this._mcBg, 0);
    this._shiner = new ShineObject(ComponentFactory.Instance.creat("asset.store.cellShine"));
    this._shiner.mouseChildren = this._shiner.mouseEnabled = this._shiner.visible = false;
    this.addChildAt(this._shiner, 1);
    var _loc1_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("store.ShortCutTxt");
    _loc1_.mouseEnabled = false;
    if (EquipType.isComposeStone(this._itemInfo)) {
      _loc1_.text = LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.Stone" + this._itemInfo.Property3);
    }
    else {
      _loc2_ = "";
      _loc3_ = 0;
      while (_loc3_ < this._nameArr.length) {
        if (this._itemInfo.Name.indexOf(this._nameArr[_loc3_]) > 0) {
          _loc2_ = this._nameArr[_loc3_];
          break;
        }
        _loc3_++;
      }
      _loc1_.text = _loc2_;
    }
    this.addChild(_loc1_);
    if (_loc1_.text == "") {
      this._mcBg.x = -3;
      this._mcBg.y = -3;
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    if (this._selected) {
      this._mcBg.setFrame(2);
    }
    else {
      this._mcBg.setFrame(1);
    }
  }

  startShine(): void {
    this._shiner.visible = true;
    this._shiner.shine();
  }

  stopShine(): void {
    this._shiner.stopShine();
    this._shiner.visible = false;
  }

  showBg(): void {
    this._mcBg.visible = true;
  }

  hideBg(): void {
    this._mcBg.visible = false;
  }

  dispose(): void {
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
    }
    this._shiner = null;
    if (this._mcBg) {
      ObjectUtils.disposeObject(this._mcBg);
    }
    this._mcBg = null;
    this._itemInfo = null;
    this._nameArr = null;
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
  }

}
$class(ShortcutBuyCell, "store.view.shortcutBuy.ShortcutBuyCell", {
  fields(this: ShortcutBuyCell) {
    this._selected = false;
    this._mcBg ??= null;
    this._nameArr ??= null;
    this._shiner ??= null;
    this._itemInfo ??= null;
    this._nameArr = [LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.lingju"), LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.jiezi"), LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.shouzhuo"), LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.baozhu"), LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.zhuque"), LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.xuanwu"), LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.qinglong"), LanguageMgr.GetTranslation("store.view.ShortcutBuyCell.baihu")];
  },
  describe: "a:selected:Boolean:readwrite",
});
