// Gerado de `gemstone/views/GemstoneUpView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { FTextButton } from "../../com/pickgliss/ui/controls/FTextButton";
import { GemstoneCriView } from "./GemstoneCriView";
import { GemstnoeSendInfo } from "../info/GemstnoeSendInfo";
import { GemstoneInfoView } from "./GemstoneInfoView";
import { GemstoneCurInfo } from "./GemstoneCurInfo";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { GemstoneBuyItem } from "../items/GemstoneBuyItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GemstoneManager } from "../GemstoneManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { BagEvent } from "../../ddt/events/BagEvent";
import { BagInfo } from "../../ddt/data/BagInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { GemstoneContent } from "../items/GemstoneContent";
import type { Point } from "@ddt/flash/geom/Point";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { PersonalInfoCell } from "../../bagAndInfo/cell/PersonalInfoCell";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { ExpBar } from "../items/ExpBar";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { GemstoneStaticInfo } from "../info/GemstoneStaticInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { GemstonInitInfo } from "../info/GemstonInitInfo";
import type { GemstListInfo } from "../info/GemstListInfo";
import type { GemstoneUpGradeInfo } from "../info/GemstoneUpGradeInfo";

export class GemstoneUpView extends Frame {
  declare baseMc: MovieClip;
  declare _contArray: GemstoneContent[];
  declare _centerP: Point;
  declare _angle: number;
  declare _upgradeBtn: SimpleBitmapButton;
  declare _cellPos: any[];
  declare _cells: PersonalInfoCell[];
  declare _cellContent: Sprite;
  declare _selfInfo: SelfInfo;
  declare _radius: number;
  declare _contArrlen: number;
  declare _expBar: ExpBar;
  declare _hairBtn: FTextButton;
  declare _faceBtn: FTextButton;
  declare _eyeBtn: FTextButton;
  declare _suitBtn: FTextButton;
  declare _decorateBtn: FTextButton;
  declare _selectBtn: SelectedButton;
  declare _txt1: FilterFrameText;
  declare _txt2: FilterFrameText;
  declare _txt3: FilterFrameText;
  declare _txt4: FilterFrameText;
  declare _selectTxt: FilterFrameText;
  declare _mouseClick: FilterFrameText;
  declare _bg: Bitmap;
  declare _gemstoneCriView: GemstoneCriView;
  declare _isAutoSele: number;
  declare _dataList: InventoryItemInfo[];
  declare _sendInfo: GemstnoeSendInfo;
  declare _equipPlayce: number;
  declare _fightSpiritId: number;
  declare statiDataList: GemstoneStaticInfo[];
  declare _gemstoneInfoView: GemstoneInfoView;
  declare _gemstoneCurInfo: GemstoneCurInfo;
  declare curIndex: number;
  declare _bagitem: BagCell;
  declare _seletedBitMap: Bitmap;
  declare buyItem: GemstoneBuyItem;
  declare _btnContent: Sprite;

  static readonly ANGLE_P: number = 120;
  static readonly FIG_POS: number = 2;

  constructor(param1: SelfInfo) {
    var $pre__selfInfo: SelfInfo = null;
    $pre__selfInfo = param1;
    super(...$pre(new.target, { "_selfInfo": $pre__selfInfo }, []) as []);
    this.initView();
  }

