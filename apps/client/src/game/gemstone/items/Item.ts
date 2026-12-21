// Gerado de `gemstone/items/Item.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { PersonalInfoCell } from "../../bagAndInfo/cell/PersonalInfoCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GemstoneInfo } from "../info/GemstoneInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { GemstListInfo } from "../info/GemstListInfo";

export class Item extends Sprite {
  declare _bg: Bitmap;
  declare _icon: PersonalInfoCell;
  declare list: GemstoneInfo[];

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatBitmap("gemstone.bigCil");
    this.addChild(this._bg);
    this._icon = new PersonalInfoCell();
    this._icon.x = 39;
    this._icon.y = 39;
    this.addChild(this._icon);
  }

  upDataIcon(param1: ItemTemplateInfo): void {
    if (!param1) {
      ObjectUtils.disposeObject(this._icon);
      this._icon = null;
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.gemstone.curInfo.noeq"));
      return;
    }
    if (!this._icon) {
      this._icon = new PersonalInfoCell();
      this._icon.x = 39;
      this._icon.y = 39;
      this.addChild(this._icon);
    }
    this._icon.info = param1;
  }

  updataInfo(param1: GemstListInfo[]): void {
    if (this._icon) {
      ($as(this._icon.info, InventoryItemInfo)).gemstoneList = param1;
    }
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
$class(Item, "gemstone.items.Item", {
  fields(this: Item) {
    this._bg ??= null;
    this._icon ??= null;
    this.list ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<gemstone.info::GemstoneInfo>",
});
