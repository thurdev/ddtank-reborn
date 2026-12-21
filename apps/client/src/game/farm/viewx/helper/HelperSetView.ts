// Gerado de `farm/viewx/helper/HelperSetView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SeedSelect } from "./SeedSelect";
import { FertilizerSelect } from "./FertilizerSelect";
import { ShopItemCell } from "../../../shop/view/ShopItemCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { ShopType } from "../../../ddt/data/ShopType";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SelectComposeItemEvent } from "../../view/compose/event/SelectComposeItemEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { FarmModelController } from "../../FarmModelController";
import { EquipType } from "../../../ddt/data/EquipType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Point } from "@ddt/flash/geom/Point";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { HelperBuyAlertFrame } from "./HelperBuyAlertFrame";
import type { FarmShopView } from "../shop/FarmShopView";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";

export class HelperSetView extends Frame {
  declare _titleBg: Bitmap;
  declare _titleTxt: FilterFrameText;
  declare _btmBg: ScaleBitmapImage;
  declare _ResetBtn: TextButton;
  declare _okBtn: TextButton;
  declare _Bg: ScaleBitmapImage;
  declare _SetBg: Scale9CornerImage;
  declare _SetBg1: Scale9CornerImage;
  declare _AddBtn: BaseButton;
  declare _AddBtn1: BaseButton;
  declare _MinusBtn: BaseButton;
  declare _MinusBtn1: BaseButton;
  declare _SetInputBg: Scale9CornerImage;
  declare _SetInputBg1: Scale9CornerImage;
  declare _setNumTxt: TextInput;
  declare _setNumTxt1: TextInput;
  declare _setNum: number;
  declare _setFertilizerNum: number;
  declare _NumerTxt: FilterFrameText;
  declare _NumerTxt1: FilterFrameText;
  declare _seedBtn: BaseButton;
  declare _FertilizerBtn: BaseButton;
  declare _seedSetBg: Bitmap;
  declare _fertilizerSetBg: Bitmap;
  declare _seedList: SeedSelect;
  declare _fertilizerList: FertilizerSelect;
  declare _result: ShopItemCell;
  declare _fertiliresult: ShopItemCell;
  declare _helperSetViewSelectResult: Function;
  declare _buyFrame: HelperBuyAlertFrame;
  declare seednum: number;
  declare manure: number;
  declare _farmShop: FarmShopView;
  declare _findNumState: Function;

  static readonly MaxNum: number = 50;

  constructor() {
    super();
    this.initView();
    this.addEvent();
    this.escEnable = true;
  }

