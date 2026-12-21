// Gerado de `church/view/weddingRoomList/WeddingRoomListItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class WeddingRoomListItemView extends Sprite {
  declare _selected: boolean;
  declare _churchRoomInfo: ChurchRoomInfo;
  declare _weddingRoomListItemAsset: ScaleFrameImage;
  declare _weddingRoomListItemNumber: FilterFrameText;
  declare _roomListItemLockAsset: Bitmap;
  declare _weddingRoomListItemName: FilterFrameText;
  declare _weddingRoomListItemCount: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initialize();
  }

  initialize(): void {
    this.mouseChildren = false;
    this.selected = false;
    this.buttonMode = true;
    this._weddingRoomListItemAsset = ComponentFactory.Instance.creat("asset.church.main.WeddingRoomListItemAsset");
    this._weddingRoomListItemAsset.setFrame(1);
    this.addChild(this._weddingRoomListItemAsset);
    this._weddingRoomListItemNumber = ComponentFactory.Instance.creat("asset.church.main.weddingRoomListItemNumberAsset");
    this.addChild(this._weddingRoomListItemNumber);
    this._roomListItemLockAsset = ComponentFactory.Instance.creatBitmap("asset.church.roomListItemLockAsset");
    this._roomListItemLockAsset.visible = false;
    this.addChild(this._roomListItemLockAsset);
    this._weddingRoomListItemName = ComponentFactory.Instance.creat("asset.church.main.weddingRoomListItemNameAsset");
    this.addChild(this._weddingRoomListItemName);
    this._weddingRoomListItemCount = ComponentFactory.Instance.creat("asset.church.main.weddingRoomListItemCountAsset");
    this.addChild(this._weddingRoomListItemCount);
  }

  update(): void {
    if (this._churchRoomInfo) {
      this._weddingRoomListItemNumber.text = this._churchRoomInfo.id.toString();
      this._roomListItemLockAsset.visible = this._churchRoomInfo.isLocked;
      this._weddingRoomListItemName.text = this._churchRoomInfo.roomName;
      this._weddingRoomListItemName.x = !!this._churchRoomInfo.isLocked ? Number(Number(this._roomListItemLockAsset.x + 20)) : Number(Number(this._roomListItemLockAsset.x));
      this._weddingRoomListItemName.width = !!this._churchRoomInfo.isLocked ? Number(Number(186)) : Number(Number(208));
      if (this._churchRoomInfo.status == ChurchRoomInfo.WEDDING_ING && this._churchRoomInfo.currentNum < 2) {
        this._weddingRoomListItemCount.text = "2/100";
      }
      else {
        this._weddingRoomListItemCount.text = String(this._churchRoomInfo.currentNum) + "/100";
      }
      if (this._churchRoomInfo.currentNum >= 100 || this._churchRoomInfo.status == ChurchRoomInfo.WEDDING_ING) {
        this._weddingRoomListItemAsset.setFrame(2);
      }
      else {
        this._weddingRoomListItemAsset.setFrame(1);
      }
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
    this.update();
  }

  get churchRoomInfo(): ChurchRoomInfo {
    return this._churchRoomInfo;
  }

  set churchRoomInfo(param1: ChurchRoomInfo) {
    this._churchRoomInfo = param1;
    this.update();
  }

  dispose(): void {
    this._churchRoomInfo = null;
    if (this._weddingRoomListItemAsset) {
      if (this._weddingRoomListItemAsset.parent) {
        this._weddingRoomListItemAsset.parent.removeChild(this._weddingRoomListItemAsset);
      }
      this._weddingRoomListItemAsset.dispose();
    }
    this._weddingRoomListItemAsset = null;
    if (this._weddingRoomListItemNumber) {
      if (this._weddingRoomListItemNumber.parent) {
        this._weddingRoomListItemNumber.parent.removeChild(this._weddingRoomListItemNumber);
      }
      this._weddingRoomListItemNumber.dispose();
    }
    this._weddingRoomListItemNumber = null;
    if (this._weddingRoomListItemName) {
      if (this._weddingRoomListItemName.parent) {
        this._weddingRoomListItemName.parent.removeChild(this._weddingRoomListItemName);
      }
      this._weddingRoomListItemName.dispose();
    }
    this._weddingRoomListItemName = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WeddingRoomListItemView, "church.view.weddingRoomList.WeddingRoomListItemView", {
  implements: [Disposeable],
  fields(this: WeddingRoomListItemView) {
    this._selected ??= false;
    this._churchRoomInfo ??= null;
    this._weddingRoomListItemAsset ??= null;
    this._weddingRoomListItemNumber ??= null;
    this._roomListItemLockAsset ??= null;
    this._weddingRoomListItemName ??= null;
    this._weddingRoomListItemCount ??= null;
  },
  describe: "a:selected:Boolean:readwrite;a:churchRoomInfo:ddt.data::ChurchRoomInfo:readwrite",
});
