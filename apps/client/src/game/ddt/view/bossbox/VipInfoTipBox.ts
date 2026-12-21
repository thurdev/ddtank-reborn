// Gerado de `ddt/view/bossbox/VipInfoTipBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { VipInfoTipList } from "./VipInfoTipList";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class VipInfoTipBox extends Frame {
  declare _goodsList: any[];
  declare _list: VipInfoTipList;
  declare _button: BaseButton;
  declare _buttonLight: MovieImage;
  declare _goodsBG: Scale9CornerImage;
  declare _titleBG: Image;
  declare _txtGetAwardsByLV: FilterFrameText;
  declare _selectCellInfo: ItemTemplateInfo;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  get selectCellInfo(): ItemTemplateInfo {
    return this._selectCellInfo;
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.timeBox.awardsInfo");
    this._goodsBG = ComponentFactory.Instance.creat("bossbox.scale9GoodsImageIII");
    this.addToContent(this._goodsBG);
    this._titleBG = ComponentFactory.Instance.creat("bossbox.VipBoxTipBg");
    this.addToContent(this._titleBG);
    this._txtGetAwardsByLV = ComponentFactory.Instance.creat("Vip.GetAwardsByLV");
    this.addToContent(this._txtGetAwardsByLV);
    this._txtGetAwardsByLV.text = LanguageMgr.GetTranslation("ddt.vip.vipView.getAwardsByLVText");
    this._button = ComponentFactory.Instance.creat("Vip.GetAwardsByLVBtn");
    this._buttonLight = ComponentFactory.Instance.creat("bossbox.BoxGetBlik.vip");
    this._buttonLight.x = this._button.x;
    this._buttonLight.y = this._button.y;
    this._buttonLight.mouseEnabled = false;
    this._buttonLight.mouseChildren = false;
    this.addToContent(this._button);
    this.addToContent(this._buttonLight);
    if (!PlayerManager.Instance.Self.IsVIP) {
      this._button.enable = false;
      this._buttonLight.visible = false;
    }
  }

  set vipAwardGoodsList(param1: any[]) {
    this._goodsList = param1;
    this._list = ComponentFactory.Instance.creatCustomObject("bossbox.VipInfoTipList");
    this._list.showForVipAward(this._goodsList);
    this.addChild(this._list);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._button.addEventListener(MouseEvent.CLICK, $m(this, "_click"));
  }

  _click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._selectCellInfo = this._list.currentCell.info;
    this.dispatchEvent(new FrameEvent(FrameEvent.ENTER_CLICK));
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    if (this._button) {
      this._button.removeEventListener(MouseEvent.CLICK, $m(this, "_click"));
      ObjectUtils.disposeObject(this._button);
      this._button = null;
    }
    ObjectUtils.disposeObject(this._titleBG);
    this._titleBG = null;
    if (this._txtGetAwardsByLV) {
      ObjectUtils.disposeObject(this._txtGetAwardsByLV);
      this._txtGetAwardsByLV = null;
    }
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(VipInfoTipBox, "ddt.view.bossbox.VipInfoTipBox", {
  fields(this: VipInfoTipBox) {
    this._goodsList ??= null;
    this._list ??= null;
    this._button ??= null;
    this._buttonLight ??= null;
    this._goodsBG ??= null;
    this._titleBG ??= null;
    this._txtGetAwardsByLV ??= null;
    this._selectCellInfo ??= null;
  },
  describe: "a:selectCellInfo:ddt.data.goods::ItemTemplateInfo:readonly;a:vipAwardGoodsList:Array:writeonly",
});