  initView(): void {
    var _loc1_: InventoryItemInfo = null;
    this._expBar = ComponentFactory.Instance.creatComponentByStylename("expBar");
    this.addChild(this._expBar);
    if (GemstoneManager.Instance.hariList.length > 0) {
      this._fightSpiritId = GemstoneManager.Instance.hariList[0].fightSpiritId;
    }
    this._gemstoneInfoView = new GemstoneInfoView();
    this._gemstoneInfoView.x = 376;
    this._gemstoneInfoView.y = 15;
    this.addChild(this._gemstoneInfoView);
    _loc1_ = this._selfInfo == null ? null : this._selfInfo.Bag.getItemAt(GemstoneManager.HariPPLACE);
    this._gemstoneCurInfo = new GemstoneCurInfo();
    this._gemstoneCurInfo.x = 365;
    this._gemstoneCurInfo.y = 22;
    this._gemstoneCriView = new GemstoneCriView();
    this._gemstoneCriView.x = 232;
    this._gemstoneCriView.y = 209;
    this._gemstoneCriView.staticDataList = GemstoneManager.Instance.redInfoList;
    this._gemstoneCriView.upDataIcon(_loc1_);
    this._gemstoneCriView.initFigSkin("gemstone.attckBig");
    this.addChild(this._gemstoneCriView);
    this._gemstoneCriView.resetGemstoneList(GemstoneManager.Instance.hariList);
    this._upgradeBtn = ComponentFactory.Instance.creatComponentByStylename("upgradeButton");
    this._btnContent = new Sprite();
    this._btnContent.x = 0;
    this._btnContent.y = 1;
    this.addChild(this._btnContent);
    this._hairBtn = new FTextButton("gemstone.yellow", "gemstoneBtnTxt");
    this._hairBtn.x = 25;
    this._hairBtn.y = 29;
    this._hairBtn.setTxt(LanguageMgr.GetTranslation("ddt.gemstone.upview.hair"));
    this._hairBtn.id = 1;
    this._hairBtn.addEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._faceBtn = new FTextButton("gemstone.yellow", "gemstoneBtnTxt");
    this._faceBtn.x = 87;
    this._faceBtn.y = 29;
    this._faceBtn.setTxt(LanguageMgr.GetTranslation("ddt.gemstone.upview.face"));
    this._faceBtn.id = 2;
    this._faceBtn.addEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._eyeBtn = new FTextButton("gemstone.yellow", "gemstoneBtnTxt");
    this._eyeBtn.x = 147;
    this._eyeBtn.y = 29;
    this._eyeBtn.setTxt(LanguageMgr.GetTranslation("ddt.gemstone.upview.eye"));
    this._eyeBtn.id = 3;
    this._eyeBtn.addEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._suitBtn = new FTextButton("gemstone.yellow2", "gemstoneBtnTxt2");
    this._suitBtn.x = 208;
    this._suitBtn.y = 29;
    this._suitBtn.setTxt(LanguageMgr.GetTranslation("ddt.gemstone.upview.suit"));
    this._suitBtn.id = 4;
    this._suitBtn.addEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._decorateBtn = new FTextButton("gemstone.yellow", "gemstoneBtnTxt");
    this._decorateBtn.x = 288;
    this._decorateBtn.y = 29;
    this._decorateBtn.setTxt(LanguageMgr.GetTranslation("ddt.gemstone.upview.decorate"));
    this._decorateBtn.id = 5;
    this._decorateBtn.addEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._txt1 = ComponentFactory.Instance.creatComponentByStylename("zhanhunDescript");
    this._txt1.text = LanguageMgr.GetTranslation("ddt.gemstone.upview.txt1");
    this._txt1.x = 26;
    this._txt1.y = 330;
    this.addChild(this._txt1);
    this._txt2 = ComponentFactory.Instance.creatComponentByStylename("writhTxt");
    this._txt2.text = LanguageMgr.GetTranslation("ddt.gemstone.upview.txt2");
    this._txt2.x = 172;
    this._txt2.y = 330;
    this.addChild(this._txt2);
    this._txt4 = ComponentFactory.Instance.creatComponentByStylename("zhanhunDescript");
    this._txt4.x = 30;
    this._txt4.y = 333;
    this._txt4.text = LanguageMgr.GetTranslation("ddt.gemstone.upview.txt4");
    this.addChild(this._txt4);
    this._selectTxt = ComponentFactory.Instance.creatComponentByStylename("selectUpGrade");
    this._selectTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.upview.txt5");
    this.addChild(this._selectTxt);
    this._mouseClick = ComponentFactory.Instance.creatComponentByStylename("mouseClick");
    this._mouseClick.text = LanguageMgr.GetTranslation("ddt.gemstone.upview.txt6");
    this.addChild(this._mouseClick);
    this._upgradeBtn.addEventListener(MouseEvent.CLICK, $m(this, "mouseClickHander"));
    this._btnContent.addChild(this._hairBtn);
    this._btnContent.addChild(this._faceBtn);
    this._btnContent.addChild(this._eyeBtn);
    this._btnContent.addChild(this._suitBtn);
    this._btnContent.addChild(this._decorateBtn);
    this.addChild(this._upgradeBtn);
    this._selectBtn = ComponentFactory.Instance.creatComponentByStylename("gemstone.selectedBtn");
    this._selectBtn.addEventListener(MouseEvent.CLICK, $m(this, "selectHander"));
    this.addChild(this._selectBtn);
    this.visibleGroup1(false);
    this.visibleGroup2(true);
    var _loc2_: Sprite = new Sprite();
    var _loc3_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(100100);
    this._bagitem = new BagCell(0, _loc3_);
    this._bagitem.x = 32;
    this._bagitem.y = 280;
    this.addChild(this._bagitem);
    this.upDatafitCount();
    this.buyItem = new GemstoneBuyItem();
    this.buyItem.x = 82;
    this.buyItem.y = 310;
    this.buyItem.setup(100100, 5);
    this.addChild(this.buyItem);
    this.buyItem.visible = false;
    this._seletedBitMap = ComponentFactory.Instance.creatBitmap("gemstone.seleted");
    this._seletedBitMap.x = this._hairBtn.x - 2;
    this._seletedBitMap.y = this._hairBtn.y - 2;
    this._btnContent.addChild(this._seletedBitMap);
  }

