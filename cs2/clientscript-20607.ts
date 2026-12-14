//
function script20607(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number, int7: number, int8: number, string0: string): void {
    CC_DELETEALL(comp(1495, 54));  // marketplace_preview:com_54
    IF_SETSCROLLSIZE(0, 0, comp(1495, 53));  // marketplace_preview:purchase_price_layer
    CC_DELETEALL(comp(1495, 53));  // marketplace_preview:purchase_price_layer
    var int10 = script20491(2100);
    var string3 = script20608(int0, int2);
    var string4 = script20855(int0);
    if ((STRING_LENGTH(string4) > 0)) {
        string3 = string4;
    };
    var string5 = "";
    if ((((int9 != 0) && (STRING_LENGTH(string2) > 0)) && (STRING_LENGTH(string0) > 0))) {
        if ((int9 == 1)) {
            string5 = `<col=FFFF00>You are giving this gift to ${string2}.</col>`;
        } else if ((int9 == 2)) {
            string5 = `<col=FFFF00>${string2} wishes to give you: ${string0}</col>`;
        };
        if ((STRING_LENGTH(string1) > 0)) {
            var string1 = `${string5}<br><br>${string1}`;
        } else {
            string1 = string5;
        };
    };
    if ((STRING_LENGTH(string3) > 0)) {
        if ((STRING_LENGTH(string1) > 0)) {
            string1 = strconcat(string1, "<br><br>");
        };
        string1 = strconcat(string1, string3);
    };
    if ((int5 == 1)) {
        if ((STRING_LENGTH(string1) > 0)) {
            string1 = strconcat(string1, "<br><br>");
        };
        string1 = strconcat(string1, "This item includes an offhand variant.");
    };
    var int11 = script15891(string1, IF_GETWIDTH(comp(1495, 53)), int10, 0);  // marketplace_preview:purchase_price_layer
    script2995(97976373, IF_GETNEXTSUBID(comp(1495, 53)), 0, 0, 0, 0, 0, int11, 1, 0, 2100, string1);  // marketplace_preview:purchase_price_layer
    var int12 = int11;
    string1 = "";
    var string6 = "";
    var string7 = "";
    if (((((int1 != -1 as dbrow) && (DB_GETROWTABLE(int1) == 348)) && (int9 == 0)) && (dbrow_getfield(int1, 1425728, 0) == 1))) {
        if ((DB_GETFIELDCOUNT(int1, 1425744) > 0)) {
            if ((int7 == 1)) {
                string6 = `<col=32FA32>${dbrow_getfield(int1, 1425760, 0)}</col>`;
            } else {
                string6 = `<col=FA3232>${dbrow_getfield(int1, 1425744, 0)}</col>`;
            };
            string6 = strconcat("Purchase Requirements<br>", string6);
            stack(int12);
            int12 = script20854(int10, 36219, string6, 97976373);
        } else {
            unk11016("Earned item has been created but does not have the appropriate requirement strings added.");
        };
        if ((DB_GETFIELDCOUNT(int1, 1425776) > 0)) {
            string7 = dbrow_getfield(int1, 1425776, 0);
            string7 = strconcat("Equip Restrictions<br>", string7);
            stack(int12);
            int12 = script20854(int10, 20969, string7, 97976373);
        };
    };
    if ((int4 == 1)) {
        int11 = script15891("Discounts for partially owned packages are not supported at this time.", IF_GETWIDTH(comp(1495, 53)), int10, 0);  // marketplace_preview:purchase_price_layer
        script2995(97976373, IF_GETNEXTSUBID(comp(1495, 53)), 0, (int12 + 15), 0, 0, 0, int11, 1, 0, 2100, "Discounts for partially owned packages are not supported at this time.");  // marketplace_preview:purchase_price_layer
        int12 = (int12 + (int11 + 15));
    };
    var int13 = 0;
    var string8 = "";
    var int14 = -1;
    if (((int3 == 0) && (int9 == 0))) {
        script1930();
        if (BRANCH_EQUALS(1)) {
            switch (int0) {
                case 31861:
                case 31867:
                case 31868:
                case 31869: {
                    string8 = "As you're a member, this item is free for you!";
                    break;
                }
                case 52422: {
                    string8 = "As you're a 12-month member, this item is free for you!";
                    break;
                }
                default: {
                    if ((int6 > 0)) {
                        string8 = "As you're a member, this item is 10% cheaper for you! We've already added that discount to the price.";
                    };
                    break;
                }
            };
            int14 = 12978;
        } else {
            switch (int0) {
                case 31861:
                case 31867:
                case 31868:
                case 31869: {
                    string8 = "If you were a member, this item would be free for you!";
                    break;
                }
                default: {
                    if ((int6 > 0)) {
                        string8 = "If you were a member, this item would be 10% cheaper for you!";
                    };
                    break;
                }
            };
            int14 = 12979;
        };
        if (((STRING_LENGTH(string8) > 0) && (int14 != -1))) {
            stack(int12);
            int12 = script20854(int10, int14, string8, 97976373);
        };
    };
    if ((int12 > IF_GETHEIGHT(comp(1495, 53)))) {  // marketplace_preview:purchase_price_layer
        IF_SETSCROLLSIZE(0, int12, comp(1495, 53));  // marketplace_preview:purchase_price_layer
        script7791(97976374, 97976373);
    };
    return;
}