  initView(): void {
    this._titleBg = ComponentFactory.Instance.creatBitmap("assets.farm.titleSmall");
    this.addToContent(this._titleBg);
    PositionUtils.setPos(this._titleBg, "farm.helperSettilte.Pos");
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.farmShopPayPnlTitle");
    this._titleTxt.text = LanguageMgr.GetTranslation("ddt.farm.hepper.help.Set");
    this.addToContent(this._titleTxt);
    PositionUtils.setPos(this._titleTxt, "farm.helperSettilteTxt.Pos");
    this._btmBg = ComponentFactory.Instance.creatComponentByStylename("asset.farmheler.btmBimap");
    this.addToContent(this._btmBg);
    this._ResetBtn = ComponentFactory.Instance.creatComponentByStylename("farm.helper.ResetBtn");
    this._ResetBtn.text = LanguageMgr.GetTranslation("ddt.farm.hepper.help.Reset");
    this.addToContent(this._ResetBtn);
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("farm.helper.okBtn");
    this._okBtn.text = LanguageMgr.GetTranslation("shop.PresentFrame.OkBtnText");
    this.addToContent(this._okBtn);
    this._Bg = ComponentFactory.Instance.creatComponentByStylename("asset.HelperSet.bg");
    this.addToContent(this._Bg);
    this._SetBg = ComponentFactory.Instance.creatComponentByStylename("asset.HelperSet.bgI");
    this.addToContent(this._SetBg);
    this._SetBg1 = ComponentFactory.Instance.creatComponentByStylename("asset.HelperSet.bgII");
    this.addToContent(this._SetBg1);
    this._AddBtn = ComponentFactory.Instance.creatComponentByStylename("helperSet.NumberAddBtn");
    this.addToContent(this._AddBtn);
    this._AddBtn1 = ComponentFactory.Instance.creatComponentByStylename("helperSet.NumberAddBtn");
    this.addToContent(this._AddBtn1);
    PositionUtils.setPos(this._AddBtn1, "farm.helperSetAddbtn.Pos");
    this._MinusBtn = ComponentFactory.Instance.creatComponentByStylename("helperSet.NumberMinuesBtn");
    this.addToContent(this._MinusBtn);
    this._MinusBtn1 = ComponentFactory.Instance.creatComponentByStylename("helperSet.NumberMinuesBtn");
    this.addToContent(this._MinusBtn1);
    PositionUtils.setPos(this._MinusBtn1, "farm.helperSetMinues.Pos");
    this._SetInputBg = ComponentFactory.Instance.creatComponentByStylename("farm.helper.SetInputBg");
    this.addToContent(this._SetInputBg);
    this._SetInputBg1 = ComponentFactory.Instance.creatComponentByStylename("farm.helper.SetInputBg");
    this.addToContent(this._SetInputBg1);
    PositionUtils.setPos(this._SetInputBg1, "farm.helper.SetInputBg.Pos");
    this._setNumTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.SetNumInput");
    this.addToContent(this._setNumTxt);
    this._setNumTxt.textField.restrict = "0-9";
    this._setNumTxt1 = ComponentFactory.Instance.creatComponentByStylename("farm.text.SetNumInput");
    this.addToContent(this._setNumTxt1);
    PositionUtils.setPos(this._setNumTxt1, "farm.helper.SetInputTxt.Pos");
    this._setNumTxt1.textField.restrict = "0-9";
    this._setNum = 0;
    this._setFertilizerNum = 0;
    this._NumerTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.NumText");
    this._NumerTxt1 = ComponentFactory.Instance.creatComponentByStylename("farm.text.NumText");
    this._NumerTxt.text = this._NumerTxt1.text = LanguageMgr.GetTranslation("tank.view.bagII.BreakGoodsView.num");
    PositionUtils.setPos(this._NumerTxt1, "farm.helper.NumberTxt.Pos");
    this.addToContent(this._NumerTxt);
    this.addToContent(this._NumerTxt1);
    this._seedBtn = ComponentFactory.Instance.creatComponentByStylename("helperSet.SeedBtn");
    this.addToContent(this._seedBtn);
    this._FertilizerBtn = ComponentFactory.Instance.creatComponentByStylename("helperSet.FertilizerBtn");
    this.addToContent(this._FertilizerBtn);
    this._seedSetBg = ComponentFactory.Instance.creatBitmap("asset.farmHelper.SetBg1");
    this._fertilizerSetBg = ComponentFactory.Instance.creatBitmap("asset.farmHelper.SetBg");
    this._seedList = new SeedSelect();
    this._fertilizerList = new FertilizerSelect();
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 50, 50);
    _loc1_.graphics.endFill();
    var _loc2_: Sprite = new Sprite();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, 50, 50);
    _loc2_.graphics.endFill();
    this._result = new ShopItemCell(_loc1_, null, false, true);
    this._result.cellSize = 50;
    PositionUtils.setPos(this._result, "farm.helper.cellPos");
    this._seedBtn.addChild(this._result);
    this._seedBtn.mouseChildren = true;
    this._fertiliresult = new ShopItemCell(_loc2_);
    this._fertiliresult.cellSize = 50;
    PositionUtils.setPos(this._fertiliresult, "farm.helper.cellPos");
    this._FertilizerBtn.addChild(this._fertiliresult);
    this._FertilizerBtn.mouseChildren = true;
  }

  set helperSetViewSelectResult(param1: Function) {
    this._helperSetViewSelectResult = param1;
  }

  update(param1: FilterFrameText, param2: FilterFrameText, param3: FilterFrameText, param4: FilterFrameText): void {
    var _loc13_: ShopItemInfo = null;
    var _loc14_: ShopItemInfo = null;
    var _loc5_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_SEED_TYPE);
    var _loc6_: Dictionary = new Dictionary();
    var _loc7_: Dictionary = new Dictionary();
    var _loc8_: number = 0;
    while (_loc8_ < _loc5_.length) {
      _loc13_ = _loc5_[_loc8_];
      _loc6_.set(_loc13_.TemplateInfo.Name, _loc13_.TemplateInfo.TemplateID);
      _loc8_++;
    }
    var _loc9_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_MANURE_TYPE);
    var _loc10_: number = 0;
    while (_loc10_ < _loc9_.length) {
      _loc14_ = _loc9_[_loc10_];
      _loc7_.set(_loc14_.TemplateInfo.Name, _loc14_.TemplateInfo.TemplateID);
      _loc10_++;
    }
    var _loc11_: number = int(_loc6_.get(param1.text));
    var _loc12_: number = int(_loc7_.get(param3.text));
    this._result.info = ItemManager.Instance.getTemplateById(_loc11_);
    this._fertiliresult.info = ItemManager.Instance.getTemplateById(_loc12_);
    if (this._result.info == null) {
      this._AddBtn.enable = false;
      this._MinusBtn.enable = false;
    }
    else {
      this._AddBtn.enable = true;
      this._MinusBtn.enable = true;
    }
    if (this._fertiliresult.info == null) {
      this._AddBtn1.enable = false;
      this._MinusBtn1.enable = false;
    }
    else {
      this._AddBtn1.enable = true;
      this._MinusBtn1.enable = true;
    }
    this._setNumTxt.text = param2.text;
    this._setNum = int(param2.text);
    this._setNumTxt1.text = param4.text;
    this._setFertilizerNum = int(param4.text);
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameHandler"));
    this._AddBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._AddBtn1.addEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._MinusBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._MinusBtn1.addEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._setNumTxt.addEventListener(Event.CHANGE, $m(this, "__txtchange"));
    this._setNumTxt1.addEventListener(Event.CHANGE, $m(this, "__txtchange1"));
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._ResetBtn.addEventListener(MouseEvent.CLICK, $m(this, "__resetHandler"));
    this._seedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__seedHandler"));
    this._FertilizerBtn.addEventListener(MouseEvent.CLICK, $m(this, "__fertiliHandler"));
    this._seedList.addEventListener(SelectComposeItemEvent.SELECT_SEED, $m(this, "__setseed"));
    this._fertilizerList.addEventListener(SelectComposeItemEvent.SELECT_FERTILIZER, $m(this, "__setfertilizer"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameHandler"));
    this._AddBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._AddBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._MinusBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._MinusBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__selectNum"));
    this._setNumTxt.removeEventListener(Event.CHANGE, $m(this, "__txtchange"));
    this._setNumTxt1.removeEventListener(Event.CHANGE, $m(this, "__txtchange1"));
    this._ResetBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__resetHandler"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._seedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__seedHandler"));
    this._FertilizerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__fertiliHandler"));
    this._seedList.removeEventListener(SelectComposeItemEvent.SELECT_SEED, $m(this, "__setseed"));
    this._fertilizerList.removeEventListener(SelectComposeItemEvent.SELECT_FERTILIZER, $m(this, "__setfertilizer"));
  }

  __txtchange(param1: Event): void {
    this._setNum = int(parseInt(this._setNumTxt.text));
    this.checkInput();
  }

  __txtchange1(param1: Event): void {
    this._setFertilizerNum = int(parseInt(this._setNumTxt1.text));
    this.checkInputOne();
  }

  __selectNum(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._AddBtn:
        ++this._setNum;
        this.checkInput();
        break;
      case this._AddBtn1:
        ++this._setFertilizerNum;
        this.checkInputOne();
        break;
      case this._MinusBtn:
        if (this._setNum < 1) {
          this._setNum == 1;
        }
        else {
          --this._setNum;
        }
        this.checkInput();
        break;
      case this._MinusBtn1:
        if (this._setFertilizerNum < 1) {
          this._setFertilizerNum == 1;
        }
        else {
          --this._setFertilizerNum;
        }
        this.checkInputOne();
    }
  }

  __resetHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._setNumTxt.text = "0";
    this._setNumTxt1.text = "0";
    this._setNum = 0;
    this._setFertilizerNum = 0;
    if (this._result.info) {
      this._result.info = ItemManager.Instance.getTemplateById(0);
    }
    if (this._fertiliresult.info) {
      this._fertiliresult.info = ItemManager.Instance.getTemplateById(0);
    }
    this._AddBtn.enable = false;
    this._AddBtn1.enable = false;
    this._MinusBtn.enable = false;
    this._MinusBtn1.enable = false;
  }

  __okHandler(param1: MouseEvent): void {
    var _loc7_: any = null;
    var _loc8_: any = null;
    SoundManager.instance.play("008");
    this.seednum = int(this._setNumTxt.text);
    this.manure = int(this._setNumTxt1.text);
    var _loc2_: boolean = false;
    var _loc3_: boolean = false;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    if (this._result.info) {
      _loc4_ = FarmModelController.instance.model.findItemInfo(EquipType.SEED, this._result.info.TemplateID);
    }
    if (this._fertiliresult.info) {
      _loc5_ = FarmModelController.instance.model.findItemInfo(EquipType.MANURE, this._fertiliresult.info.TemplateID);
    }
    if (_loc4_) {
      if (_loc4_.CategoryID == EquipType.SEED && _loc4_.Count < this.seednum) {
        this.buyAlert();
        return;
      }
      if (this.seednum == 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helper.SetTxt3"));
        return;
      }
    }
    if (_loc4_ == null && this.seednum > 0) {
      this.buyAlert();
      return;
    }
    if (_loc5_ == null && this.manure > 0) {
      this.buyAlert();
      return;
    }
    if (_loc5_) {
      if (_loc5_.CategoryID == EquipType.MANURE && _loc5_.Count < this.manure) {
        this.buyAlert();
        return;
      }
      if (this.manure == 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farm.helper.SetTxt4"));
        return;
      }
    }
    var _loc6_: any = new Object();
    if (this._result.info) {
      _loc2_ = true;
      _loc6_.seedId = this._result.info.TemplateID;
      _loc6_.seedNum = this.seednum;
    }
    if (this._fertiliresult.info) {
      _loc3_ = true;
      _loc6_.manureId = this._fertiliresult.info.TemplateID;
      _loc6_.manureNum = this.manure;
    }
    _loc6_.isSeed = _loc2_;
    _loc6_.isManure = _loc3_;
    if (this._findNumState != null) {
      _loc7_ = _loc6_.seedId;
      if (!_loc7_) {
        _loc7_ = 0;
      }
      _loc8_ = _loc6_.manureId;
      if (!_loc8_) {
        _loc8_ = 0;
      }
      if (this._findNumState.call(this, _loc7_, _loc8_) > 0) {
        this.buyAlert();
        return;
      }
    }
    if (this._helperSetViewSelectResult != null) {
      this._helperSetViewSelectResult.call(this, _loc6_);
    }
    this.dispose();
  }

  buyAlert(): void {
    this._buyFrame = ComponentFactory.Instance.creatComponentByStylename("farm.HelperBuyAlertFrame.confirmBuy");
    LayerManager.Instance.addToLayer(this._buyFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._buyFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__onBuyResponse"));
  }

  __onBuyResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._buyFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onBuyResponse"));
    this._buyFrame.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this._farmShop = ComponentFactory.Instance.creatComponentByStylename("farm.farmShopView.shop");
      this._farmShop.addEventListener(FrameEvent.RESPONSE, $m(this, "__closeFarmShop"));
      this._farmShop.show();
      this._buyFrame.dispose();
    }
  }

  __closeFarmShop(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._farmShop.removeEventListener(FrameEvent.RESPONSE, $m(this, "__closeFarmShop"));
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        ObjectUtils.disposeObject(this._farmShop);
        this._farmShop = null;
    }
  }

  get getTxtNum1(): number {
    return this.seednum;
  }

  get getTxtNum2(): number {
    return this.manure;
  }

  get getTxtId1(): number {
    var _loc1_: number = 0;
    if (this._result && this._result.info) {
      _loc1_ = this._result.info.TemplateID;
    }
    return _loc1_;
  }

  get getTxtId2(): number {
    var _loc1_: number = 0;
    if (this._fertiliresult && this._fertiliresult.info) {
      _loc1_ = this._fertiliresult.info.TemplateID;
    }
    return _loc1_;
  }

  checkInput(): void {
    if (this._setNum < 1) {
      this._setNum = 0;
    }
    else if (this._setNum > HelperSetView.MaxNum) {
      this._setNum = HelperSetView.MaxNum;
    }
    this._setNumTxt.text = this._setNum.toString();
  }

  checkInputOne(): void {
    if (this._setFertilizerNum < 1) {
      this._setFertilizerNum = 0;
    }
    else if (this._setFertilizerNum > HelperSetView.MaxNum) {
      this._setFertilizerNum = HelperSetView.MaxNum;
    }
    this._setNumTxt1.text = this._setFertilizerNum.toString();
  }

  __frameHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
    }
  }

  __seedHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: Point = this._seedBtn.localToGlobal(new Point(-100, -60));
    this._seedList.x = _loc2_.x;
    this._seedList.y = _loc2_.y;
    this._seedList.setVisible = true;
  }

  __fertiliHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: Point = this._FertilizerBtn.localToGlobal(new Point(-100, 60));
    this._fertilizerList.x = _loc2_.x;
    this._fertilizerList.y = _loc2_.y;
    this._fertilizerList.setVisible = true;
  }

  __setseed(param1: SelectComposeItemEvent): void {
    var _loc2_: number = int(param1.data.id);
    this._result.info = ItemManager.Instance.getTemplateById(_loc2_);
    this._AddBtn.enable = true;
    this._MinusBtn.enable = true;
  }

  __setfertilizer(param1: SelectComposeItemEvent): void {
    var _loc2_: number = int(param1.data.id);
    this._fertiliresult.info = ItemManager.Instance.getTemplateById(_loc2_);
    this._AddBtn1.enable = true;
    this._MinusBtn1.enable = true;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  set findNumState(param1: Function) {
    this._findNumState = param1;
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    if (this._titleBg) {
      ObjectUtils.disposeObject(this._titleBg);
      this._titleBg = null;
    }
    if (this._SetBg) {
      ObjectUtils.disposeObject(this._SetBg);
      this._SetBg = null;
    }
    if (this._SetBg1) {
      ObjectUtils.disposeObject(this._SetBg1);
      this._SetBg1 = null;
    }
    if (this._AddBtn) {
      ObjectUtils.disposeObject(this._AddBtn);
      this._AddBtn = null;
    }
    if (this._AddBtn1) {
      ObjectUtils.disposeObject(this._AddBtn1);
      this._AddBtn1 = null;
    }
    if (this._MinusBtn) {
      ObjectUtils.disposeObject(this._MinusBtn);
      this._MinusBtn = null;
    }
    if (this._MinusBtn1) {
      ObjectUtils.disposeObject(this._MinusBtn1);
      this._MinusBtn1 = null;
    }
    if (this._SetInputBg) {
      ObjectUtils.disposeObject(this._SetInputBg);
      this._SetInputBg = null;
    }
    if (this._SetInputBg1) {
      ObjectUtils.disposeObject(this._SetInputBg1);
      this._SetInputBg1 = null;
    }
    if (this._setNumTxt) {
      ObjectUtils.disposeObject(this._setNumTxt);
      this._setNumTxt = null;
    }
    if (this._setNumTxt1) {
      ObjectUtils.disposeObject(this._setNumTxt1);
      this._setNumTxt1 = null;
    }
    if (this._NumerTxt) {
      ObjectUtils.disposeObject(this._NumerTxt);
      this._NumerTxt = null;
    }
    if (this._NumerTxt1) {
      ObjectUtils.disposeObject(this._NumerTxt1);
      this._NumerTxt1 = null;
    }
    if (this._seedBtn) {
      ObjectUtils.disposeObject(this._seedBtn);
      this._seedBtn = null;
    }
    if (this._FertilizerBtn) {
      ObjectUtils.disposeObject(this._FertilizerBtn);
      this._FertilizerBtn = null;
    }
    if (this._ResetBtn) {
      ObjectUtils.disposeObject(this._ResetBtn);
      this._ResetBtn = null;
    }
    if (this._okBtn) {
      ObjectUtils.disposeObject(this._okBtn);
      this._okBtn = null;
    }
    if (this._btmBg) {
      ObjectUtils.disposeObject(this._btmBg);
      this._btmBg = null;
    }
    if (this._helperSetViewSelectResult != null) {
      this._helperSetViewSelectResult = null;
    }
    this._findNumState = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HelperSetView, "farm.viewx.helper.HelperSetView", {
  fields(this: HelperSetView) {
    this._titleBg ??= null;
    this._titleTxt ??= null;
    this._btmBg ??= null;
    this._ResetBtn ??= null;
    this._okBtn ??= null;
    this._Bg ??= null;
    this._SetBg ??= null;
    this._SetBg1 ??= null;
    this._AddBtn ??= null;
    this._AddBtn1 ??= null;
    this._MinusBtn ??= null;
    this._MinusBtn1 ??= null;
    this._SetInputBg ??= null;
    this._SetInputBg1 ??= null;
    this._setNumTxt ??= null;
    this._setNumTxt1 ??= null;
    this._setNum = 0;
    this._setFertilizerNum = 0;
    this._NumerTxt ??= null;
    this._NumerTxt1 ??= null;
    this._seedBtn ??= null;
    this._FertilizerBtn ??= null;
    this._seedSetBg ??= null;
    this._fertilizerSetBg ??= null;
    this._seedList ??= null;
    this._fertilizerList ??= null;
    this._result ??= null;
    this._fertiliresult ??= null;
    this._helperSetViewSelectResult ??= null;
    this._buyFrame ??= null;
    this.seednum ??= 0;
    this.manure ??= 0;
    this._farmShop ??= null;
    this._findNumState ??= null;
  },
  describe: "a:helperSetViewSelectResult:Function:writeonly;a:getTxtNum1:int:readonly;a:getTxtNum2:int:readonly;a:getTxtId1:int:readonly;a:getTxtId2:int:readonly;a:findNumState:Function:writeonly",
});
