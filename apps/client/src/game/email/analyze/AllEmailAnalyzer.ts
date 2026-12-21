// Gerado de `email/analyze/AllEmailAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { EmailInfo } from "../data/EmailInfo";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { describeType } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";

export class AllEmailAnalyzer extends DataAnalyzer {
  declare _list: any[];

  constructor(onCompleteCall: Function) {
    super(onCompleteCall);
  }

  analyze(data: any): void {
    var xmllist: XMLList = null;
    var ecInfo: XML = null;
    var icInfo: XML = null;
    var i: number = 0;
    var info: EmailInfo = null;
    var subXmllist: XMLList = null;
    var j: number = 0;
    var temp: InventoryItemInfo = null;
    var itemInfo: InventoryItemInfo = null;
    this._list = new Array();
    var xml: XML = new XML(data);
    if (xml.attribute("value").toString() == "true") {
      xmllist = xml.child("Item");
      ecInfo = describeType(new EmailInfo());
      icInfo = describeType(new InventoryItemInfo());
      for (i = 0; i < xmllist.length(); i++) {
        info = new EmailInfo();
        ObjectUtils.copyPorpertiesByXML(info, xmllist[i]);
        subXmllist = xmllist[i].child("Item");
        for (j = 0; j < subXmllist.length(); j++) {
          temp = new InventoryItemInfo();
          ObjectUtils.copyPorpertiesByXML(temp, subXmllist[j]);
          itemInfo = ItemManager.fill(temp);
          $dset(info, "Annex" + this.getAnnexPos(info, temp), temp);
          temp.isGold = subXmllist[j].attribute("IsGold").toString() == "true" ? Boolean(true) : Boolean(false);
          temp.goldBeginTime = String(subXmllist[j].attribute("GoldBeginTime"));
          temp.goldValidDate = int(subXmllist[j].attribute("GoldVaild"));
          temp.latentEnergyCurStr = String(subXmllist[j].attribute("AvatarPotentialProperty"));
          temp.latentEnergyEndTime = DateUtils.getDateByStr(String(subXmllist[j].attribute("AvatarRemoveDate")));
          info.UserID = int(itemInfo.UserID);
        }
        if (!SharedManager.Instance.deleteMail.get(PlayerManager.Instance.Self.ID) || SharedManager.Instance.deleteMail.get(PlayerManager.Instance.Self.ID).indexOf(info.ID) < 0) {
          this._list.push(info);
        }
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  get list(): any[] {
    this._list.reverse();
    return this._list;
  }

  getAnnexPos(info: EmailInfo, itempInfo: InventoryItemInfo): number {
    for (var i: number = 1; i <= 5; i++) {
      if (info["Annex" + i + "ID"] == itempInfo.ItemID) {
        return i;
      }
    }
    return 1;
  }

}
$class(AllEmailAnalyzer, "email.analyze.AllEmailAnalyzer", {
  fields(this: AllEmailAnalyzer) {
    this._list ??= null;
  },
  describe: "a:list:Array:readonly",
});