  updateCount(param1: BagEvent): void {
    this.upDatafitCount();
  }

  upDatafitCount(): void {
    if (!this._bagitem) {
      return;
    }
    var _loc1_: BagInfo = this._selfInfo.getBag(BagInfo.PROPBAG);
    var _loc2_: number = _loc1_.getItemCountByTemplateId(100100);
    _loc2_ = _loc2_ + _loc1_.getItemCountByTemplateId(201264);
    this._bagitem.setCount(_loc2_);
  }

  visibleGroup1(param1: boolean): void {
    this._mouseClick.visible = param1;
    this._selectTxt.visible = param1;
    this._gemstoneInfoView.visible = param1;
  }

  visibleGroup2(param1: boolean): void {
    this._txt1.visible = param1;
    this._txt2.visible = param1;
    this._txt4.visible = param1;
    this._gemstoneCurInfo.visible = param1;
    this._expBar.visible = param1;
    this._selectBtn.visible = param1;
    this._gemstoneInfoView.visible = param1;
  }

  get expBar(): ExpBar {
    return this._expBar;
  }

  selectHander(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._selectBtn.selected) {
      this._isAutoSele = 1;
    }
    else {
      this._isAutoSele = 0;
    }
  }

  btnClickHander(param1: MouseEvent): void {
    var _loc2_: ItemTemplateInfo = null;
    var _loc3_: GemstonInitInfo = null;
    var _loc4_: GemstListInfo[] = null;
    var _loc5_: number = 0;
    var _loc6_: string = null;
    SoundManager.instance.play("008");
    this.visibleGroup1(false);
    this.visibleGroup2(true);
    if (param1.currentTarget.id == 1) {
      _loc2_ = this._selfInfo == null ? null : this._selfInfo.Bag.getItemAt(GemstoneManager.HariPPLACE);
      if (GemstoneManager.Instance.hariList.length > 0) {
        _loc4_ = GemstoneManager.Instance.hariList;
        this._fightSpiritId = GemstoneManager.Instance.hariList[0].fightSpiritId;
      }
      this._equipPlayce = GemstoneManager.HariPPLACE;
      _loc6_ = "gemstone.attckBig";
      GemstoneManager.Instance.curstatiDataList = GemstoneManager.Instance.redInfoList;
    }
    else if (param1.currentTarget.id == 2) {
      _loc2_ = this._selfInfo == null ? null : this._selfInfo.Bag.getItemAt(GemstoneManager.FacePLACE);
      if (GemstoneManager.Instance.faceList.length > 0) {
        _loc4_ = GemstoneManager.Instance.faceList;
        this._fightSpiritId = GemstoneManager.Instance.faceList[0].fightSpiritId;
      }
      this._equipPlayce = GemstoneManager.FacePLACE;
      _loc6_ = "gemstone.luckyBig";
      GemstoneManager.Instance.curstatiDataList = GemstoneManager.Instance.yelInfoList;
    }
    else if (param1.currentTarget.id == 3) {
      _loc2_ = this._selfInfo == null ? null : this._selfInfo.Bag.getItemAt(GemstoneManager.GlassPPLACE);
      if (GemstoneManager.Instance.glassList.length > 0) {
        _loc4_ = GemstoneManager.Instance.glassList;
        this._fightSpiritId = GemstoneManager.Instance.glassList[0].fightSpiritId;
      }
      this._equipPlayce = GemstoneManager.GlassPPLACE;
      _loc6_ = "gemstone.agileBig";
      GemstoneManager.Instance.curstatiDataList = GemstoneManager.Instance.greInfoList;
    }
    else if (param1.currentTarget.id == 4) {
      _loc2_ = this._selfInfo == null ? null : this._selfInfo.Bag.getItemAt(GemstoneManager.SuitPLACE);
      if (GemstoneManager.Instance.suitList.length > 0) {
        _loc4_ = GemstoneManager.Instance.suitList;
        this._fightSpiritId = GemstoneManager.Instance.suitList[0].fightSpiritId;
      }
      this._equipPlayce = GemstoneManager.SuitPLACE;
      _loc6_ = "gemstone.defenseBig";
      GemstoneManager.Instance.curstatiDataList = GemstoneManager.Instance.bluInfoList;
    }
    else if (param1.currentTarget.id == 5) {
      _loc2_ = this._selfInfo == null ? null : this._selfInfo.Bag.getItemAt(GemstoneManager.DecorationPLACE);
      if (GemstoneManager.Instance.decorationList.length > 0) {
        _loc4_ = GemstoneManager.Instance.decorationList;
        this._fightSpiritId = GemstoneManager.Instance.decorationList[0].fightSpiritId;
      }
      this._equipPlayce = GemstoneManager.DecorationPLACE;
      _loc6_ = "gemstone.hpBig";
      GemstoneManager.Instance.curstatiDataList = GemstoneManager.Instance.purpleInfoList;
    }
    this._gemstoneCriView.place = this._equipPlayce;
    this._gemstoneCriView.staticDataList = GemstoneManager.Instance.curstatiDataList;
    this._gemstoneCriView.initFigSkin(_loc6_);
    this._gemstoneCriView.upDataIcon(_loc2_);
    if (_loc4_) {
      this._gemstoneCriView.resetGemstoneList(_loc4_);
    }
    this._seletedBitMap.x = param1.currentTarget.x - 2;
    this._seletedBitMap.y = param1.currentTarget.y - 2;
    this._seletedBitMap.width = Number(param1.currentTarget.width + 3);
  }

  mouseClickHander(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: number = 10010001;
    var _loc3_: number = 201264;
    var _loc4_: BagInfo = this._selfInfo.getBag(BagInfo.PROPBAG);
    var _loc5_: number = _loc4_.getItemCountByTemplateId(_loc3_);
    if (_loc5_ > 0) {
      this.sendFigSpiritUpGrade(_loc2_, _loc3_);
    }
    if (!(_loc5_ > 0 && this._isAutoSele == 0)) {
      _loc2_ = 10010001;
      _loc3_ = 100100;
      _loc5_ = _loc5_ + _loc4_.getItemCountByTemplateId(_loc3_);
      if (_loc5_ > 0) {
        this.sendFigSpiritUpGrade(_loc2_, _loc3_);
      }
    }
  }

  sendFigSpiritUpGrade(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = true;
    KeyboardManager.getInstance().isStopDispatching = true;
    SoundManager.instance.play("170");
    var _loc3_: GemstnoeSendInfo = new GemstnoeSendInfo();
    _loc3_.autoBuyId = this._isAutoSele;
    _loc3_.goodsId = param1;
    _loc3_.type = 1;
    _loc3_.templeteId = param2;
    _loc3_.fightSpiritId = this._fightSpiritId;
    _loc3_.equipPlayce = this._equipPlayce;
    _loc3_.place = GemstoneUpView.FIG_POS;
    SocketManager.Instance.out.figSpiritUpGrade(_loc3_);
  }

  gemstoneAction(param1: GemstoneUpGradeInfo): void {
    this._gemstoneCriView.upGradeAction(param1);
  }

  upDataCur(param1: any): void {
    this._gemstoneCurInfo.update(param1);
  }

  dispose(): void {
    this._gemstoneCriView.dispose();
    PlayerManager.Instance.removeEventListener(BagEvent.GEMSTONE_BUG_COUNT, $m(this, "updateCount"));
    this._upgradeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "mouseClickHander"));
    this._decorateBtn.removeEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._hairBtn.removeEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._faceBtn.removeEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._eyeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._suitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "btnClickHander"));
    this._selectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "selectHander"));
    if (this._upgradeBtn) {
      ObjectUtils.disposeObject(this._upgradeBtn);
    }
    this._upgradeBtn = null;
    if (this._decorateBtn) {
      ObjectUtils.disposeObject(this._decorateBtn);
    }
    this._decorateBtn = null;
    if (this._hairBtn) {
      ObjectUtils.disposeObject(this._hairBtn);
    }
    this._hairBtn = null;
    if (this._faceBtn) {
      ObjectUtils.disposeObject(this._faceBtn);
    }
    this._faceBtn = null;
    if (this._eyeBtn) {
      ObjectUtils.disposeObject(this._eyeBtn);
    }
    this._eyeBtn = null;
    if (this._suitBtn) {
      ObjectUtils.disposeObject(this._suitBtn);
    }
    this._suitBtn = null;
    if (this._selectBtn) {
      ObjectUtils.disposeObject(this._selectBtn);
    }
    this._selectBtn = null;
    if (this._gemstoneCriView) {
      ObjectUtils.disposeObject(this._gemstoneCriView);
    }
    this._gemstoneCriView = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._txt1) {
      ObjectUtils.disposeObject(this._txt1);
    }
    this._txt1 = null;
    if (this._txt2) {
      ObjectUtils.disposeObject(this._txt2);
    }
    this._txt2 = null;
    if (this._txt3) {
      ObjectUtils.disposeObject(this._txt3);
    }
    this._txt3 = null;
    if (this._txt4) {
      ObjectUtils.disposeObject(this._txt4);
    }
    this._txt4 = null;
    if (this._expBar) {
      ObjectUtils.disposeObject(this._expBar);
    }
    this._expBar = null;
    if (this._seletedBitMap) {
      ObjectUtils.disposeObject(this._seletedBitMap);
    }
    this._seletedBitMap = null;
  }

}
$class(GemstoneUpView, "gemstone.views.GemstoneUpView", {
  fields(this: GemstoneUpView) {
    this.baseMc ??= null;
    this._contArray ??= null;
    this._centerP ??= null;
    this._angle = 0;
    this._upgradeBtn ??= null;
    this._cellPos ??= null;
    this._cells ??= null;
    this._cellContent ??= null;
    this._selfInfo ??= null;
    this._radius = 100;
    this._contArrlen ??= 0;
    this._expBar ??= null;
    this._hairBtn ??= null;
    this._faceBtn ??= null;
    this._eyeBtn ??= null;
    this._suitBtn ??= null;
    this._decorateBtn ??= null;
    this._selectBtn ??= null;
    this._txt1 ??= null;
    this._txt2 ??= null;
    this._txt3 ??= null;
    this._txt4 ??= null;
    this._selectTxt ??= null;
    this._mouseClick ??= null;
    this._bg ??= null;
    this._gemstoneCriView ??= null;
    this._isAutoSele ??= 0;
    this._dataList ??= null;
    this._sendInfo ??= null;
    this._equipPlayce = 2;
    this._fightSpiritId ??= 0;
    this.statiDataList ??= null;
    this._gemstoneInfoView ??= null;
    this._gemstoneCurInfo ??= null;
    this.curIndex ??= 0;
    this._bagitem ??= null;
    this._seletedBitMap ??= null;
    this.buyItem ??= null;
    this._btnContent ??= null;
    this._dataList = [];
  },
  describe: "v:curIndex:int;a:expBar:gemstone.items::ExpBar:readonly",
});
