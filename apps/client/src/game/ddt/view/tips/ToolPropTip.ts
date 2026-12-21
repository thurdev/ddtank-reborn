// Gerado de `ddt/view/tips/ToolPropTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { TextField } from "@ddt/flash/text/TextField";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ToolPropInfo } from "./ToolPropInfo";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ShopManager } from "../../manager/ShopManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopItemInfo } from "../../data/goods/ShopItemInfo";

export class ToolPropTip extends BaseTip {
  declare _info: ItemTemplateInfo;
  declare _count: number;
  declare _showPrice: boolean;
  declare _showCount: boolean;
  declare _showThew: boolean;
  declare _bg: ScaleBitmapImage;
  declare context: TextField;
  declare thew_txt: FilterFrameText;
  declare gold_txt: FilterFrameText;
  declare description_txt: FilterFrameText;
  declare name_txt: FilterFrameText;
  declare _tempData: any;
  declare f: TextFormat;
  declare _container: Sprite;

  constructor() {
    super();
  }

  init(): void {
    this.name_txt = ComponentFactory.Instance.creat("core.ToolNameTxt");
    this.thew_txt = ComponentFactory.Instance.creat("core.ToolThewTxt");
    this.description_txt = ComponentFactory.Instance.creat("core.ToolDescribeTxt");
    this.gold_txt = ComponentFactory.Instance.creat("core.ToolGoldTxt");
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._container = new Sprite();
    this._container.addChild(this.thew_txt);
    this._container.addChild(this.gold_txt);
    this._container.addChild(this.description_txt);
    this._container.addChild(this.name_txt);
    super.init();
    this.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._container);
    this._container.mouseEnabled = false;
    this._container.mouseChildren = false;
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  get tipData(): any {
    return this._tempData;
  }

  set tipData(param1: any) {
    if ($is(param1, ToolPropInfo)) {
      this.visible = true;
      this.update(param1.showPrice, param1.showCount, param1.showThew, param1.valueType, param1.info, param1.count, param1.shortcutKey);
    }
    else {
      this.visible = false;
    }
    this._tempData = param1;
  }

  changeStyle(param1: ItemTemplateInfo, param2: number, param3: boolean = true): void {
    param2 |= 0;
    this.thew_txt.width = this.gold_txt.width = this.description_txt.width = this.name_txt.width = 0;
    this.thew_txt.y = this.gold_txt.y = this.description_txt.y = this.name_txt.y = 0;
    this.thew_txt.text = this.gold_txt.text = this.description_txt.text = this.name_txt.text = "";
    if (!this.context) {
      this.context = new TextField();
      this.context.width = param2 - 2;
      this.context.autoSize = TextFieldAutoSize.CENTER;
      this._container.addChild(this.context);
      this.context = new TextField();
      this.context.width = param2 - 2;
      if (param3) {
        this.context.wordWrap = true;
        this.context.autoSize = TextFieldAutoSize.LEFT;
        this.context.x = 2;
        this.context.y = 2;
      }
      else {
        this.context.wordWrap = false;
        this.context.autoSize = TextFieldAutoSize.CENTER;
        this.context.y = 4;
      }
      this._container.addChild(this.context);
    }
    this._info = param1;
    if (this._info) {
      this.context.text = this._info.Description;
    }
    this.context.setTextFormat(this.f);
    this._bg.height = 0;
    this.drawBG(param2);
  }

  update(param1: boolean, param2: boolean, param3: boolean, param4: string, param5: ItemTemplateInfo, param6: number, param7: string): void {
    param6 |= 0;
    var _loc8_: ShopItemInfo = null;
    this._showCount = param2;
    this._showPrice = param1;
    this._showThew = param3;
    this._info = param5;
    this._count = param6;
    this.name_txt.autoSize = TextFieldAutoSize.LEFT;
    if (this._showCount) {
      if (this._count > 1) {
        this.name_txt.text = String(this._info.Name) + "(" + String(this._count) + ")";
      }
      else if (this._count == -1) {
        this.name_txt.text = String(this._info.Name) + LanguageMgr.GetTranslation("tank.view.common.RoomIIPropTip.infinity");
      }
      else {
        this.name_txt.text = String(this._info.Name);
      }
    }
    else {
      this.name_txt.text = String(this._info.Name);
    }
    if (param7) {
      this.name_txt.text += " [" + param7.toLocaleUpperCase() + "]";
    }
    if (this._showThew) {
      if (param4 == ToolPropInfo.Psychic) {
        this.thew_txt.htmlText = LanguageMgr.GetTranslation("tank.view.common.RoomIIPropTip." + param4, String(this._info.Property7));
      }
      else if (param4 == ToolPropInfo.Energy) {
        this.thew_txt.htmlText = LanguageMgr.GetTranslation("tank.view.common.RoomIIPropTip." + param4, String(this._info.Property4));
      }
      else {
        this.thew_txt.text = "";
      }
      this.description_txt.y = this.thew_txt.y + this.thew_txt.height;
      this.thew_txt.visible = true;
    }
    else {
      this.thew_txt.visible = false;
      this.description_txt.y = this.thew_txt.y;
    }
    this.description_txt.autoSize = TextFieldAutoSize.NONE;
    this.description_txt.width = 150;
    this.description_txt.wordWrap = true;
    this.description_txt.autoSize = TextFieldAutoSize.LEFT;
    this.description_txt.htmlText = LanguageMgr.GetTranslation("tank.view.common.RoomIIPropTip.Description", this._info.Description);
    if (this._showPrice) {
      this.gold_txt.visible = true;
      this.gold_txt.y = this.description_txt.y + this.description_txt.height + 5;
      _loc8_ = ShopManager.Instance.getGoldShopItemByTemplateID(this._info.TemplateID);
      if (_loc8_ != null) {
        this.gold_txt.text = String(_loc8_.getItemPrice(1).goldValue) + "G";
      }
      else {
        this.gold_txt.text = "0G";
      }
    }
    else {
      this.gold_txt.visible = false;
      this.gold_txt.y = 0;
    }
    this.drawBG();
  }

  reset(): void {
    this._bg.height = 0;
    this._bg.width = 0;
  }

  drawBG(param1: number = 0): void {
    param1 |= 0;
    this.reset();
    if (param1 == 0) {
      this._bg.width = this._container.width + 10;
      this._bg.height = this._container.height + 6;
    }
    else {
      this._bg.width = param1 + 2;
      this._bg.height = this._container.height + 5;
    }
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  dispose(): void {
    if (this.context && this.context.parent) {
      this.context.parent.removeChild(this.context);
    }
    this.context = null;
    this._info = null;
    ObjectUtils.disposeObject(this.thew_txt);
    this.thew_txt = null;
    ObjectUtils.disposeObject(this.gold_txt);
    this.gold_txt = null;
    ObjectUtils.disposeObject(this.description_txt);
    this.description_txt = null;
    ObjectUtils.disposeObject(this.name_txt);
    this.name_txt = null;
    ObjectUtils.disposeObject(this);
  }

}
$class(ToolPropTip, "ddt.view.tips.ToolPropTip", {
  fields(this: ToolPropTip) {
    this._info ??= null;
    this._count = 0;
    this._showPrice ??= false;
    this._showCount ??= false;
    this._showThew ??= false;
    this._bg ??= null;
    this.context ??= null;
    this.thew_txt ??= null;
    this.gold_txt ??= null;
    this.description_txt ??= null;
    this.name_txt ??= null;
    this._tempData ??= null;
    this.f ??= null;
    this._container ??= null;
    this.f = new TextFormat(null, 13, 16777215);
  },
  describe: "a:tipData:Object:readwrite",
});
