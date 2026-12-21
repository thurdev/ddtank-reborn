// Gerado de `email/data/EmailInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { EmailType } from "./EmailType";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class EmailInfo {
  declare ID: number;
  declare UserID: number;
  declare MailType: number;
  declare Content: string;
  declare Title: string;
  declare Sender: string;
  declare SenderID: number;
  declare ReceiverID: number;
  declare SendTime: string;
  declare Annexs: Dictionary;
  declare Annex1: InventoryItemInfo;
  declare Annex2: InventoryItemInfo;
  declare Annex3: InventoryItemInfo;
  declare Annex4: InventoryItemInfo;
  declare Annex5: InventoryItemInfo;
  declare Annex1ID: number;
  declare Annex2ID: number;
  declare Annex3ID: number;
  declare Annex4ID: number;
  declare Annex5ID: number;
  declare Gold: number;
  declare Money: number;
  declare GiftToken: number;
  declare Medal: number;
  declare ValidDate: number;
  declare Type: number;
  declare IsRead: boolean;

  constructor() {
    $init(this);
  }

  getAnnexs(): any[] {
    var result: any[] = new Array();
    if (this.Annex1) {
      result.push(this.Annex1);
    }
    if (this.Annex2) {
      result.push(this.Annex2);
    }
    if (this.Annex3) {
      result.push(this.Annex3);
    }
    if (this.Annex4) {
      result.push(this.Annex4);
    }
    if (this.Annex5) {
      result.push(this.Annex5);
    }
    if (this.Gold != 0) {
      result.push("gold");
    }
    if (this.Money != 0) {
      result.push("money");
    }
    if (this.GiftToken != 0) {
      result.push("gift");
    }
    if (this.Medal != 0) {
      result.push("medal");
    }
    return result;
  }

  get canReply(): boolean {
    if (PlayerManager.Instance.Self.ID == this.SenderID) {
      return false;
    }
    switch (this.Type) {
      case 0:
      case 1:
      case 6:
      case 7:
      case 10:
      case 101:
      case EmailType.CONSORTION_EMAIL:
        return true;
      default:
        return false;
    }
  }

  getAnnexByIndex(index: number): any {
    index |= 0;
    var result: any = undefined;
    var annexs: any[] = this.getAnnexs();
    if (index > -1) {
      result = annexs[index];
    }
    return result;
  }

  hasAnnexs(): boolean {
    if (this.Annex1 || this.Annex2 || this.Annex3 || this.Annex4 || this.Annex5) {
      return true;
    }
    return false;
  }

}
$class(EmailInfo, "email.data.EmailInfo", {
  fields(this: EmailInfo) {
    this.ID ??= 0;
    this.UserID ??= 0;
    this.MailType ??= 0;
    this.Content ??= null;
    this.Title ??= null;
    this.Sender ??= null;
    this.SenderID ??= 0;
    this.ReceiverID ??= 0;
    this.SendTime ??= null;
    this.Annexs ??= null;
    this.Annex1 ??= null;
    this.Annex2 ??= null;
    this.Annex3 ??= null;
    this.Annex4 ??= null;
    this.Annex5 ??= null;
    this.Annex1ID ??= 0;
    this.Annex2ID ??= 0;
    this.Annex3ID ??= 0;
    this.Annex4ID ??= 0;
    this.Annex5ID ??= 0;
    this.Gold = 500;
    this.Money = 600;
    this.GiftToken = 0;
    this.Medal = 0;
    this.ValidDate = 30;
    this.Type = 0;
    this.IsRead = false;
    this.Content = LanguageMgr.GetTranslation("tank.data.EmailInfo.test");
    this.Title = LanguageMgr.GetTranslation("tank.data.EmailInfo.email");
    this.Sender = LanguageMgr.GetTranslation("tank.data.EmailInfo.random");
  },
  describe: "v:ID:int;v:UserID:int;v:MailType:int;v:Content:String;v:Title:String;v:Sender:String;v:SenderID:int;v:ReceiverID:int;v:SendTime:String;v:Annexs:flash.utils::Dictionary;v:Annex1:ddt.data.goods::InventoryItemInfo;v:Annex2:ddt.data.goods::InventoryItemInfo;v:Annex3:ddt.data.goods::InventoryItemInfo;v:Annex4:ddt.data.goods::InventoryItemInfo;v:Annex5:ddt.data.goods::InventoryItemInfo;v:Annex1ID:int;v:Annex2ID:int;v:Annex3ID:int;v:Annex4ID:int;v:Annex5ID:int;v:Gold:Number;v:Money:Number;v:GiftToken:Number;v:Medal:Number;v:ValidDate:int;v:Type:int;v:IsRead:Boolean;a:canReply:Boolean:readonly",
});
